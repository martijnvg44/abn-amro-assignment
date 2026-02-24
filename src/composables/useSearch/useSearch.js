import { ref, computed } from "vue";

export function useSearch(shows) {
  const query = ref("");

  const searchResults = computed(() => {
    return shows.value.filter((show) =>
      show.name.toLowerCase().includes(query.value.toLowerCase())
    );
  });

  return { query, searchResults };
}
