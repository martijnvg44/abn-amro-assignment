import { describe, it, expect } from "vitest";
import { sortByRating, groupByGenre } from "./showUtils.js";

describe("sortByRating", () => {
  it("should sort by rating", () => {
    const shows = [
      { rating: { average: 7 } },
      { rating: { average: 9 } },
      { rating: { average: 5 } },
    ];
    const result = sortByRating(shows);
    expect(result.map((s) => s.rating.average)).toEqual([9, 7, 5]);
  });

  it("should put false value at the end", () => {
    const shows = [
      { rating: { average: undefined } },
      { rating: { average: 6 } },
    ];
    const result = sortByRating(shows);
    expect(result[0].rating.average).toBe(6);
    expect(result[1].rating.average).toBeUndefined();
  });
});

describe("groupByGenre", () => {
  it("should group by shows first genre", () => {
    const shows = [
      { genres: ["Drama"], rating: { average: 8 } },
      { genres: ["Comedy"], rating: { average: 7 } },
      { genres: ["Drama"], rating: { average: 6 } },
    ];
    const result = groupByGenre(shows);
    expect(result["Drama"]).toHaveLength(2);
    expect(result["Comedy"]).toHaveLength(1);
  });

  it("should ignore shows with no genre", () => {
    const shows = [
      { genres: [], rating: { average: 8 } },
      { genres: ["Drama"], rating: { average: 7 } },
    ];
    const result = groupByGenre(shows);
    expect(Object.keys(result)).toEqual(["Drama"]);
  });

  it("should sort group genres by length", () => {
    const shows = [
      { genres: ["Comedy"], rating: { average: 7 } },
      { genres: ["Drama"], rating: { average: 8 } },
      { genres: ["Drama"], rating: { average: 6 } },
    ];
    const result = groupByGenre(shows);
    expect(Object.keys(result)[0]).toBe("Drama");
  });
});
