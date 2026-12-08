import { decodeHtml } from '../utils/decodeHtml.js';
import { shuffleArray } from '../utils/shuffleArray.js';
import { translateCategoryName } from '../utils/categoryTranslations.js';
import { SMESHARIKI_QUESTIONS, FOXES_QUESTIONS } from '../data/ukrainianQuizzes.js';

const BASE_URL = 'https://opentdb.com';
const TRANSLATE_URL = 'https://translate.googleapis.com/translate_a/single';

const EXCLUDED_TOPIC_REGEX =
  /\b(russia|russian|russians|moscow|soviet|ussr|putin|kremlin|stalin|lenin|tsar|czar|siberia|st\.?\s*petersburg|saint\s+petersburg|bolshevik|romanov)\b/i;

export const SPECIAL_QUIZ_CATEGORIES = [
  { id: 'smeshariki', name: 'Смішарики' },
  { id: 'foxes', name: 'Лисички' },
];

function isExcludedTopic(item) {
  const combined = [
    item.question,
    item.category,
    item.correct_answer,
    ...(Array.isArray(item.incorrect_answers) ? item.incorrect_answers : []),
  ].join(' ');

  return EXCLUDED_TOPIC_REGEX.test(combined);
}

async function translateTextToUkrainian(text) {
  if (!text) {
    return '';
  }
  if (text === 'True') {
    return 'Правда';
  }
  if (text === 'False') {
    return 'Неправда';
  }

  try {
    const params = new URLSearchParams({
      client: 'gtx',
      sl: 'en',
      tl: 'uk',
      dt: 't',
      q: text,
    });

    const response = await fetch(`${TRANSLATE_URL}?${params.toString()}`);
    if (!response.ok) {
      return text;
    }

    const data = await response.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) {
      return text;
    }

    const translated = data[0]
      .map((segment) => (Array.isArray(segment) ? segment[0] : ''))
      .join('')
      .trim();

    return translated || text;
  } catch {
    return text;
  }
}

function buildSpecialQuiz(sourceQuestions, amount, difficulty) {
  let pool = [...sourceQuestions];

  if (difficulty && difficulty !== 'any') {
    const matching = pool.filter((q) => q.difficulty === difficulty);
    const rest = pool.filter((q) => q.difficulty !== difficulty);
    pool = [...shuffleArray(matching), ...shuffleArray(rest)];
  } else {
    pool = shuffleArray(pool);
  }

  const selected = pool.slice(0, Math.min(amount, pool.length));

  const questions = selected.map((item) => ({
    id: `${item.id}-${Date.now()}`,
    category: item.category,
    difficulty: item.difficulty,
    type: 'multiple',
    question: item.question,
    correctAnswer: item.correctAnswer,
    options: shuffleArray([item.correctAnswer, ...item.incorrectAnswers]),
  }));

  return { status: 'success', questions };
}

/**
 * Завантажує список категорій вікторини з Open Trivia DB.
 * @returns {Promise<Array<{id: number | string, name: string}>>}
 */
export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/api_category.php`);

  if (!response.ok) {
    throw new Error(`Не вдалося завантажити категорії (HTTP ${response.status}).`);
  }

  const data = await response.json();
  const categories = Array.isArray(data.trivia_categories) ? data.trivia_categories : [];

  return categories.map((cat) => ({
    id: cat.id,
    name: translateCategoryName(decodeHtml(cat.name)),
  }));
}

/**
 * Завантажує питання вікторини.
 * @param {{ amount: number, category: string, difficulty: string }} params
 * @returns {Promise<{ status: 'success' | 'empty', questions: Array }>}
 */
export async function fetchQuestions({ amount, category, difficulty }) {
  if (category === 'smeshariki') {
    return buildSpecialQuiz(SMESHARIKI_QUESTIONS, amount, difficulty);
  }

  if (category === 'foxes') {
    return buildSpecialQuiz(FOXES_QUESTIONS, amount, difficulty);
  }

  const requestAmount = Math.min(amount + 6, 50);
  const searchParams = new URLSearchParams({
    amount: String(requestAmount),
  });

  if (category && category !== 'any') {
    searchParams.set('category', String(category));
  }

  if (difficulty && difficulty !== 'any') {
    searchParams.set('difficulty', difficulty);
  }

  let response = await fetch(`${BASE_URL}/api.php?${searchParams.toString()}`);

  if (response.status === 429) {
    throw new Error('Забагато запитів до сервера. Зачекайте 5 секунд і спробуйте ще раз.');
  }

  if (!response.ok) {
    throw new Error(`Помилка завантаження питань (HTTP ${response.status}).`);
  }

  let data = await response.json();

  if (data.response_code === 1 && requestAmount > amount) {
    searchParams.set('amount', String(amount));
    response = await fetch(`${BASE_URL}/api.php?${searchParams.toString()}`);
    if (response.ok) {
      data = await response.json();
    }
  }

  if (data.response_code === 1) {
    return { status: 'empty', questions: [] };
  }

  if (data.response_code === 5) {
    throw new Error('Перевищено ліміт запитів (1 запит на 5 секунд). Зачекайте трохи та повторіть.');
  }

  if (data.response_code !== 0) {
    throw new Error('Некоректні параметри запиту.');
  }

  const rawResults = Array.isArray(data.results) ? data.results : [];
  const filteredResults = rawResults
    .map((item) => ({
      ...item,
      category: decodeHtml(item.category),
      question: decodeHtml(item.question),
      correct_answer: decodeHtml(item.correct_answer),
      incorrect_answers: item.incorrect_answers.map(decodeHtml),
    }))
    .filter((item) => !isExcludedTopic(item))
    .slice(0, amount);

  if (filteredResults.length === 0) {
    return { status: 'empty', questions: [] };
  }

  const questions = await Promise.all(
    filteredResults.map(async (item, index) => {
      const [translatedQuestion, translatedCorrect, ...translatedIncorrect] =
        await Promise.all([
          translateTextToUkrainian(item.question),
          translateTextToUkrainian(item.correct_answer),
          ...item.incorrect_answers.map((ans) => translateTextToUkrainian(ans)),
        ]);

      const options = shuffleArray([translatedCorrect, ...translatedIncorrect]);

      return {
        id: `${index}-${Date.now()}`,
        category: translateCategoryName(item.category),
        difficulty: item.difficulty,
        type: item.type,
        question: translatedQuestion,
        correctAnswer: translatedCorrect,
        options,
      };
    })
  );

  return { status: 'success', questions };
}
