import { describe, it, expect } from "vitest";
import { ref } from "vue";
import { useSearch } from "./useSearch";

describe("useSearch", () => {
  it("should return all shows", () => {
    const shows = ref([{ name: "Breaking Bad" }, { name: "The Wire" }]);
    const { searchResults } = useSearch(shows);
    expect(searchResults.value).toHaveLength(2);
  });

  it("should filter out by query", () => {
    const shows = ref([{ name: "Breaking Bad" }, { name: "The Wire" }]);
    const { query, searchResults } = useSearch(shows);
    query.value = "breaking";
    expect(searchResults.value[0].name).toBe("Breaking Bad");
  });

  it("should not be case sensitive", () => {
    const shows = ref([{ name: "Breaking Bad" }]);
    const { query, searchResults } = useSearch(shows);
    query.value = "BREAK";
    expect(searchResults.value).toHaveLength(1);
  });
});
