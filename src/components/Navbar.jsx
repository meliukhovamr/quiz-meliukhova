export default function Navbar({ activePage, onNavigate, quizInProgress, recordsCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate('setup')}
        >
          <span className="brand-badge">?</span>
          <span className="brand-text">Вікторина</span>
        </button>

        <nav className="nav-links" aria-label="Основна навігація">
          <button
            type="button"
            className={`nav-btn ${activePage === 'setup' ? 'active' : ''}`}
            onClick={() => onNavigate('setup')}
          >
            Налаштування
          </button>

          {quizInProgress && (
            <button
              type="button"
              className={`nav-btn ${activePage === 'quiz' ? 'active' : ''}`}
              onClick={() => onNavigate('quiz')}
            >
              Поточна гра
            </button>
          )}

          <button
            type="button"
            className={`nav-btn ${activePage === 'leaderboard' ? 'active' : ''}`}
            onClick={() => onNavigate('leaderboard')}
          >
            Рекорди
            {recordsCount > 0 && <span className="nav-count">{recordsCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
}
