import { ref } from "vue";

import { sortByRating, groupByGenre } from "../utils/showUtils";

export function useShows() {
  const shows = ref([]);
  const grouped = ref({});
  const loading = ref(false);
  const error = ref(false);

  async function fetchShows() {
    loading.value = true;
    try {
      const [page0, page1, page2] = await Promise.all([
        fetch("https://api.tvmaze.com/shows?page=0").then((r) => r.json()),
        fetch("https://api.tvmaze.com/shows?page=1").then((r) => r.json()),
        fetch("https://api.tvmaze.com/shows?page=2").then((r) => r.json()),
      ]);
      const data = [...page0, ...page1, ...page2];
      const sorted = sortByRating(data);
      shows.value = sorted;
      grouped.value = groupByGenre(sorted);
    } catch (e) {
      error.value = true;
    } finally {
      loading.value = false;
    }
  }

  return { shows, grouped, loading, error, fetchShows };
}
