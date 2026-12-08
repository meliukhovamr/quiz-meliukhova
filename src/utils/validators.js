export const MIN_QUESTIONS = 5;
export const MAX_QUESTIONS = 20;

/**
 * Валідує кількість питань для вікторини (від 5 до 20).
 * @param {string|number} value
 * @returns {string} Повідомлення про помилку або порожній рядок
 */
export function validateQuestionCount(value) {
  const raw = String(value).trim();
  if (!raw) {
    return 'Вкажіть кількість питань.';
  }

  const num = Number(raw);
  if (!Number.isInteger(num)) {
    return 'Кількість питань має бути цілим числом.';
  }

  if (num < MIN_QUESTIONS || num > MAX_QUESTIONS) {
    return `Кількість питань має бути від ${MIN_QUESTIONS} до ${MAX_QUESTIONS}.`;
  }

  return '';
}

/**
 * Валідує ім'я гравця для таблиці рекордів.
 * @param {string} value
 * @returns {string} Повідомлення про помилку або порожній рядок
 */
export function validatePlayerName(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Введіть ім'я гравця.";
  }

  if (trimmed.length < 2) {
    return "Ім'я має містити щонайменше 2 символи.";
  }

  if (trimmed.length > 30) {
    return "Ім'я не може перевищувати 30 символів.";
  }

  return '';
}
