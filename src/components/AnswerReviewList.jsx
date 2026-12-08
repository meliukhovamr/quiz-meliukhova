export default function AnswerReviewList({ answers }) {
  return (
    <div className="review-list">
      {answers.map((item, index) => {
        const isCorrect = item.isCorrect;
        const userAnswerText = item.selectedAnswer ?? 'Час вичерпано (без відповіді)';

        return (
          <article
            key={item.questionId}
            className={`card review-item ${isCorrect ? 'review-correct' : 'review-incorrect'}`}
          >
            <div className="review-header">
              <span className="review-number">Питання {index + 1}</span>
              <span className={`review-status ${isCorrect ? 'status-ok' : 'status-bad'}`}>
                {isCorrect ? 'Правильно' : 'Помилка'}
              </span>
            </div>

            <h3 className="review-question">{item.question}</h3>

            <div className="review-answers">
              <p className="review-row">
                <span className="review-label">Ваша відповідь:</span>{' '}
                <span className={isCorrect ? 'text-correct' : 'text-incorrect'}>
                  {userAnswerText}
                </span>
              </p>

              {!isCorrect && (
                <p className="review-row">
                  <span className="review-label">Правильна відповідь:</span>{' '}
                  <span className="text-correct">{item.correctAnswer}</span>
                </p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
