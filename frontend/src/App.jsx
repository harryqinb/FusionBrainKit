import React from 'react';
import { moodPalette } from './lib/moodPalette';

export function App() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: '1.5rem' }}>
      <header>
        <p style={{ color: '#5a5fef', textTransform: 'uppercase', letterSpacing: '0.2rem' }}>
          AuroraForge
        </p>
        <h1 style={{ fontSize: '2rem', marginTop: 0 }}>Log an idea, track a pulse.</h1>
      </header>
      <section style={{ marginTop: '1.5rem' }}>
        <label style={{ display: 'block', fontWeight: 600 }}>Quick thought</label>
        <textarea
          rows="4"
          placeholder="Jot something wild..."
          style={{ width: '100%', borderRadius: '0.6rem', padding: '1rem' }}
        />
      </section>
      <section style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {moodPalette.map(mood => (
          <button
            key={mood.label}
            type="button"
            style={{
              borderRadius: '0.5rem',
              padding: '0.85rem 1.25rem',
              border: '1px solid #dcdde3',
              background: mood.color,
              color: '#fff'
            }}
          >
            {mood.label}
          </button>
        ))}
      </section>
    </main>
  );
}
