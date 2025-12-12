// Ruta: scripts/add_path_headers.cjs
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const extComment = {
  '.js': (p)=>`// Ruta: ${p}`,
  '.ts': (p)=>`// Ruta: ${p}`,
  '.d.ts': (p)=>`// Ruta: ${p}`,
  '.svelte': (p)=>`<!-- Ruta: ${p} -->`,
  '.html': (p)=>`<!-- Ruta: ${p} -->`,
  '.md': (p)=>`<!-- Ruta: ${p} -->`,
  '.css': (p)=>`/* Ruta: ${p} */`,
  '.txt': (p)=>`# Ruta: ${p}`,
  '.svg': (p)=>`<!-- Ruta: ${p} -->`,
  '.env': (p)=>`# Ruta: ${p}`,
  '.gitignore': (p)=>`# Ruta: ${p}`,
  'dotfile': (p)=>`# Ruta: ${p}`
};

const binaryExts = new Set(['.png','.jpg','.jpeg','.gif','.ico','.db']);
const skipNames = new Set(['package-lock.json','package.json','jsconfig.json','.prettierrc']);

function shouldSkip(filePath, stat) {
  const base = path.basename(filePath);
  if (skipNames.has(base)) return true;
  if (stat.size > 1024*200) return true; // skip large files
  const ext = path.extname(filePath).toLowerCase();
  if (binaryExts.has(ext)) return true;
  return false;
}

function getCommentFor(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (extComment[ext]) return extComment[ext];
  const base = path.basename(filePath);
  if (base === '.gitignore' || base === '.npmrc' || base === '.prettierignore') return extComment['dotfile'];
  // default: line comment
  return (p)=>`// Ruta: ${p}`;
}

function isAlreadyPresent(content, relPath) {
  return content.split('\n').slice(0,5).some(l => l.includes('Ruta:') && l.includes(relPath));
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === '.git') continue;
      walk(full);
      continue;
    }
    const stat = fs.statSync(full);
    if (shouldSkip(full, stat)) continue;
    let rel = path.relative(root, full).replace(/\\/g, '/');
    // read as utf8
    let content;
    try {
      content = fs.readFileSync(full, 'utf8');
    } catch (err) {
      console.error('Skipping (read error):', rel, err.message);
      continue;
    }
    if (isAlreadyPresent(content, rel)) {
      console.log('Already has header:', rel);
      continue;
    }
    const commentFactory = getCommentFor(full);
    const header = commentFactory(rel) + '\n';
    let newContent = header + content;
    try {
      fs.writeFileSync(full, newContent, 'utf8');
      console.log('Patched:', rel);
    } catch (err) {
      console.error('Failed to write:', rel, err.message);
    }
  }
}

walk(root);
console.log('Done.');
