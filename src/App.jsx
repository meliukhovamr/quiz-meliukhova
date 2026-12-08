import { useState, useEffect, useCallback } from 'react';
import {
  fetchCategories,
  fetchQuestions,
  SPECIAL_QUIZ_CATEGORIES,
} from './services/triviaApi.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import Navbar from './components/Navbar.jsx';
import SetupPage from './pages/SetupPage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import LeaderboardPage from './pages/LeaderboardPage.jsx';

const DEFAULT_SETTINGS = {
  category: 'any',
  difficulty: 'any',
  amount: 10,
};

export default function App() {
  const [activePage, setActivePage] = useState('setup');

  const [categories, setCategories] = useState([]);
  const [categoriesStatus, setCategoriesStatus] = useState('loading');
  const [categoriesError, setCategoriesError] = useState('');

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [questions, setQuestions] = useState([]);
  const [quizStatus, setQuizStatus] = useState('idle');
  const [quizError, setQuizError] = useState('');

  const [results, setResults] = useState([]);
  const [isScoreSaved, setIsScoreSaved] = useState(false);

  const [leaderboard, setLeaderboard] = useLocalStorage('quiz_leaderboard_v1', []);

  const loadCategories = useCallback(async () => {
    setCategoriesStatus('loading');
    setCategoriesError('');
    try {
      const list = await fetchCategories();
      setCategories(list);
      setCategoriesStatus('success');
    } catch (error) {
      setCategoriesError(error.message || 'Помилка завантаження категорій.');
      setCategoriesStatus('error');
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const startQuiz = useCallback(async (nextSettings) => {
    setSettings(nextSettings);
    setActivePage('quiz');
    setQuizStatus('loading');
    setQuizError('');
    setQuestions([]);
    setResults([]);
    setIsScoreSaved(false);

    try {
      const response = await fetchQuestions(nextSettings);
      if (response.status === 'empty') {
        setQuizStatus('empty');
        return;
      }
      setQuestions(response.questions);
      setQuizStatus('ready');
    } catch (error) {
      setQuizError(error.message || 'Не вдалося завантажити питання.');
      setQuizStatus('error');
    }
  }, []);

  const handleFinishQuiz = (answers) => {
    setResults(answers);
    setQuizStatus('finished');
    setActivePage('results');
  };

  const handleSaveScore = (entry) => {
    const newRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...entry,
      createdAt: new Date().toISOString(),
    };

    setLeaderboard((prev) => [newRecord, ...prev]);
    setIsScoreSaved(true);
  };

  const handleDeleteRecord = (id) => {
    setLeaderboard((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearRecords = () => {
    setLeaderboard([]);
  };

  const getSelectedCategoryName = () => {
    if (settings.category === 'any') {
      return 'Будь-яка категорія';
    }
    const special = SPECIAL_QUIZ_CATEGORIES.find(
      (item) => item.id === settings.category
    );
    if (special) {
      return special.name;
    }
    const found = categories.find((c) => String(c.id) === String(settings.category));
    return found ? found.name : 'Обрана категорія';
  };

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        quizInProgress={quizStatus === 'ready'}
        recordsCount={leaderboard.length}
      />

      <main className="main-container">
        {activePage === 'setup' && (
          <SetupPage
            categories={categories}
            categoriesStatus={categoriesStatus}
            categoriesError={categoriesError}
            onRetryCategories={loadCategories}
            initialSettings={settings}
            onStartQuiz={startQuiz}
          />
        )}

        {activePage === 'quiz' && (
          <QuizPage
            questions={questions}
            quizStatus={quizStatus}
            quizError={quizError}
            onRetryQuiz={() => startQuiz(settings)}
            onBackToSetup={() => setActivePage('setup')}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {activePage === 'results' && (
          <ResultsPage
            answers={results}
            settings={settings}
            categoryName={getSelectedCategoryName()}
            isSaved={isScoreSaved}
            onSaveScore={handleSaveScore}
            onPlayAgain={() => setActivePage('setup')}
            onOpenLeaderboard={() => setActivePage('leaderboard')}
          />
        )}

        {activePage === 'leaderboard' && (
          <LeaderboardPage
            records={leaderboard}
            onDeleteRecord={handleDeleteRecord}
            onClearRecords={handleClearRecords}
            onStartNewQuiz={() => setActivePage('setup')}
          />
        )}
      </main>
    </div>
  );
}
