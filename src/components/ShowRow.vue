<template>
  <section class="show-row">
    <h2 class="show-row__title" :aria-label="`${name} shows`">{{ name }}</h2>

    <div class="show-row__container">
      <button
        class="show-row__arrow show-row__arrow--left"
        @click="scrollLeft"
        aria-label="Scroll left"
        v-if="!isAtStart"
      >
        ‹
      </button>
      <ul class="show-row__list" @scroll="onScroll" ref="listRef">
        <li v-for="show in shows" :key="show.id">
          <ShowCard :show="show" />
        </li>
      </ul>
      <button
        class="show-row__arrow show-row__arrow--right"
        @click="scrollRight"
        aria-label="Scroll right"
        v-if="!isAtEnd"
      >
        ›
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import ShowCard from "./ShowCard.vue";

defineProps({
  name: {
    type: String,
    required: true,
  },
  shows: {
    type: Array,
    required: true,
  },
});

const listRef = ref(null);

const isAtStart = ref(true);
const isAtEnd = ref(false);

function onScroll() {
  const el = listRef.value;
  isAtStart.value = el.scrollLeft === 0;
  isAtEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
}

onMounted(() => {
  // Don't show right arrow on rows that are not long enough
  const el = listRef.value;
  isAtEnd.value = el.scrollWidth <= el.clientWidth;

  onScroll();
});

function scrollLeft() {
  listRef.value.scrollBy({ left: -window.innerWidth, behavior: "smooth" });
}

function scrollRight() {
  listRef.value.scrollBy({ left: window.innerWidth, behavior: "smooth" });
}
</script>

<style scoped>
.show-row__title {
  margin-block-start: var(--spacing-md);
  margin-block-end: var(--spacing-sm);
}

.show-row__container {
  position: relative;
}

.show-row__list {
  margin-inline: calc(-1 * var(--spacing-lg));
  padding-inline: var(--spacing-lg);

  display: flex;
  gap: var(--spacing-md);
  list-style: none;
  overflow-x: auto;
  flex-shrink: 0;
  overflow-y: hidden;
  padding: var(--spacing-sm);
  margin: calc(-1 * var(--spacing-sm));
  scrollbar-width: none;
}

.show-row__list::-webkit-scrollbar {
  display: none;
}

.show-row__arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  transition: transform 0.2s ease;
  z-index: 1;

  border: none;
  background-color: transparent;
  color: white;
  margin-inline: var(--spacing-md);

  font-size: 5rem;

  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .show-row__arrow {
    display: none;
  }
}

.show-row__arrow:hover {
  transform: translateY(-50%) scale(1.2);
}

.show-row__arrow--left {
  left: 0;
}

.show-row__arrow--right {
  right: 0;
}
</style>
