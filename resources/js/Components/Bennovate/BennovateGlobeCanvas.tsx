import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { computeGlobeCameraZ, HeroDeviceProfile } from "./useHeroDeviceProfile";
import BennovateGlobeFallback from "./BennovateGlobeFallback";

export interface GlobeScrollState {
  progress: number;
  introScale: number;
  introOpacity: number;
}

export interface StageLayoutMetrics {
  /** Normalized offset (-0.5..0.5) of the globe center relative to canvas height (+ = up) */
  centerYOffsetRatio: number;
  /** Maximum fraction of total canvas height the globe may safely occupy */
  stageMaxHeightRatio: number;
}

interface BennovateGlobeCanvasProps {
  deviceProfile: HeroDeviceProfile;
  isActive: boolean;
  layoutVersion?: number;
  scrollStateRef: React.MutableRefObject<GlobeScrollState>;
  stageLayoutRef: React.MutableRefObject<StageLayoutMetrics>;
  onReady?: () => void;
}

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const EARTH_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldTangent;
  varying vec3 vWorldBitangent;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;

    mat3 normalMat = mat3(modelMatrix);
    vec3 objN = normalize(normal);
    vec3 rawT = vec3(position.z, 0.0, -position.x);
    vec3 objT = length(rawT) > 0.0001 ? normalize(rawT) : vec3(1.0, 0.0, 0.0);
    vec3 objB = normalize(cross(objN, objT));

    vWorldNormal = normalize(normalMat * objN);
    vWorldTangent = normalize(normalMat * objT);
    vWorldBitangent = normalize(normalMat * objB);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const EARTH_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform sampler2D uAlbedoMap;
  uniform sampler2D uLightsMap;
  uniform sampler2D uNormalMap;
  uniform sampler2D uOceanMap;

  uniform vec3 uSunDir;
  uniform vec3 uCrimsonDir;
  uniform float uOpacity;
  uniform float uNormalStrength;
  uniform float uLightScale;
  uniform float uAtmosphereIntensity;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldTangent;
  varying vec3 vWorldBitangent;
  varying vec3 vWorldPos;

  void main() {
    vec3 albedo = texture2D(uAlbedoMap, vUv).rgb;
    vec3 cityLights = texture2D(uLightsMap, vUv).rgb;
    vec3 normalSample = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
    float oceanMask = texture2D(uOceanMap, vUv).r;

    vec3 N = normalize(vWorldNormal);
    vec3 T = normalize(vWorldTangent);
    vec3 B = normalize(vWorldBitangent);

    // Topographical relief strongly on land while keeping oceans glass-smooth
    float reliefWeight = (1.0 - smoothstep(0.2, 0.8, oceanMask)) * uNormalStrength;
    vec3 tangentN = normalize(vec3(normalSample.xy * reliefWeight, 1.0));
    vec3 perturbedN = normalize(T * tangentN.x + B * tangentN.y + N * tangentN.z);

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float rawNdotL = dot(perturbedN, L);
    float diffuse = smoothstep(-0.18, 0.92, rawNdotL);
    float landMask = 1.0 - oceanMask;

    // Deep obsidian-midnight ocean & darker slate continents (cinematic dark globe theme)
    vec3 tonedAlbedo = mix(albedo * 0.42, albedo * 0.28, landMask);
    vec3 ambientColor = mix(vec3(0.010, 0.028, 0.080), vec3(0.048, 0.078, 0.145), landMask);
    vec3 litColor = tonedAlbedo * (ambientColor + vec3(0.74, 0.84, 0.96) * diffuse * uLightScale);

    // Fast polynomial specular reflections (avoids expensive pow() per fragment)
    vec3 H = normalize(L + V);
    float s = max(dot(perturbedN, H), 0.0);
    float s2 = s * s;
    float s4 = s2 * s2;
    float s8 = s4 * s4;
    float s16 = s8 * s8;
    float s32 = s16 * s16;

    litColor += vec3(0.32, 0.58, 0.92) * (s32 * s8 * oceanMask * 0.34);
    litColor += vec3(0.68, 0.80, 0.94) * (s16 * landMask * 0.12);

    // City lights: crisp golden-ivory clusters across darkened continents
    float nightWeight = mix(0.85, 1.75, smoothstep(0.55, -0.25, rawNdotL));
    litColor += cityLights * nightWeight * 1.22;

    // Fast cubic-quartic atmospheric Fresnel rim scattering
    float ndotv = max(dot(N, V), 0.0);
    float f = clamp(1.0 - ndotv, 0.0, 1.0);
    float f2 = f * f;
    float fresnel = f2 * f * mix(1.0, f, 0.35);
    float sunArc = smoothstep(-0.35, 0.85, dot(N, L));
    float crimsonArc = smoothstep(0.05, 0.95, dot(N, normalize(uCrimsonDir)));

    vec3 skyRim = vec3(0.16, 0.52, 0.95) * fresnel * (0.36 + 0.68 * sunArc) * uAtmosphereIntensity;
    vec3 crimsonRim = vec3(0.72, 0.12, 0.22) * fresnel * crimsonArc * 0.32 * uAtmosphereIntensity;
    litColor += skyRim + crimsonRim;

    // Smooth 1-2px grazing-limb fade so large globe silhouette has zero jagged aliasing
    float limbAA = smoothstep(0.0, 0.032, ndotv);
    gl_FragColor = vec4(litColor, uOpacity * limbAA);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const ATMO_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const ATMO_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform vec3 uSunDir;
  uniform vec3 uCrimsonDir;
  uniform float uOpacity;
  uniform float uIntensity;

  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 N = normalize(vWorldNormal);

    float d = clamp(dot(-N, V), 0.0, 1.0);
    float t = clamp(d / 0.54, 0.0, 1.0);
    float t2 = t * t;
    float halo = t2 * t;

    float sunBias = smoothstep(-0.5, 0.85, dot(N, normalize(uSunDir)));
    float crimsonBias = smoothstep(0.1, 0.95, dot(N, normalize(uCrimsonDir)));

    vec3 blueHalo = vec3(0.16, 0.56, 1.0) * (0.55 + 0.65 * sunBias);
    vec3 crimsonHalo = vec3(0.68, 0.12, 0.22) * crimsonBias * 0.38;

    vec3 color = (blueHalo + crimsonHalo) * halo * uIntensity;
    float alpha = clamp(halo * 0.68 * uIntensity, 0.0, 1.0) * uOpacity;

    gl_FragColor = vec4(color, alpha);
  }
`;

const ORBIT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const ORBIT_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform vec3 uColor;
  uniform float uPhase;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    float angle = vUv.x * 6.2831853;
    float sweep = 0.35 + 0.65 * (0.5 + 0.5 * cos(angle - uPhase));
    float depthFade = smoothstep(-1.4, 0.9, vWorldPos.z);
    float alpha = sweep * mix(0.16, 0.95, depthFade) * uOpacity;

    gl_FragColor = vec4(uColor, alpha);
  }
`;

interface EarthSceneProps extends BennovateGlobeCanvasProps {}

function EarthScene({
  deviceProfile,
  layoutVersion,
  scrollStateRef,
  stageLayoutRef,
  onReady,
}: EarthSceneProps) {
  const { camera, size, gl, invalidate } = useThree();
  const rootGroupRef = useRef<THREE.Group>(null);
  const spinGroupRef = useRef<THREE.Group>(null);
  const readyNotified = useRef(false);

  useEffect(() => {
    invalidate();
  }, [layoutVersion, size.width, size.height, deviceProfile.prefersReducedMotion, invalidate]);

  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const q = deviceProfile.textureQuality;
    const maxAniso = Math.min(deviceProfile.tier === "high" ? 4 : 2, gl.capabilities.getMaxAnisotropy());

    let loadedCount = 0;
    const handleLoad = () => {
      loadedCount += 1;
      invalidate();
      if (loadedCount >= 4 && !readyNotified.current) {
        readyNotified.current = true;
        onReady?.();
      }
    };

    const loadTex = (path: string, isSRGB: boolean) => {
      const tex = loader.load(path, handleLoad);
      tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = maxAniso;
      return tex;
    };

    return {
      albedo: loadTex(`/assets/Bennovate/textures/earth-albedo-${q}.webp`, true),
      lights: loadTex(`/assets/Bennovate/textures/earth-lights-${q}.webp`, true),
      normal: loadTex(`/assets/Bennovate/textures/earth-normal-${q}.webp`, false),
      ocean: loadTex(`/assets/Bennovate/textures/earth-ocean-${q}.webp`, false),
    };
  }, [deviceProfile.textureQuality, deviceProfile.tier, gl, invalidate, onReady]);

  useEffect(() => {
    return () => {
      textures.albedo.dispose();
      textures.lights.dispose();
      textures.normal.dispose();
      textures.ocean.dispose();
    };
  }, [textures]);

  const earthUniforms = useMemo(
    () => ({
      uAlbedoMap: { value: textures.albedo },
      uLightsMap: { value: textures.lights },
      uNormalMap: { value: textures.normal },
      uOceanMap: { value: textures.ocean },
      uSunDir: { value: new THREE.Vector3(0.58, 0.52, 0.64).normalize() },
      uCrimsonDir: { value: new THREE.Vector3(-0.85, -0.45, 0.25).normalize() },
      uOpacity: { value: 1.0 },
      uNormalStrength: { value: deviceProfile.tier === "low" ? 0.45 : 0.72 },
      uLightScale: { value: 0.68 },
      uAtmosphereIntensity: { value: 0.72 },
    }),
    [textures, deviceProfile.tier]
  );

  const atmoUniforms = useMemo(
    () => ({
      uSunDir: { value: new THREE.Vector3(0.58, 0.52, 0.64).normalize() },
      uCrimsonDir: { value: new THREE.Vector3(-0.85, -0.45, 0.25).normalize() },
      uOpacity: { value: 0.72 },
      uIntensity: { value: 0.66 },
    }),
    []
  );

  const orbitPrimaryUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#63B8FF") },
      uPhase: { value: 0.4 },
      uOpacity: { value: 0.32 },
    }),
    []
  );

  const orbitSecondaryUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color("#C93B50") },
      uPhase: { value: 3.1 },
      uOpacity: { value: 0.22 },
    }),
    []
  );

  const geometries = useMemo(() => {
    const seg = Math.max(72, deviceProfile.globeSegments * 2);
    return {
      earth: new THREE.SphereGeometry(1, seg, seg),
      atmosphere: new THREE.SphereGeometry(1.12, Math.max(64, seg), Math.max(64, seg)),
      orbitPrimary: new THREE.TorusGeometry(1.37, 0.0024, 8, 160),
      orbitSecondary: new THREE.TorusGeometry(1.46, 0.0020, 8, 160),
    };
  }, [deviceProfile.globeSegments]);

  useEffect(() => {
    return () => {
      geometries.earth.dispose();
      geometries.atmosphere.dispose();
      geometries.orbitPrimary.dispose();
      geometries.orbitSecondary.dispose();
    };
  }, [geometries]);

  useFrame((_, delta) => {
    const persp = camera as THREE.PerspectiveCamera;
    const fovRad = THREE.MathUtils.degToRad(persp.fov);
    const halfTan = Math.tan(fovRad / 2);

    const targetCamZ = computeGlobeCameraZ(
      size.width,
      size.height,
      stageLayoutRef.current.stageMaxHeightRatio || 0.68,
      persp.fov
    );

    if (Math.abs(persp.position.z - targetCamZ) > 0.005) {
      persp.position.z = targetCamZ;
      persp.updateProjectionMatrix();
    }

    const worldVisibleH = 2 * targetCamZ * halfTan;
    const targetY = stageLayoutRef.current.centerYOffsetRatio * worldVisibleH;

    const scroll = scrollStateRef.current;
    const scrollScale = 1 - scroll.progress * 0.22;
    const combinedScale = scroll.introScale * scrollScale;

    if (rootGroupRef.current) {
      rootGroupRef.current.position.y = targetY - scroll.progress * 0.16;
      rootGroupRef.current.scale.setScalar(combinedScale);
      rootGroupRef.current.rotation.x = THREE.MathUtils.degToRad(12);
      rootGroupRef.current.rotation.y = 0;
      rootGroupRef.current.rotation.z = THREE.MathUtils.degToRad(-11);
    }

    const dt = Math.min(delta, 0.05);
    if (spinGroupRef.current && !deviceProfile.prefersReducedMotion) {
      spinGroupRef.current.rotation.y += dt * 0.042;
    }

    const fadeFromScroll = 1 - scroll.progress * 0.72;
    const effectiveOpacity = THREE.MathUtils.clamp(scroll.introOpacity * fadeFromScroll, 0, 1);

    earthUniforms.uOpacity.value = effectiveOpacity;
    earthUniforms.uAtmosphereIntensity.value = fadeFromScroll;
    atmoUniforms.uOpacity.value = effectiveOpacity;
    atmoUniforms.uIntensity.value = fadeFromScroll;

    if (!deviceProfile.prefersReducedMotion) {
      orbitPrimaryUniforms.uPhase.value += dt * 0.42;
      orbitSecondaryUniforms.uPhase.value -= dt * 0.28;
    }
    orbitPrimaryUniforms.uOpacity.value = 0.32 * effectiveOpacity;
    orbitSecondaryUniforms.uOpacity.value = 0.22 * effectiveOpacity;
  });

  // Start rotated so Europe, Africa, Middle East, and India sit prominently in view
  const initialEarthYaw = -2.42;

  return (
    <group ref={rootGroupRef}>
      <group ref={spinGroupRef} rotation={[0, initialEarthYaw, 0]}>
        <mesh geometry={geometries.earth} renderOrder={2}>
          <shaderMaterial
            vertexShader={EARTH_VERTEX_SHADER}
            fragmentShader={EARTH_FRAGMENT_SHADER}
            uniforms={earthUniforms}
            transparent
            depthWrite
          />
        </mesh>
      </group>

      <mesh geometry={geometries.atmosphere} renderOrder={1}>
        <shaderMaterial
          vertexShader={ATMO_VERTEX_SHADER}
          fragmentShader={ATMO_FRAGMENT_SHADER}
          uniforms={atmoUniforms}
          side={THREE.BackSide}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh
        geometry={geometries.orbitPrimary}
        rotation={[1.18, 0.36, -0.44]}
        renderOrder={3}
      >
        <shaderMaterial
          vertexShader={ORBIT_VERTEX_SHADER}
          fragmentShader={ORBIT_FRAGMENT_SHADER}
          uniforms={orbitPrimaryUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {deviceProfile.tier !== "low" && (
        <mesh
          geometry={geometries.orbitSecondary}
          rotation={[1.92, -0.32, 0.36]}
          renderOrder={3}
        >
          <shaderMaterial
            vertexShader={ORBIT_VERTEX_SHADER}
            fragmentShader={ORBIT_FRAGMENT_SHADER}
            uniforms={orbitSecondaryUniforms}
            transparent
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

export default function BennovateGlobeCanvas(props: BennovateGlobeCanvasProps) {
  const { deviceProfile, isActive } = props;
  const [contextLost, setContextLost] = useState(false);

  if (!deviceProfile.webglSupported || contextLost) {
    return <BennovateGlobeFallback className="w-full h-full" />;
  }

  const frameloop: "always" | "demand" | "never" = !isActive
    ? "never"
    : deviceProfile.prefersReducedMotion
      ? "demand"
      : "always";

  return (
    <WebGLErrorBoundary fallback={<BennovateGlobeFallback className="w-full h-full" />}>
      <Canvas
        dpr={deviceProfile.dprRange}
        frameloop={frameloop}
        camera={{ fov: 36, near: 0.1, far: 100, position: [0, 0, 6] }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
        className="w-full h-full block pointer-events-none"
      >
        <EarthScene {...props} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
