const DIFFICULTY_LABELS = {
  easy: 'Легка',
  medium: 'Середня',
  hard: 'Складна',
};

export default function QuestionCard({
  question,
  selectedAnswer,
  isTimedOut,
  onSelectAnswer,
  onNext,
  isLastQuestion,
}) {
  const isAnswered = selectedAnswer !== null || isTimedOut;

  const getOptionClass = (option) => {
    if (!isAnswered) {
      return 'option-btn';
    }
    if (option === question.correctAnswer) {
      return 'option-btn option-correct';
    }
    if (option === selectedAnswer && option !== question.correctAnswer) {
      return 'option-btn option-incorrect';
    }
    return 'option-btn option-muted';
  };

  return (
    <div className="card question-card">
      <div className="question-meta">
        <span className="badge badge-category">{question.category}</span>
        <span className={`badge badge-difficulty-${question.difficulty}`}>
          {DIFFICULTY_LABELS[question.difficulty] || question.difficulty}
        </span>
      </div>

      <h2 className="question-text">{question.question}</h2>

      <div className="options-list">
        {question.options.map((option, index) => (
          <button
            key={`${question.id}-opt-${index}`}
            type="button"
            className={getOptionClass(option)}
            onClick={() => onSelectAnswer(option)}
            disabled={isAnswered}
          >
            <span className="option-letter">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>

      {isTimedOut && (
        <p className="feedback-banner feedback-timeout" role="status">
          Час вичерпано! Правильна відповідь: <strong>{question.correctAnswer}</strong>
        </p>
      )}

      {isAnswered && (
        <div className="question-actions">
          <button type="button" className="btn btn-primary" onClick={onNext}>
            {isLastQuestion ? 'Завершити вікторину' : 'Наступне питання →'}
          </button>
        </div>
      )}
    </div>
  );
}
