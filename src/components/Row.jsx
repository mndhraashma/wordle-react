import Tile from './Tile.jsx';
import { WORD_LENGTH } from '../utils/evaluate.js';

// `statuses` is only provided for submitted rows.
export default function Row({ letters = '', statuses = [], shake = false }) {
  return (
    <div className={`row${shake ? ' shake' : ''}`}>
      {Array.from({ length: WORD_LENGTH }, (_, i) => (
        <Tile
          key={i}
          index={i}
          letter={letters[i] || ''}
          status={statuses[i] || ''}
          filled={Boolean(letters[i])}
        />
      ))}
    </div>
  );
}
