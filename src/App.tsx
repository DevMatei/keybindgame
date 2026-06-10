import { useState, useEffect } from 'react';
import { getPressedKeyCombo, formatReadableCombo } from './utils/keyNormalizer';

export default function App() {
  const [lastPress, setLastPress] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const combo = getPressedKeyCombo(e);
      if (combo) {
        e.preventDefault();
        setLastPress(combo);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app-container">
      <h1>Key Normalizer Test</h1>
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p>Press any keyboard combination to test:</p>
        <div style={{ margin: '20px 0', padding: '20px', border: '1px dashed var(--border-color)', borderRadius: '8px' }}>
          {lastPress ? (
            <div>
              <p>Canonical: <code>{lastPress}</code></p>
              <p style={{ marginTop: '10px' }}>
                macOS: <kbd>{formatReadableCombo(lastPress, 'macOS')}</kbd> | 
                Windows: <kbd>{formatReadableCombo(lastPress, 'Windows')}</kbd>
              </p>
            </div>
          ) : (
            <span style={{ color: 'var(--text-secondary)' }}>Waiting for keypress...</span>
          )}
        </div>
      </div>
    </div>
  )
}
