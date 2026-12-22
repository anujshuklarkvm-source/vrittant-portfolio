import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShareUrl,
  buildSocialShareUrls,
  projectToMarkdown,
} from '../../src/utils/share.js';
import { DEFAULT_PROJECTS } from '../../src/data/projects.js';

test('buildShareUrl generates canonical query URLs for projects, posts, and tracks', () => {
  assert.equal(
    buildShareUrl({ type: 'project', slug: 'ayur-ganit', baseUrl: 'https://vrittant.dev/' }),
    'https://vrittant.dev/?project=ayur-ganit'
  );
  assert.equal(
    buildShareUrl({ type: 'post', slug: 'detecting-silent-model-decay-ks-psi', baseUrl: 'https://vrittant.dev/index.html?foo=1#bar' }),
    'https://vrittant.dev/index.html?post=detecting-silent-model-decay-ks-psi'
  );
  assert.equal(
    buildShareUrl({ baseUrl: 'https://vrittant.dev/?project=old' }),
    'https://vrittant.dev/'
  );
});

test('buildSocialShareUrls builds LinkedIn, X, WhatsApp, and Email intents', () => {
  const urls = buildSocialShareUrls({
    title: 'Ayur-Ganit',
    summary: 'Explainable readmission risk prediction',
    url: 'https://vrittant.dev/?project=ayur-ganit',
  });

  assert.match(urls.linkedin, /^https:\/\/www\.linkedin\.com\/sharing\/share-offsite\/\?url=/);
  assert.match(urls.x, /^https:\/\/twitter\.com\/intent\/tweet\?text=/);
  assert.match(urls.whatsapp, /^https:\/\/wa\.me\/\?text=/);
  assert.match(urls.email, /^mailto:\?subject=/);
});

test('projectToMarkdown outputs structured Markdown brief for a case study', () => {
  const md = projectToMarkdown(DEFAULT_PROJECTS[0], 'https://vrittant.dev/?project=placement-management-portal');
  assert.match(md, /^# Placement Management Portal/m);
  assert.match(md, /## Problem Statement/);
  assert.match(md, /## Key Engineering Decisions/);
  assert.match(md, /https:\/\/vrittant\.dev\/\?project=placement-management-portal/);
});
