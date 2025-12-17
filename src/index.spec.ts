import { describe, expect, it } from "vitest";
import { fizzBuzz, fizzBuzzResult } from ".";

describe("fizz buzz result", () => {
  it("should return the number", () => {
    expect(fizzBuzzResult(1)).toBe("1");
    expect(fizzBuzzResult(2)).toBe("2");
    expect(fizzBuzzResult(4)).toBe("4");
  });
  it("should return Fizz if the number is multiple of 3", () => {
    expect(fizzBuzzResult(3)).toBe("Fizz");
    expect(fizzBuzzResult(12)).toBe("Fizz");
  });
  it("should return Buzz if the number is multiple of 5", () => {
    expect(fizzBuzzResult(5)).toBe("Buzz");
    expect(fizzBuzzResult(10)).toBe("Buzz");
  });
  it("should return FizzBuzz if the number is multiple of 3 and 5", () => {
    expect(fizzBuzzResult(15)).toBe("FizzBuzz");
    expect(fizzBuzzResult(30)).toBe("FizzBuzz");
  });
});

describe("fizz buzz", () => {
  it("should return an array ", () => {
    const result = fizzBuzz(3);
    const expectedResult = ["1", "2", "Fizz"];
    expect(result).toStrictEqual(expectedResult);
  });
});
