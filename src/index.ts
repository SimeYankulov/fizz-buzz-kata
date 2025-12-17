export const fizzBuzzResult = (i: number): string => {
  if (i % 3 === 0 && i % 5 === 0) {
    return "FizzBuzz";
  }
  if (i % 3 === 0) {
    return "Fizz";
  }
  if (i % 5 === 0) {
    return "Buzz";
  }
  return i.toString();
};
export const fizzBuzz = (limit: number): string[] =>
  [...new Array(limit)].map((_, index) => index + 1).map(fizzBuzzResult);
