const { execSync } = require('child_process');
const path = require('path');

const userDir = process.cwd();
const phpBin = path.join(userDir, 'node_modules/@libphp/almalinux-9-v85/native/php/php');
const composerBin = path.join(userDir, 'node_modules/@libphp/almalinux-9-v85/native/php/composer');
const modulesDir = path.join(userDir, 'node_modules/@libphp/almalinux-9-v85/native/php/modules');
const libDir = path.join(userDir, 'node_modules/@libphp/almalinux-9-v85/native/lib');

console.log('🐘 [Build] Running composer install...');
execSync(
  `"${phpBin}" -d extension_dir="${modulesDir}" "${composerBin}" install --no-dev --no-scripts --optimize-autoloader --ignore-platform-reqs`,
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      COMPOSER_HOME: '/tmp',
      LD_LIBRARY_PATH: libDir
    }
  }
);

console.log('🐘 [Build] Running npm run build...');
execSync('npm run build', { stdio: 'inherit' });
