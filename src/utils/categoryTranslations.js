const CATEGORY_UK_MAP = {
  'General Knowledge': 'Загальні знання',
  'Entertainment: Books': 'Розваги: Книги',
  'Entertainment: Film': 'Розваги: Кіно',
  'Entertainment: Music': 'Розваги: Музика',
  'Entertainment: Musicals & Theatres': 'Розваги: Мюзикли та театр',
  'Entertainment: Television': 'Розваги: Телебачення',
  'Entertainment: Video Games': 'Розваги: Відеоігри',
  'Entertainment: Board Games': 'Розваги: Настільні ігри',
  'Science & Nature': 'Наука та природа',
  'Science: Computers': 'Наука: Комп’ютери',
  'Science: Mathematics': 'Наука: Математика',
  'Mythology': 'Міфологія',
  'Sports': 'Спорт',
  'Geography': 'Географія',
  'History': 'Історія',
  'Politics': 'Політика',
  'Art': 'Мистецтво',
  'Celebrities': 'Знаменитості',
  'Animals': 'Тварини',
  'Vehicles': 'Транспорт',
  'Entertainment: Comics': 'Розваги: Комікси',
  'Science: Gadgets': 'Наука: Гаджети',
  'Entertainment: Japanese Anime & Manga': 'Розваги: Аніме та манга',
  'Entertainment: Cartoon & Animations': 'Розваги: Мультфільми та анімація',
};

export function translateCategoryName(name) {
  return CATEGORY_UK_MAP[name] || name;
}
