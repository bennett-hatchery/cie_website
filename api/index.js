const { spawn } = require('child_process');
const path = require('path');

// Disable Vercel's default body parser so we can read the raw stream for PHP CGI
module.exports.config = {
  api: {
    bodyParser: false,
  },
};

module.exports = async (req, res) => {
  const userDir = process.cwd();
  
  // Set paths relative to userDir
  const nativeDir = path.join(userDir, 'node_modules/@libphp/almalinux-9-v85/native');
  const phpCgiPath = path.join(nativeDir, 'php/php-cgi');
  const libDir = path.join(nativeDir, 'lib');
  const phpDir = path.join(nativeDir, 'php');
  const modulesDir = path.join(nativeDir, 'php/modules');
  
  // Entrypoint file (Laravel's public/index.php)
  const entrypoint = path.join(userDir, 'public/index.php');

  // Parse request url for query string
  const urlParts = req.url.split('?');
  const queryString = urlParts[1] || '';

  // Prepare environment variables for PHP CGI
  const env = {
    ...process.env,
    PATH: `${phpDir}:${process.env.PATH || ''}`,
    SERVER_ROOT: userDir,
    DOCUMENT_ROOT: path.join(userDir, 'public'),
    SERVER_NAME: req.headers.host ? req.headers.host.split(':')[0] : 'localhost',
    SERVER_PORT: '443',
    HTTPS: 'On',
    REDIRECT_STATUS: '200',
    SCRIPT_NAME: '/index.php',
    REQUEST_URI: req.url,
    SCRIPT_FILENAME: entrypoint,
    PATH_TRANSLATED: entrypoint,
    REQUEST_METHOD: req.method,
    QUERY_STRING: queryString,
    GATEWAY_INTERFACE: 'CGI/1.1',
    SERVER_PROTOCOL: 'HTTP/1.1',
    SERVER_SOFTWARE: 'Apache',
    LD_LIBRARY_PATH: process.env.LD_LIBRARY_PATH ? `${libDir}:${process.env.LD_LIBRARY_PATH}` : libDir,
    PHPRC: phpDir
  };

  if (req.headers['content-type']) {
    env.CONTENT_TYPE = req.headers['content-type'];
  }
  if (req.headers['x-real-ip']) {
    env.REMOTE_ADDR = req.headers['x-real-ip'];
  }

  // Convert HTTP headers to environment variables
  Object.keys(req.headers).forEach(header => {
    const name = 'HTTP_' + header.toUpperCase().replace(/-/g, '_');
    env[name] = req.headers[header];
  });

  // Since we disabled Vercel's body parser, we must read the raw stream
  let bodyBuffer = Buffer.alloc(0);
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    bodyBuffer = await new Promise((resolve, reject) => {
      const chunks = [];
      req.on('data', chunk => chunks.push(chunk));
      req.on('end', () => resolve(Buffer.concat(chunks)));
      req.on('error', err => reject(err));
    });
    
    if (bodyBuffer.length > 0) {
      env.CONTENT_LENGTH = bodyBuffer.length.toString();
    } else if (req.headers['content-length']) {
      env.CONTENT_LENGTH = req.headers['content-length'];
    }
  }

  const options = {
    stdio: ['pipe', 'pipe', 'pipe'],
    env: env,
    cwd: userDir
  };

  // Override extension_dir dynamically to point to the correct folder and disable expose_php
  const phpArgs = [
    '-d', `extension_dir=${modulesDir}`,
    '-d', 'expose_php=Off',
    entrypoint
  ];

  const php = spawn(phpCgiPath, phpArgs, options);

  const chunks = [];
  php.stdout.on('data', data => {
    chunks.push(data);
  });

  php.stderr.on('data', data => {
    console.error('PHP CGI stderr:', data.toString());
  });

  php.on('close', (code, signal) => {
    if (code !== 0) {
      console.log(`PHP CGI process closed with code ${code} and signal ${signal}`);
    }

    const response = Buffer.concat(chunks);
    const headersPos = response.indexOf('\r\n\r\n');
    
    // If no valid headers partition, treat the whole response as body
    let rawHeaders = '';
    let body = response;
    let statusCode = 200;

    if (headersPos !== -1) {
      rawHeaders = response.slice(0, headersPos).toString();
      body = response.slice(headersPos + 4);
    }

    // Parse CGI headers
    const responseHeaders = {};
    const headerLines = rawHeaders ? rawHeaders.split('\r\n') : [];
    for (let header of headerLines) {
      const index = header.indexOf(':');
      if (index === -1) continue;
      const key = header.slice(0, index).trim().toLowerCase();
      const value = header.slice(index + 1).trim();

      // Suppress server technology & version disclosure headers (WAPT-03)
      if (key === 'x-powered-by' || key === 'server' || key === 'x-runtime') {
        continue;
      }

      // Validate header name is a valid HTTP token (alphanumeric and some symbols)
      if (!/^[a-zA-Z0-9!#$%&'*+.^_`|~-]+$/.test(key)) {
        console.warn(`Ignoring invalid HTTP header name: "${key}"`);
        continue;
      }

      if (key === 'status') {
        statusCode = parseInt(value.split(' ')[0], 10) || 200;
      } else {
        if (responseHeaders[key]) {
          if (Array.isArray(responseHeaders[key])) {
            responseHeaders[key].push(value);
          } else {
            responseHeaders[key] = [responseHeaders[key], value];
          }
        } else {
          responseHeaders[key] = value;
        }
      }
    }

    // If headersPos was not found, the response might be a raw PHP error/warning output
    if (headersPos === -1 && response.length > 0) {
      statusCode = 500;
      res.setHeader('content-type', 'text/html');
    }

    // Set status and headers
    res.status(statusCode);
    for (const [key, value] of Object.entries(responseHeaders)) {
      if (key === 'x-powered-by' || key === 'server') {
        continue;
      }
      if (key === 'set-cookie') {
        res.setHeader('Set-Cookie', value);
      } else {
        res.setHeader(key, value);
      }
    }

    // Enforce anti-framing and security headers (WAPT-02 & WAPT-03)
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    if (!res.getHeader('Content-Security-Policy')) {
      res.setHeader('Content-Security-Policy', "frame-ancestors 'self';");
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.removeHeader('X-Powered-By');
    res.removeHeader('x-powered-by');
    res.removeHeader('Server');

    // Send body
    res.send(body);
  });

  php.on('error', err => {
    console.error('PHP CGI spawn error:', err);
    res.status(500).send(`PHP CGI spawn error: ${err}`);
  });

  // Write the pristine raw body buffer to PHP stdin
  if (req.method !== 'GET' && req.method !== 'HEAD' && bodyBuffer.length > 0) {
    php.stdin.write(bodyBuffer);
  }
  php.stdin.end();
};
