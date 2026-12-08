const DIFFICULTY_LABELS = {
  any: 'Будь-яка',
  easy: 'Легка',
  medium: 'Середня',
  hard: 'Складна',
};

export default function LeaderboardTable({ records, onDeleteRecord }) {
  return (
    <div className="table-wrapper">
      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Гравець</th>
            <th>Бали</th>
            <th>Точність</th>
            <th>Категорія</th>
            <th>Складність</th>
            <th>Дата</th>
            <th aria-label="Дії" />
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={record.id}>
              <td className="rank-cell">{index + 1}</td>
              <td className="player-cell">{record.playerName}</td>
              <td className="score-cell">
                {record.score} / {record.total}
              </td>
              <td>{record.percentage}%</td>
              <td>{record.categoryName}</td>
              <td>
                <span className={`badge badge-difficulty-${record.difficulty}`}>
                  {DIFFICULTY_LABELS[record.difficulty] || record.difficulty}
                </span>
              </td>
              <td className="date-cell">
                {new Date(record.createdAt).toLocaleDateString('uk-UA', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </td>
              <td>
                <button
                  type="button"
                  className="btn-icon-delete"
                  onClick={() => onDeleteRecord(record.id)}
                  title="Видалити запис"
                  aria-label={`Видалити запис ${record.playerName}`}
                >
                  ×
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
