import { Solar } from 'lunar-javascript';

export const getLunarDateString = (date: Date) => {
  const solar = Solar.fromDate(date);
  const lunar = solar.getLunar();
  return `Âm lịch: ${lunar.getDay()}/${lunar.getMonth()}`;
};
