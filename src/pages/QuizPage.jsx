import { useState, useEffect, useCallback } from 'react';
import { useTimer } from '../hooks/useTimer.js';
import StatusState from '../components/StatusState.jsx';
import TimerBar from '../components/TimerBar.jsx';
import QuestionCard from '../components/QuestionCard.jsx';

const SECONDS_PER_QUESTION = 30;

export default function QuizPage({
  questions,
  quizStatus,
  quizError,
  onRetryQuiz,
  onBackToSetup,
  onFinishQuiz,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [answers, setAnswers] = useState([]);

  const currentQuestion = questions[currentIndex] || null;

  const handleExpire = useCallback(() => {
    if (!currentQuestion) {
      return;
    }
    setIsTimedOut(true);
    setAnswers((prev) => {
      const alreadyRecorded = prev.some((a) => a.questionId === currentQuestion.id);
      if (alreadyRecorded) {
        return prev;
      }
      return [
        ...prev,
        {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          correctAnswer: currentQuestion.correctAnswer,
          selectedAnswer: null,
          isCorrect: false,
        },
      ];
    });
  }, [currentQuestion]);

  const { secondsLeft, pause, reset } = useTimer(SECONDS_PER_QUESTION, handleExpire);

  useEffect(() => {
    if (quizStatus === 'ready' && questions.length > 0) {
      setCurrentIndex(0);
      setSelectedAnswer(null);
      setIsTimedOut(false);
      setAnswers([]);
      reset(true);
    }
  }, [quizStatus, questions, reset]);

  const handleSelectAnswer = (option) => {
    if (!currentQuestion || selectedAnswer !== null || isTimedOut) {
      return;
    }

    pause();
    setSelectedAnswer(option);

    const isCorrect = option === currentQuestion.correctAnswer;
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        correctAnswer: currentQuestion.correctAnswer,
        selectedAnswer: option,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      onFinishQuiz(answers);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setIsTimedOut(false);
    reset(true);
  };

  if (quizStatus === 'loading') {
    return (
      <section className="page-section">
        <StatusState
          type="loading"
          title="Завантаження питань..."
          message="Готуємо завдання для вашої вікторини."
        />
      </section>
    );
  }

  if (quizStatus === 'error') {
    return (
      <section className="page-section">
        <StatusState
          type="error"
          title="Не вдалося завантажити вікторину"
          message={quizError}
          actionLabel="Спробувати знову"
          onAction={onRetryQuiz}
        />
        <div className="center-actions">
          <button type="button" className="btn btn-secondary" onClick={onBackToSetup}>
            Повернутися до налаштувань
          </button>
        </div>
      </section>
    );
  }

  if (quizStatus === 'empty' || !currentQuestion) {
    return (
      <section className="page-section">
        <StatusState
          type="empty"
          title="Питань не знайдено"
          message="Для обраної комбінації категорії, складності та кількості питань у базі недостатньо завдань. Спробуйте зменшити кількість питань або змінити фільтри."
          actionLabel="Змінити налаштування"
          onAction={onBackToSetup}
        />
      </section>
    );
  }

  const currentScore = answers.filter((a) => a.isCorrect).length;

  return (
    <section className="page-section">
      <div className="quiz-topbar">
        <span className="quiz-progress">
          Питання <strong>{currentIndex + 1}</strong> з <strong>{questions.length}</strong>
        </span>
        <span className="quiz-score">
          Бали: <strong>{currentScore}</strong>
        </span>
      </div>

      <TimerBar secondsLeft={secondsLeft} totalSeconds={SECONDS_PER_QUESTION} />

      <QuestionCard
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        isTimedOut={isTimedOut}
        onSelectAnswer={handleSelectAnswer}
        onNext={handleNext}
        isLastQuestion={currentIndex + 1 === questions.length}
      />
    </section>
  );
}
