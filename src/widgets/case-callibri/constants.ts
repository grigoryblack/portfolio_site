/** длительность полного цикла сцены, сек — синхронизируется в css var --loop */
export const LOOP_SECONDS = 16;

export type JournalRow = {
  source: string;
  campaign: string;
  query: string;
  type: 'call' | 'email' | 'form';
  tag: string;
  tagClass: 'lead' | 'soprovod' | 'upsell' | 'spam';
};

/** демо-данные журнала — повторяют реальные обращения МультиТрекинга */
export const JOURNAL_ROWS: JournalRow[] = [
  {
    source: 'yandex.ru',
    campaign: 'poisk_msk',
    query: 'купить диван недорого',
    type: 'call',
    tag: 'Лид',
    tagClass: 'lead',
  },
  {
    source: 'google.com',
    campaign: 'brand_spb',
    query: 'callibri мебель',
    type: 'form',
    tag: 'Лид',
    tagClass: 'lead',
  },
  {
    source: 'vk.com',
    campaign: 'retargeting',
    query: '—',
    type: 'call',
    tag: 'Сопровождение',
    tagClass: 'soprovod',
  },
  {
    source: 'ya.ru',
    campaign: 'rsya_wide',
    query: 'доставка цветов',
    type: 'email',
    tag: 'Допродажа',
    tagClass: 'upsell',
  },
  { source: 'direct', campaign: '—', query: '—', type: 'call', tag: 'СПАМ', tagClass: 'spam' },
  {
    source: 'yandex.ru',
    campaign: 'poisk_msk',
    query: 'шкаф на заказ',
    type: 'call',
    tag: 'Лид',
    tagClass: 'lead',
  },
  {
    source: 'google.com',
    campaign: 'performance',
    query: 'ремонт кухни цена',
    type: 'form',
    tag: 'Лид',
    tagClass: 'lead',
  },
];

export const SITE_URL = 'https://callibri.ru';
