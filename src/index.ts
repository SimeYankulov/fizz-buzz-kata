import { createRange } from "./utils/create-range";
import { isDivisible } from "./utils/is-divisible";

export const replace = (i: number): string => {
  if (isDivisible(3, i) && isDivisible(5, i)) {
    return "FizzBuzz";
  }
  if (isDivisible(3, i)) {
    return "Fizz";
  }
  if (isDivisible(5, i)) {
    return "Buzz";
  }
  return i.toString();
};
export const fizzBuzz = (limit: number): string[] => createRange(limit).map(replace);
