<template>
  <main class="home-page">
    <h1>Your shows</h1>
    <SearchInput v-model="query" class="search-input" />
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Something went wrong, please try again.</div>
    <template v-else>
      <ShowGrid v-if="query" :shows="searchResults" />
      <template v-else>
        <ShowRow
          v-for="(genreShows, genreName) in grouped"
          :key="genreName"
          :name="genreName"
          :shows="genreShows"
        />
      </template>
    </template>
  </main>
</template>

<script setup>
import { onMounted } from "vue";
import ShowRow from "../components/ShowRow.vue";
import ShowGrid from "../components/ShowGrid.vue";
import SearchInput from "../components/SearchInput.vue";
import { useShows } from "../composables/useShows";
import { useSearch } from "../composables/useSearch/useSearch";

const { grouped, shows, loading, error, fetchShows } = useShows();
const { query, searchResults } = useSearch(shows);

onMounted(fetchShows);
</script>

<style scoped>
.home-page {
  margin-inline: var(--spacing-md);
}
.search-input {
  margin-block-start: var(--spacing-md);
  margin-block-end: var(--spacing-sm);
}
</style>
