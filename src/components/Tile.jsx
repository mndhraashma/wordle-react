export default function Tile({ letter = '', status = '', index = 0, filled = false }) {
  const classes = ['tile'];
  if (status) classes.push(status, 'reveal');
  else if (filled) classes.push('filled');

  return (
    <div className={classes.join(' ')} style={{ animationDelay: `${index * 250}ms` }}>
      {letter}
    </div>
  );
}
