<template>
  <RouterLink
    :to="`/show/${show.id}`"
    class="show-card"
    :aria-label="`View details for ${show.name}`"
  >
    <img
      v-if="show.image"
      :src="show.image.medium"
      :alt="show.name"
      class="show-card__image"
      loading="lazy"
    />
    <div
      v-else
      class="show-card__image show-card__image--placeholder"
      aria-hidden="true"
    />
    <p class="show-card__label" :title="show.name">{{ show.name }}</p>
  </RouterLink>
</template>

<script setup>
defineProps({
  show: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
.show-card {
  display: block;
  text-decoration: none;
  color: inherit;
  width: 150px;
  flex-shrink: 0;
  transition: transform 0.2s ease;
  scroll-snap-align: start;
}

.show-card:hover {
  transform: scale(1.05);
}

.show-card:active {
  transform: scale(0.98);
}

.show-card:focus-visible {
  outline: 2px solid white;
  outline-offset: 2px;
}

.show-card__image {
  width: 100%;
  display: block;
  aspect-ratio: 2/3;
  object-fit: cover;
}

.show-card__image--placeholder {
  background-color: #333;
}

.show-card__label {
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: 0.875rem;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  text-align: center;
}
</style>
