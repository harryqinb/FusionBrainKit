export function createMoodStamp({ mood, intensity = 0.4, notes = '' }) {
  return {
    id: `${mood}-${Date.now()}`,
    mood,
    intensity,
    notes,
    recordedAt: new Date().toISOString()
  };
}

export function describeStamp(stamp) {
  const level = stamp.intensity > 0.6 ? 'charged' : 'soft';
  return `${stamp.mood} (${level}) captured at ${new Date(stamp.recordedAt).toLocaleTimeString()}`;
}
