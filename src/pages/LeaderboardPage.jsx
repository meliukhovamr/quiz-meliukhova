import { useState, useMemo } from 'react';
import LeaderboardTable from '../components/LeaderboardTable.jsx';
import StatusState from '../components/StatusState.jsx';

export default function LeaderboardPage({
  records,
  onDeleteRecord,
  onClearRecords,
  onStartNewQuiz,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('score_desc');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = records.filter((record) => {
      const matchesName = record.playerName.toLowerCase().includes(query);
      const matchesDifficulty =
        difficultyFilter === 'all' || record.difficulty === difficultyFilter;
      return matchesName && matchesDifficulty;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'score_desc') {
        return b.score - a.score || b.percentage - a.percentage;
      }
      if (sortBy === 'score_asc') {
        return a.score - b.score || a.percentage - b.percentage;
      }
      if (sortBy === 'percentage_desc') {
        return b.percentage - a.percentage || b.score - a.score;
      }
      if (sortBy === 'date_desc') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });
  }, [records, searchQuery, difficultyFilter, sortBy]);

  return (
    <section className="page-section">
      <div className="page-header-row">
        <div>
          <h1>Таблиця рекордів</h1>
          <p className="page-subtitle">
            Усі збережені результати зберігаються локально у вашому браузері.
          </p>
        </div>

        {records.length > 0 && (
          <div>
            {!confirmClear ? (
              <button
                type="button"
                className="btn btn-danger-outline"
                onClick={() => setConfirmClear(true)}
              >
                Очистити все
              </button>
            ) : (
              <div className="confirm-group">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => {
                    onClearRecords();
                    setConfirmClear(false);
                  }}
                >
                  Підтвердити
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setConfirmClear(false)}
                >
                  Скасувати
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {records.length === 0 ? (
        <StatusState
          type="empty"
          title="Рекордів поки немає"
          message="Пройдіть вікторину та збережіть свій результат, щоб з'явитися в таблиці."
          actionLabel="Почати вікторину"
          onAction={onStartNewQuiz}
        />
      ) : (
        <div className="card leaderboard-card">
          <div className="controls-bar">
            <input
              type="search"
              className="form-control"
              placeholder="Пошук за ім'ям гравця..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Пошук за ім'ям гравця"
            />

            <select
              className="form-control"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              aria-label="Фільтр за складністю"
            >
              <option value="all">Усі складності</option>
              <option value="any">Будь-яка</option>
              <option value="easy">Легка</option>
              <option value="medium">Середня</option>
              <option value="hard">Складна</option>
            </select>

            <select
              className="form-control"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Сортування рекордів"
            >
              <option value="score_desc">За балами (спочатку більше)</option>
              <option value="score_asc">За балами (спочатку менше)</option>
              <option value="percentage_desc">За точністю (%)</option>
              <option value="date_desc">За датою (спочатку новіші)</option>
            </select>
          </div>

          {filteredAndSorted.length === 0 ? (
            <StatusState
              type="empty"
              title="Нічого не знайдено"
              message="Спробуйте змінити пошуковий запит або фільтр складності."
              actionLabel="Скинути фільтри"
              onAction={() => {
                setSearchQuery('');
                setDifficultyFilter('all');
              }}
            />
          ) : (
            <LeaderboardTable
              records={filteredAndSorted}
              onDeleteRecord={onDeleteRecord}
            />
          )}
        </div>
      )}
    </section>
  );
}
