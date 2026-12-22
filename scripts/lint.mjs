import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

const FORBIDDEN_DATA_TERMS = [
  'cybersecurity',
  'cyber security',
  'infosys springboard',
  'yara',
  'phishing',
  'mini-edr',
  'scapy',
  'intrusion detection',
  'aws configuration auditor',
];

const BANNED_CDNS = [
  'cdn.tailwindcss.com',
  'cdnjs.cloudflare.com',
  'placehold.co',
  'fonts.googleapis.com',
];

function collectFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function main() {
  const violations = [];
  const jsFiles = [
    ...collectFiles(path.join(ROOT_DIR, 'src'), ['.js', '.mjs']),
    ...collectFiles(path.join(ROOT_DIR, 'scripts'), ['.js', '.mjs']),
    ...collectFiles(path.join(ROOT_DIR, 'tests'), ['.js', '.mjs']),
  ];

  // 1. Syntax check all JS/MJS files via node --check
  for (const file of jsFiles) {
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    } catch (err) {
      violations.push(`Syntax error in ${path.relative(ROOT_DIR, file)}: ${err.message}`);
    }
  }

  // 2. Security & CDN checks across src/
  const srcFiles = collectFiles(path.join(ROOT_DIR, 'src'), ['.js', '.html', '.css']);
  for (const file of srcFiles) {
    const rel = path.relative(ROOT_DIR, file);
    const content = fs.readFileSync(file, 'utf8');
    const lower = content.toLowerCase();

    for (const cdn of BANNED_CDNS) {
      if (lower.includes(cdn)) {
        violations.push(`Banned external CDN "${cdn}" found in ${rel}`);
      }
    }

    if (file.endsWith('.js')) {
      if (/\bonclick\s*=|\bonerror\s*=|\bonload\s*=/i.test(content)) {
        violations.push(`Inline event handler attribute found in ${rel}`);
      }
      if (/\beval\s*\(|new\s+Function\s*\(|document\.write\s*\(/.test(content)) {
        violations.push(`Dangerous dynamic execution pattern found in ${rel}`);
      }
    }

    if (rel.startsWith('src/data/') || rel === 'src/template.html') {
      for (const term of FORBIDDEN_DATA_TERMS) {
        if (lower.includes(term)) {
          violations.push(`Forbidden bio/data term "${term}" found in ${rel}`);
        }
      }
    }
  }

  if (violations.length > 0) {
    console.error('Lint failed:\n' + violations.map((v) => ` - ${v}`).join('\n'));
    process.exit(1);
  }

  console.log(`Lint passed: checked ${jsFiles.length} JS/MJS files and ${srcFiles.length} source files.`);
}

main();
