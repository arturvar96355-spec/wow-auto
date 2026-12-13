export type Review = { id: string; text: string; name: string; tags: string[] };
/** Все отзывы вымышленные: демонстрационный сайт. */
export const reviewSource = 'Пример отзыва';
export const reviews: Review[] = [
  { id: 'igor', name: 'Игорь', text: 'Две боковые сделали, пока я допивал кофе. Минут двадцать.', tags: ['tint', 'speed'] },
  { id: 'maksim', name: 'Максим', text: 'Цену назвали по телефону, на месте она не изменилась.', tags: ['price'] },
  { id: 'oleg', name: 'Олег', text: 'Положили рядом два образца, разницу видно сразу. Выбрал керамику.', tags: ['athermal', 'tint'] },
  { id: 'natalya', name: 'Наталья', text: 'Плёнка на капоте легла ровно, без пузырей.', tags: ['ppf'] },
  { id: 'sergey', name: 'Сергей', text: 'В жару в салоне заметно прохладнее, чем раньше.', tags: ['athermal'] },
  { id: 'andrey', name: 'Андрей', text: 'Объяснили без нажима, лишнего не предлагали.', tags: ['price', 'tint'] },
  { id: 'elena', name: 'Елена', text: 'Прошло два года, плёнка как новая.', tags: ['ppf', 'tint'] },
  { id: 'ksenia', name: 'Ксения', text: 'Администратор быстро подобрал плёнку. Сделали аккуратно.', tags: ['tint', 'speed'] },
  { id: 'pavel', name: 'Павел', text: 'Приезжаю уже с третьей машиной. Всё как всегда хорошо.', tags: ['tint'] },
];
export const reviewsByTag = (tag: string, n = 3) => reviews.filter((r) => r.tags.includes(tag)).slice(0, n);
