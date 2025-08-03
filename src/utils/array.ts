export const createArray = (length: number) =>
  new Array(length).fill(undefined);

export const getRandomElement = <T>(arr: T[]): T => {
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
};
