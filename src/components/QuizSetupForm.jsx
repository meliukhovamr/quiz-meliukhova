import { useState } from 'react';
import {
  MIN_QUESTIONS,
  MAX_QUESTIONS,
  validateQuestionCount,
} from '../utils/validators.js';
import { SPECIAL_QUIZ_CATEGORIES } from '../services/triviaApi.js';

export default function QuizSetupForm({
  categories,
  categoriesStatus,
  categoriesError,
  onRetryCategories,
  initialSettings,
  onStartQuiz,
}) {
  const [category, setCategory] = useState(initialSettings.category || 'any');
  const [difficulty, setDifficulty] = useState(initialSettings.difficulty || 'any');
  const [amount, setAmount] = useState(String(initialSettings.amount || 10));
  const [amountError, setAmountError] = useState('');
  const [touched, setTouched] = useState(false);

  const handleAmountChange = (event) => {
    const nextValue = event.target.value;
    setAmount(nextValue);
    if (touched) {
      setAmountError(validateQuestionCount(nextValue));
    }
  };

  const handleAmountBlur = () => {
    setTouched(true);
    setAmountError(validateQuestionCount(amount));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(true);
    const error = validateQuestionCount(amount);
    setAmountError(error);

    if (error) {
      return;
    }

    onStartQuiz({
      category,
      difficulty,
      amount: Number(amount),
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="category-select" className="form-label">
          Категорія
        </label>
        <select
          id="category-select"
          className="form-control"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={categoriesStatus === 'loading'}
        >
          <option value="any">Будь-яка категорія</option>

          <optgroup label="Тематичні вікторини">
            {SPECIAL_QUIZ_CATEGORIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </optgroup>

          {categories.length > 0 && (
            <optgroup label="Усі категорії">
              {categories.map((cat) => (
                <option key={cat.id} value={String(cat.id)}>
                  {cat.name}
                </option>
              ))}
            </optgroup>
          )}
        </select>

        {categoriesStatus === 'loading' && (
          <p className="field-hint">Завантаження списку категорій...</p>
        )}
        {categoriesStatus === 'error' && (
          <div className="inline-error-row">
            <span className="field-error">{categoriesError}</span>
            <button
              type="button"
              className="btn-link"
              onClick={onRetryCategories}
            >
              Повторити
            </button>
          </div>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="difficulty-select" className="form-label">
          Складність
        </label>
        <select
          id="difficulty-select"
          className="form-control"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="any">Будь-яка складність</option>
          <option value="easy">Легка</option>
          <option value="medium">Середня</option>
          <option value="hard">Складна</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="amount-input" className="form-label">
          Кількість питань (від {MIN_QUESTIONS} до {MAX_QUESTIONS})
        </label>
        <input
          id="amount-input"
          type="number"
          min={MIN_QUESTIONS}
          max={MAX_QUESTIONS}
          step={1}
          className={`form-control ${amountError ? 'input-invalid' : ''}`}
          value={amount}
          onChange={handleAmountChange}
          onBlur={handleAmountBlur}
          aria-invalid={Boolean(amountError)}
          aria-describedby={amountError ? 'amount-error' : undefined}
        />
        {amountError && (
          <p id="amount-error" className="field-error" role="alert">
            {amountError}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn-primary btn-full">
        Почати вікторину
      </button>
    </form>
  );
}
