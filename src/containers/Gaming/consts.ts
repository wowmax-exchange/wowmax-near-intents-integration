const FIBONACCI_SEQUENCE: number[] = Array(30)
  .fill(null)
  .reduce((arr) => [...arr, arr[arr.length - 2] + arr[arr.length - 1]], [1, 2]);

export const LEVELS = FIBONACCI_SEQUENCE.map((el) => el * 1000);

export const DAILY_BOOSTERS = [100, 110, 150, 200, 300];
export const OVERRIDE_TOKEN_VALUE: Record<string, number> = {
  FOXY: 100,
  ARB: 10,
  ASTR: 100,
};
