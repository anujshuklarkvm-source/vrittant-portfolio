import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_PROFILE } from '../../src/data/profile.js';
import { DEFAULT_PROJECTS } from '../../src/data/projects.js';
import { DEFAULT_ARTICLES } from '../../src/data/articles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORTFOLIO_ROOT = path.resolve(__dirname, '../..');

const EXPECTED_PROJECT_SLUGS = [
  'placement-management-portal',
  'saas-analytics-engine',
  'shastrarth',
  'truduty',
  'ayur-ganit',
  'purvabhas',
  'chhal-bhedak',
  'samdarshi',
  'artha-niti',
  'sanyojak',
  'bhaav-darshi',
];

const FORBIDDEN_CYBERSECURITY_TERMS = [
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

const FORBIDDEN_FABRICATIONS = [
  'pulseflow',
  'documind',
  'craftui',
  'anuj.dev@example.com',
  'github.com/anujshukla',
  '99/100',
  '35%',
  '94%',
  '1,200+',
];

test('profile matches verified Full-Stack & ML Engineering identity', () => {
  assert.equal(DEFAULT_PROFILE.name, 'Anuj Shukla');
  assert.equal(DEFAULT_PROFILE.role, 'Full-Stack & Machine Learning Engineer');
  assert.equal(DEFAULT_PROFILE.email, 'anujshukla1235@gmail.com');
  assert.equal(DEFAULT_PROFILE.phone, '+91 9691968242');
  assert.equal(DEFAULT_PROFILE.location, 'Gwalior, Madhya Pradesh, India');
  assert.equal(DEFAULT_PROFILE.github, '');
  assert.equal(DEFAULT_PROFILE.linkedin, '');
  assert.equal(DEFAULT_PROFILE.education.length, 2);
  assert.equal(DEFAULT_PROFILE.leadership.length, 2);
  assert.equal(DEFAULT_PROFILE.certifications.length, 3);
});

test('projects include all 11 verified case studies with complete architecture and case study fields', () => {
  assert.equal(DEFAULT_PROJECTS.length, 11);
  const actualSlugs = DEFAULT_PROJECTS.map((p) => p.slug);
  for (const slug of EXPECTED_PROJECT_SLUGS) {
    assert.ok(actualSlugs.includes(slug), `Missing project slug: ${slug}`);
  }
  for (const proj of DEFAULT_PROJECTS) {
    assert.ok(proj.architecture.nodes.length >= 3, `${proj.slug} missing architecture nodes`);
    assert.ok(proj.architecture.edges.length >= 2, `${proj.slug} missing architecture edges`);
    assert.ok(proj.caseStudy.problem.length > 20, `${proj.slug} missing problem statement`);
    assert.ok(proj.caseStudy.approach.length > 20, `${proj.slug} missing approach`);
    assert.ok(proj.caseStudy.decisions.length >= 2, `${proj.slug} missing decisions`);
    assert.ok(proj.caseStudy.outcomes.length > 15, `${proj.slug} missing outcomes`);
    assert.ok(proj.caseStudy.limitations.length > 15, `${proj.slug} missing limitations`);
  }
});

test('articles include 5 grounded posts linked bidirectionally to verified projects', () => {
  assert.equal(DEFAULT_ARTICLES.length, 5);
  const projectMap = new Map(DEFAULT_PROJECTS.map((p) => [p.slug, p]));
  for (const article of DEFAULT_ARTICLES) {
    const linked = projectMap.get(article.relatedProjectSlug);
    assert.ok(linked, `Article ${article.slug} references missing project ${article.relatedProjectSlug}`);
    assert.ok(
      linked.relatedPosts.includes(article.slug),
      `Project ${linked.slug} must list related post ${article.slug}`
    );
    assert.ok(
      article.sections.some((s) => s.code && s.code.content.length > 20),
      `Article ${article.slug} must include a copyable code snippet`
    );
  }
});

test('strict bio & data integrity guard: zero cybersecurity keywords or fabricated placeholder data', () => {
  const dataFiles = ['profile.js', 'projects.js', 'articles.js'];
  for (const file of dataFiles) {
    const content = fs.readFileSync(path.join(PORTFOLIO_ROOT, 'src/data', file), 'utf8').toLowerCase();
    for (const term of FORBIDDEN_CYBERSECURITY_TERMS) {
      assert.equal(
        content.includes(term),
        false,
        `Forbidden cybersecurity keyword "${term}" found in src/data/${file}`
      );
    }
    for (const fake of FORBIDDEN_FABRICATIONS) {
      assert.equal(
        content.includes(fake),
        false,
        `Forbidden fabricated content "${fake}" found in src/data/${file}`
      );
    }
  }
});
