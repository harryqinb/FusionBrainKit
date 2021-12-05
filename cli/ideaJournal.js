#!/usr/bin/env node
const { readFileSync, writeFileSync } = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const journalPath = path.join(repoRoot, 'workspace', 'journal.json');

function loadJournal() {
  try {
    return JSON.parse(readFileSync(journalPath, 'utf-8'));
  } catch (cause) {
    return [];
  }
}

function pushEntry(entry) {
  const journal = loadJournal();
  journal.unshift(entry);
  writeFileSync(journalPath, JSON.stringify(journal, null, 2));
}

const [title = 'Unnamed spark', tags = 'uncategorized'] = process.argv.slice(2);
pushEntry({ title, tags: tags.split(','), createdAt: new Date().toISOString() });
console.log('noted idea', title);
