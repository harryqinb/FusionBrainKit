#!/usr/bin/env node
const path = require('path');
const { readFileSync, writeFileSync } = require('fs');

const stampFile = path.resolve(__dirname, '..', 'workspace', 'moodStamps.json');

function addStamp(mood, intensity) {
  const existing = JSON.parse(readFileSync(stampFile, 'utf-8') || '[]');
  existing.unshift({ mood, intensity, recordedAt: new Date().toISOString() });
  writeFileSync(stampFile, JSON.stringify(existing, null, 2));
}

const [mood = 'thoughtful', intensity = '0.6'] = process.argv.slice(2);
addStamp(mood, Number(intensity));
console.log(`mood stamp saved: ${mood}`);
