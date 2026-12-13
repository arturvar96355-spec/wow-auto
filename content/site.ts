import { typograph as t } from '@/lib/typograph';

/** Заглушка: строка в квадратных скобках — отображается компонентом <Placeholder>. */
export const ph = (s: string) => `[${s}]`;

export const site = {
  name: 'Nova auto',
  legalName: 'ООО «Нова Авто» (вымышленное)',
  tagline: t('Тонировка и защитные плёнки в Москве'),
  lead: t('Покажем разницу плёнок до того, как Вы заплатите. Тонировка — от 15 минут, бесплатная мойка после работ'),
  address: 'Москва, ул. Образцовая, 12',
  phone: '+7 (495) 000-00-00',
  phoneHref: 'tel:+74950000000',
  messenger: { kind: 'whatsapp' as const, number: null as string | null, placeholder: ph('номер WhatsApp') },
  hours: { open: 9, close: 21, label: 'Ежедневно 9:00–21:00', note: ph('режим — уточнить') },
  payment: ph('способы оплаты — уточнить'),
  rating: { value: 4.9, marks: 128, reviews: 86 },
  mapsUrl: 'https://yandex.ru/maps/?text=' + encodeURIComponent('Москва, ул. Образцовая, 12'),
  navigatorUrl: 'https://yandex.ru/maps/?text=' + encodeURIComponent('Москва, ул. Образцовая, 12'),
  conceptNote: 'Демонстрационный сайт студии Kovagor. Компания, адрес, телефон и отзывы вымышленные. Совпадения случайны',
} as const;

export const nav = [
  { href: '/tonirovka/', label: 'Тонировка' },
  { href: '/zashchitnaya-plenka/', label: 'Плёнка' },
  { href: '/atermalnaya-plenka/', label: 'Атермалка' },
  { href: '/polirovka-i-keramika/', label: 'Полировка' },
  { href: '/ceny/', label: 'Цены' },
  { href: '/kak-zaekhat/', label: 'Как заехать' },
] as const;
