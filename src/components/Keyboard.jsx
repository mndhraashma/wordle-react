const ROWS = [
  'QWERTYUIOP'.split(''),
  'ASDFGHJKL'.split(''),
  ['ENTER', ...'ZXCVBNM'.split(''), 'BACKSPACE'],
];

export default function Keyboard({ keyStatuses, onKey }) {
  return (
    <div className="keyboard">
      {ROWS.map((row, i) => (
        <div className="keyboard-row" key={i}>
          {row.map((key) => {
            const wide = key.length > 1;
            const status = keyStatuses[key] || '';
            return (
              <button
                key={key}
                type="button"
                className={`key ${status}${wide ? ' wide' : ''}`}
                onClick={() => onKey(key)}
                // keep focus off the button so physical Enter/Space doesn't re-click it
                onMouseDown={(e) => e.preventDefault()}
              >
                {key === 'BACKSPACE' ? '⌫' : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
