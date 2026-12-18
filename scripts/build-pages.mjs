import { createRequire } from 'node:module';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { build } = require(require.resolve('esbuild', {
  paths: [root, join(root, 'node_modules', '.pnpm')],
}));
const destination = join(root, 'outputs', 'imao-pages');
const address = new URL(process.argv[2] || 'https://commongits-hub.github.io/imao/');
if (address.origin !== 'https://commongits-hub.github.io' ||
    !/^\/[a-z0-9-]+\/$/.test(address.pathname) || address.search || address.hash) {
  throw Error('Expected a CommonGit project URL with a trailing slash');
}
const assets = [
  'imao-dog.png',
  'favicon.svg',
  'fonts/fredoka-latin-wght-normal.woff2',
  'fonts/gochi-hand-latin-400-normal.woff2',
  'fonts/fredoka-OFL.txt',
  'fonts/gochi-hand-OFL.txt',
];
await mkdir(join(destination, 'fonts'), { recursive: true });
for (const file of assets) {
  await copyFile(join(root, 'public', file), join(destination, file));
}

// Pages hosts this site below a repository name. Keep the same relative
// paths when SVGs, styles and the download handler request their assets.
function portable(source) {
  for (const file of assets) source = source.replaceAll('/' + file, './' + file);
  return source;
}

const bundle = await build({
  absWorkingDir: root,
  stdin: {
    contents: `import {createRoot} from 'react-dom/client';
      import Home from './app/page';
      createRoot(document.getElementById('root')).render(<Home />);`,
    loader: 'tsx',
    resolveDir: root,
  },
  bundle: true,
  platform: 'browser',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  legalComments: 'inline',
  write: false,
});
const script = portable(bundle.outputFiles[0].text);
const css = portable(await readFile(join(root, 'app/globals.css'), 'utf8'));
const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>IMAO | In My Alpha Opinion</title>
  <meta name="description" content="he knows. but he is just dog.">
  <meta name="theme-color" content="#92d5ff">
  <link rel="canonical" href="${address.href}">
  <meta property="og:url" content="${address.href}">
  <meta property="og:title" content="IMAO | In My Alpha Opinion">
  <meta property="og:description" content="he knows. but he is just dog.">
  <meta property="og:image" content="${address.href}imao-dog.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="./favicon.svg">
  <link rel="stylesheet" href="./style.css">
  <link rel="preload" href="./imao-dog.png" as="image">
  <script defer src="./app.js"></script>
</head>
<body>
  <div id="root"></div>
  <noscript><h1>IMAO</h1><p>he knows. but he is just dog.</p><img src="./imao-dog.png" width="360" alt="Giggling puppy"></noscript>
</body>
</html>
`;
for (const [name, content] of Object.entries({
  'index.html': html,
  'style.css': css,
  'app.js': script,
  '.nojekyll': '',
})) {
  await writeFile(join(destination, name), content);
}
for (const dep of ['react', 'react-dom']) {
  const from = dirname(require.resolve(dep + '/package.json'));
  await copyFile(join(from, 'LICENSE'), join(destination, dep + '-LICENSE.txt'));
}
console.log('Built', address.href);
