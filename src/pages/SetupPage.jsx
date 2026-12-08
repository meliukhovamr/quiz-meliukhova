import QuizSetupForm from '../components/QuizSetupForm.jsx';

export default function SetupPage({
  categories,
  categoriesStatus,
  categoriesError,
  onRetryCategories,
  initialSettings,
  onStartQuiz,
}) {
  return (
    <section className="page-section">
      <div className="page-header">
        <h1>Налаштування вікторини</h1>
        <p className="page-subtitle">
          Оберіть тематичну вікторину або налаштуйте власну гру. На кожне питання дається 30 секунд.
        </p>
      </div>

      <div className="themed-quizzes-grid">
        <div className="card themed-card">
          <span className="badge badge-category">Окрема вікторина</span>
          <h2>Смішарики</h2>
          <p>
            10 питань про Кроша, Їжачка, Нюшу, Бараша, Лосяша та інших героїв Ромашкової долини.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              onStartQuiz({
                category: 'smeshariki',
                difficulty: 'any',
                amount: 10,
              })
            }
          >
            Грати: Смішарики
          </button>
        </div>

        <div className="card themed-card">
          <span className="badge badge-category">Окрема вікторина</span>
          <h2>Лисички</h2>
          <p>
            10 питань про види лисиць (фенек, песець, руда), їхні звички, біологію та казки.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              onStartQuiz({
                category: 'foxes',
                difficulty: 'any',
                amount: 10,
              })
            }
          >
            Грати: Лисички
          </button>
        </div>
      </div>

      <QuizSetupForm
        categories={categories}
        categoriesStatus={categoriesStatus}
        categoriesError={categoriesError}
        onRetryCategories={onRetryCategories}
        initialSettings={initialSettings}
        onStartQuiz={onStartQuiz}
      />
    </section>
  );
}
