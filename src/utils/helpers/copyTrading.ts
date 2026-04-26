export const getRankColor = (percent: number) => {
  if (percent >= 90) return 'green';
  if (percent >= 50) return 'yellow';
  return 'red';
};
