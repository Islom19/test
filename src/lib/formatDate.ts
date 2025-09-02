export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);

  const oylar = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

  const yil = date.getFullYear();
  const kun = date.getDate();
  const oy = oylar[date.getMonth()]; 

  return `${yil} yil ${kun} - ${oy}`;
}
