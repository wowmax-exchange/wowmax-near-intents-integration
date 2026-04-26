export const isFullDayRemaining = (date: Date) => {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const milliseconds = date.getMilliseconds();

  return hours === 0 && minutes === 0 && seconds === 0 && milliseconds === 0;
};
