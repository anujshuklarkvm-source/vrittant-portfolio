import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { DEFAULT_PROFILE } from '../src/data/profile.js';
import { DEFAULT_PROJECTS } from '../src/data/projects.js';
import { escapeHtml } from '../src/utils/sanitize.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');
const PROJECTS_DIR = path.join(ROOT_DIR, 'projects');
const BASE_URL = 'https://vrittant.portfolio';

/**
 * Scans JS code outside comments, strings, and template literals to locate
 * top-level `import` and `export` statements at braceDepth === 0.
 */
function scanTopLevelModuleStatements(code) {
  const imports = [];
  const edits = [];
  const exportsList = [];
  let braceDepth = 0;
  let i = 0;
  const n = code.length;
  const templateStack = [];

  const isStmtBoundary = (pos) => {
    let k = pos - 1;
    while (k >= 0 && (code[k] === ' ' || code[k] === '\t')) k -= 1;
    return k < 0 || code[k] === '\n' || code[k] === '\r' || code[k] === ';' || code[k] === '}';
  };

  while (i < n) {
    const ch = code[i];
    const next = code[i + 1];

    // Line comment
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < n && code[i] !== '\n') i += 1;
      continue;
    }

    // Block comment
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i += 1;
      i += 2;
      continue;
    }

    // Regex literal (after operators, punctuation, keywords, or start of line)
    if (ch === '/') {
      let prevIdx = i - 1;
      while (prevIdx >= 0 && (code[prevIdx] === ' ' || code[prevIdx] === '\t' || code[prevIdx] === '\r' || code[prevIdx] === '\n')) {
        prevIdx -= 1;
      }
      const prevCh = prevIdx >= 0 ? code[prevIdx] : '';
      const beforePrev = code.slice(Math.max(0, prevIdx - 6), prevIdx + 1);
      const isRegexStart =
        prevIdx < 0 ||
        '(=[,;:!&|?{}+-~^%<>'.includes(prevCh) ||
        /\b(?:return|throw|case|in|of|typeof|delete|void|new)$/.test(beforePrev);
      if (isRegexStart) {
        i += 1;
        let inClass = false;
        while (i < n) {
          if (code[i] === '\\') {
            i += 2;
            continue;
          }
          if (code[i] === '[') inClass = true;
          else if (code[i] === ']') inClass = false;
          else if (code[i] === '/' && !inClass) {
            i += 1;
            while (i < n && /[a-z]/i.test(code[i])) i += 1;
            break;
          } else if (code[i] === '\n') {
            break;
          }
          i += 1;
        }
        continue;
      }
    }

    // Quoted strings
    if (ch === '\'' || ch === '"') {
      const q = ch;
      i += 1;
      while (i < n) {
        if (code[i] === '\\') {
          i += 2;
          continue;
        }
        if (code[i] === q) {
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    // Template literals
    if (ch === '`') {
      i += 1;
      while (i < n) {
        if (code[i] === '\\') {
          i += 2;
          continue;
        }
        if (code[i] === '$' && code[i + 1] === '{') {
          templateStack.push(braceDepth);
          braceDepth += 1;
          i += 2;
          break;
        }
        if (code[i] === '`') {
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    if (ch === '{') {
      braceDepth += 1;
      i += 1;
      continue;
    }

    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      i += 1;
      if (templateStack.length > 0 && braceDepth === templateStack[templateStack.length - 1]) {
        templateStack.pop();
        while (i < n) {
          if (code[i] === '\\') {
            i += 2;
            continue;
          }
          if (code[i] === '$' && code[i + 1] === '{') {
            templateStack.push(braceDepth);
            braceDepth += 1;
            i += 2;
            break;
          }
          if (code[i] === '`') {
            i += 1;
            break;
          }
          i += 1;
        }
      }
      continue;
    }

    if (braceDepth === 0 && templateStack.length === 0 && isStmtBoundary(i)) {
      const rest = code.slice(i);

      // Top-level import statement
      if (/^import\b/.test(rest)) {
        const start = i;
        let j = i + 6;
        let stmtBrace = 0;
        while (j < n) {
          const c = code[j];
          if (c === '\'' || c === '"') {
            const q = c;
            j += 1;
            while (j < n) {
              if (code[j] === '\\') {
                j += 2;
                continue;
              }
              if (code[j] === q) {
                j += 1;
                break;
              }
              j += 1;
            }
            if (stmtBrace === 0) {
              while (j < n && (code[j] === ' ' || code[j] === '\t')) j += 1;
              if (code[j] === ';') j += 1;
              break;
            }
            continue;
          }
          if (c === '{') stmtBrace += 1;
          else if (c === '}') stmtBrace = Math.max(0, stmtBrace - 1);
          else if (c === ';' && stmtBrace === 0) {
            j += 1;
            break;
          }
          j += 1;
        }
        const stmtText = code.slice(start, j);
        const match = stmtText.match(/^import\s+(?:([\s\S]*?)\s+from\s+)?['"]([^'"]+)['"]\s*;?$/);
        if (match) {
          imports.push({ start, end: j, clause: match[1] ? match[1].trim() : '', specifier: match[2] });
        }
        i = j;
        continue;
      }

      // Top-level export statement
      if (/^export\b/.test(rest)) {
        const declMatch = rest.match(/^export\s+(const|let|var|class|async\s+function|function)\s+([A-Za-z_$][\w$]*)/);
        if (declMatch) {
          edits.push({ start: i, end: i + 7, replacement: '' }); // remove "export "
          exportsList.push(declMatch[2]);
          i += 7;
          continue;
        }
        const defaultMatch = rest.match(/^export\s+default\s+/);
        if (defaultMatch) {
          edits.push({ start: i, end: i + defaultMatch[0].length, replacement: '__exports.default = ' });
          i += defaultMatch[0].length;
          continue;
        }
        const listMatch = rest.match(/^export\s*\{([^}]+)\}\s*;?/);
        if (listMatch) {
          for (const part of listMatch[1].split(',')) {
            const clean = part.trim();
            if (!clean) continue;
            const [localName, exportName] = clean.split(/\s+as\s+/).map((s) => s.trim());
            exportsList.push(exportName ? `${exportName}: ${localName}` : localName);
          }
          edits.push({ start: i, end: i + listMatch[0].length, replacement: '' });
          i += listMatch[0].length;
          continue;
        }
      }
    }

    i += 1;
  }

  return { imports, edits, exportsList };
}

function collectImports(code, filePath) {
  const { imports } = scanTopLevelModuleStatements(code);
  return imports
    .filter((imp) => imp.specifier.startsWith('.'))
    .map((imp) => path.resolve(path.dirname(filePath), imp.specifier));
}

function transformModule(code, filePath) {
  const relId = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
  const { imports, edits, exportsList } = scanTopLevelModuleStatements(code);

  const allEdits = [...edits];
  for (const imp of imports) {
    const resolvedId = path
      .relative(ROOT_DIR, path.resolve(path.dirname(filePath), imp.specifier))
      .replace(/\\/g, '/');

    let replacement = `__require('${resolvedId}');`;
    if (imp.clause) {
      if (imp.clause.startsWith('{')) {
        const mapped = imp.clause.replace(/\s+as\s+/g, ': ');
        replacement = `const ${mapped} = __require('${resolvedId}');`;
      } else if (imp.clause.startsWith('* as ')) {
        const ns = imp.clause.slice(5).trim();
        replacement = `const ${ns} = __require('${resolvedId}');`;
      } else {
        replacement = `const ${imp.clause} = __require('${resolvedId}').default;`;
      }
    }
    allEdits.push({ start: imp.start, end: imp.end, replacement });
  }

  allEdits.sort((a, b) => a.start - b.start);

  let cursor = 0;
  let output = '';
  for (const edit of allEdits) {
    output += code.slice(cursor, edit.start) + edit.replacement;
    cursor = edit.end;
  }
  output += code.slice(cursor);

  const exportLines = exportsList.map((entry) =>
    entry.includes(':')
      ? `__exports.${entry.split(':')[0].trim()} = ${entry.split(':')[1].trim()};`
      : `__exports.${entry} = ${entry};`
  );

  return `  '${relId}': function(__exports, __require) {\n${output}\n${exportLines.join('\n')}\n  }`;
}

function buildJsBundle(entryFile) {
  const visited = new Set();
  const orderedFiles = [];

  function visit(filePath) {
    const abs = path.resolve(filePath);
    if (visited.has(abs)) return;
    visited.add(abs);
    const source = fs.readFileSync(abs, 'utf8');
    const deps = collectImports(source, abs);
    for (const dep of deps) {
      visit(dep);
    }
    orderedFiles.push({ path: abs, source });
  }

  visit(entryFile);

  const moduleEntries = orderedFiles.map((item) => transformModule(item.source, item.path));
  const entryId = path.relative(ROOT_DIR, entryFile).replace(/\\/g, '/');

  return `/* Built offline by scripts/build.mjs */
(function () {
  'use strict';
  var __modules = {
${moduleEntries.join(',\n')}
  };
  var __cache = {};
  function __require(id) {
    if (__cache[id]) return __cache[id];
    var factory = __modules[id];
    if (!factory) throw new Error('Module not found: ' + id);
    var exports = {};
    __cache[id] = exports;
    factory(exports, __require);
    return exports;
  }
  __require('${entryId}');
})();
`;
}

function buildRootJsonLd() {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: DEFAULT_PROFILE.name,
    jobTitle: DEFAULT_PROFILE.role,
    email: `mailto:${DEFAULT_PROFILE.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gwalior',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    alumniOf: DEFAULT_PROFILE.education.map((edu) => ({
      '@type': 'CollegeOrUniversity',
      name: edu.institution,
    })),
    knowsAbout: DEFAULT_PROFILE.skillsByCategory.flatMap((cat) => cat.items),
  };

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Vrittant Engineering Case Studies',
    itemListElement: DEFAULT_PROJECTS.map((proj, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: proj.title,
      url: `${BASE_URL}/projects/${proj.slug}/`,
    })),
  };

  return JSON.stringify([person, itemList], null, 2).replace(/</g, '\\u003c');
}

function buildProjectLandingPage(project) {
  const canonicalUrl = `${BASE_URL}/projects/${project.slug}/`;
  const appRedirectUrl = `../../index.html?project=${encodeURIComponent(project.slug)}`;
  const title = `${project.title} — Case Study | Vrittant (Anuj Shukla)`;
  const description = project.summary;
  const jsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description: project.summary,
      author: {
        '@type': 'Person',
        name: DEFAULT_PROFILE.name,
      },
      programmingLanguage: project.techStack,
      keywords: (project.tags || []).join(', '),
      url: canonicalUrl,
    },
    null,
    2
  ).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Vrittant (वृत्तान्त)" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <script type="application/ld+json">
${jsonLd}
  </script>
  <meta http-equiv="refresh" content="0; url=${escapeHtml(appRedirectUrl)}" />
  <link rel="stylesheet" href="../../assets/styles.css" />
  <script>
    window.location.replace(${JSON.stringify(appRedirectUrl)});
  </script>
</head>
<body>
  <main class="container section-block">
    <article class="card" style="padding:1.5rem">
      <h1>${escapeHtml(project.title)}</h1>
      <p>${escapeHtml(project.summary)}</p>
      <p><strong>Tech Stack:</strong> ${escapeHtml((project.techStack || []).join(', '))}</p>
      <p><strong>Problem:</strong> ${escapeHtml(project.caseStudy?.problem || '')}</p>
      <p><strong>Approach:</strong> ${escapeHtml(project.caseStudy?.approach || '')}</p>
      <p><strong>Outcomes:</strong> ${escapeHtml(project.caseStudy?.outcomes || '')}</p>
      <p><a class="btn btn-primary" href="${escapeHtml(appRedirectUrl)}">Open Interactive Case Study on Vrittant</a></p>
    </article>
  </main>
</body>
</html>
`;
}

function buildSitemapXml() {
  const urls = [
    `${BASE_URL}/`,
    `${BASE_URL}/Vrittant_Portfolio.html`,
    ...DEFAULT_PROJECTS.map((proj) => `${BASE_URL}/projects/${proj.slug}/`),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${escapeHtml(u)}</loc>\n  </url>`).join('\n')}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`;
}

function main() {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.mkdirSync(PROJECTS_DIR, { recursive: true });

  // 1. CSS asset
  const cssContent = fs.readFileSync(path.join(SRC_DIR, 'styles', 'main.css'), 'utf8');
  fs.writeFileSync(path.join(ASSETS_DIR, 'styles.css'), cssContent, 'utf8');

  // 2. JS bundle asset (compiled via esbuild including Firebase Web SDK)
  esbuild.buildSync({
    entryPoints: [path.join(SRC_DIR, 'main.js')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    minify: true,
    legalComments: 'none',
    outfile: path.join(ASSETS_DIR, 'app.js'),
  });

  // 3. index.html & synchronized Vrittant_Portfolio.html
  const templateHtml = fs.readFileSync(path.join(SRC_DIR, 'template.html'), 'utf8');
  const builtHtml = templateHtml.replace('{{JSON_LD}}', buildRootJsonLd());
  fs.writeFileSync(path.join(ROOT_DIR, 'index.html'), builtHtml, 'utf8');
  fs.writeFileSync(path.join(ROOT_DIR, 'Vrittant_Portfolio.html'), builtHtml, 'utf8');

  // 4. Pre-rendered /projects/<slug>/index.html pages
  for (const project of DEFAULT_PROJECTS) {
    const dir = path.join(PROJECTS_DIR, project.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), buildProjectLandingPage(project), 'utf8');
  }

  // 5. sitemap.xml & robots.txt
  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), buildSitemapXml(), 'utf8');
  fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), buildRobotsTxt(), 'utf8');

  console.log(
    `Built assets/styles.css, assets/app.js, index.html, Vrittant_Portfolio.html, ${DEFAULT_PROJECTS.length} project pages, sitemap.xml, robots.txt.`
  );
}

main();
