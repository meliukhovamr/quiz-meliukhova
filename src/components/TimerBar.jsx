export default function TimerBar({ secondsLeft, totalSeconds }) {
  const percent = Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100));

  let urgencyClass = 'timer-normal';
  if (secondsLeft <= 5) {
    urgencyClass = 'timer-danger';
  } else if (secondsLeft <= 12) {
    urgencyClass = 'timer-warning';
  }

  return (
    <div className="timer-wrapper">
      <div className="timer-header">
        <span className="timer-label">Залишилось часу</span>
        <span className={`timer-value ${urgencyClass}`}>{secondsLeft} с</span>
      </div>
      <div className="timer-track" role="progressbar" aria-valuenow={secondsLeft} aria-valuemin={0} aria-valuemax={totalSeconds}>
        <div
          className={`timer-fill ${urgencyClass}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
