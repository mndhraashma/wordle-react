export default function Modal({ title, children, onPlayAgain }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal">
        <h2>{title}</h2>
        {children}
        <button type="button" className="primary" onClick={onPlayAgain}>
          Play again
        </button>
      </div>
    </div>
  );
}
