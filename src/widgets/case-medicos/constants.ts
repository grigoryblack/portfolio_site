export const LOOP_SECONDS = 18;

export type FormField = {
  label: string;
  value: string;
  kind: 'input' | 'select' | 'date' | 'textarea';
  wide?: boolean;
};

/** демо-поля карты пациента — заполняются по очереди */
export const FORM_FIELDS: FormField[] = [
  { label: 'Фамилия', value: 'Соколова', kind: 'input' },
  { label: 'Имя', value: 'Агата', kind: 'input' },
  { label: 'Пол', value: 'Женский', kind: 'select' },
  { label: 'Дата рождения', value: '02.05.2026', kind: 'date' },
  { label: 'Вес при рождении', value: '3 240 г', kind: 'input' },
  { label: 'Рост при рождении', value: '51 см', kind: 'input' },
  { label: 'Мать', value: 'Соколова Марина Андреевна', kind: 'input' },
  { label: 'Полис ОМС', value: '6609 •• •••• ••••', kind: 'input' },
  { label: 'Врач', value: 'Неонатолог — Ершова О. В.', kind: 'select' },
  { label: 'Первичный осмотр', value: 'Апгар 8/9 · рефлексы в норме, кожа…', kind: 'textarea', wide: true },
];
