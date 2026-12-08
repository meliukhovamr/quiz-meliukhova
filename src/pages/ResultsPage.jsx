import SaveScoreForm from '../components/SaveScoreForm.jsx';
import AnswerReviewList from '../components/AnswerReviewList.jsx';

export default function ResultsPage({
  answers,
  settings,
  categoryName,
  isSaved,
  onSaveScore,
  onPlayAgain,
  onOpenLeaderboard,
}) {
  const total = answers.length;
  const score = answers.filter((a) => a.isCorrect).length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <section className="page-section">
      <div className="card results-summary">
        <h1>Результати вікторини</h1>
        <p className="results-meta">
          Категорія: <strong>{categoryName}</strong>
        </p>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-value">
              {score} / {total}
            </span>
            <span className="stat-label">Правильних відповідей</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{percentage}%</span>
            <span className="stat-label">Точність</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{total - score}</span>
            <span className="stat-label">Помилок</span>
          </div>
        </div>

        <SaveScoreForm
          isSaved={isSaved}
          onSave={(playerName) =>
            onSaveScore({
              playerName,
              score,
              total,
              percentage,
              categoryName,
              difficulty: settings.difficulty,
            })
          }
        />

        <div className="results-actions">
          <button type="button" className="btn btn-primary" onClick={onPlayAgain}>
            Зіграти ще раз
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onOpenLeaderboard}
          >
            Таблиця рекордів
          </button>
        </div>
      </div>

      <div className="review-section">
        <h2>Розбір відповідей</h2>
        <AnswerReviewList answers={answers} />
      </div>
    </section>
  );
}
