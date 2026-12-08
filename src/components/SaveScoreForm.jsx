import { useState } from 'react';
import { validatePlayerName } from '../utils/validators.js';

export default function SaveScoreForm({ onSave, isSaved }) {
  const [playerName, setPlayerName] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  const handleChange = (event) => {
    const value = event.target.value;
    setPlayerName(value);
    if (touched) {
      setError(validatePlayerName(value));
    }
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validatePlayerName(playerName));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(true);
    const validationError = validatePlayerName(playerName);
    setError(validationError);

    if (validationError) {
      return;
    }

    onSave(playerName.trim());
  };

  if (isSaved) {
    return (
      <div className="saved-banner" role="status">
        Результат збережено до таблиці рекордів!
      </div>
    );
  }

  return (
    <form className="save-score-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="player-name-input" className="form-label">
        Зберегти результат у таблиці рекордів
      </label>
      <div className="save-score-row">
        <input
          id="player-name-input"
          type="text"
          className={`form-control ${error ? 'input-invalid' : ''}`}
          placeholder="Введіть ваше ім'я (2–30 символів)"
          value={playerName}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={30}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'player-name-error' : undefined}
        />
        <button type="submit" className="btn btn-primary">
          Зберегти
        </button>
      </div>
      {error && (
        <p id="player-name-error" className="field-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
