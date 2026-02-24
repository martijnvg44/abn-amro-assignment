<template>
  <ul class="show-grid">
    <li v-for="show in shows" :key="show.id">
      <ShowCard :show="show" />
    </li>
  </ul>
</template>

<script setup>
import ShowCard from "./ShowCard.vue";

defineProps({
  shows: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
.show-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: var(--spacing-md);
  margin-block-start: var(--spacing-md);
  list-style: none;
}
</style>
