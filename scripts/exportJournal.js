#!/usr/bin/env node
const path = require('path');
const { readFileSync, writeFileSync } = require('fs');

const base = path.resolve(__dirname, '..', 'workspace');
const journal = JSON.parse(readFileSync(path.join(base, 'journal.json'), 'utf-8') || '[]');
const stamps = JSON.parse(readFileSync(path.join(base, 'moodStamps.json'), 'utf-8') || '[]');

const exportPayload = {
  when: new Date().toISOString(),
  journalCount: journal.length,
  moodStamps: stamps.slice(0, 5)
};

writeFileSync(path.join(base, 'exported.json'), JSON.stringify(exportPayload, null, 2));
console.log('exported quick snapshot', exportPayload.moodStamps.length);
