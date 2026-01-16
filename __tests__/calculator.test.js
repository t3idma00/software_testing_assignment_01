import { divide } from "../src/calculator.js";


describe("divide", () => {

  it("divides two numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("throws TypeError when a is not a number", () => {
    expect(() => divide("10", 2)).toThrow("Both arguments must be numbers");
  });

  it("throws TypeError when b is not a number", () => {
    expect(() => divide(10, "2")).toThrow("Both arguments must be numbers");
  });

  it("throws TypeError when a is NaN", () => {
    expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
  });

  it("throws TypeError when b is NaN", () => {
    expect(() => divide(10, NaN)).toThrow("Arguments cannot be NaN");
  });

  it("throws RangeError when dividing by zero", () => {
    expect(() => divide(10, 0)).toThrow("Division by zero is not allowed");
  });
});