<template>
  <main class="show-detail">
    <RouterLink to="/" class="show-detail__back">← Back</RouterLink>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Something went wrong, please try again.</div>
    <div v-else-if="show" class="show-detail__content">
      <img
        v-if="show.image"
        :src="show.image.medium"
        :alt="show.name"
        class="show-detail__image"
      />
      <div class="show-detail__info">
        <h1 class="show-detail__title">{{ show.name }}</h1>
        <p class="show-detail__genres">{{ show.genres.join(", ") }}</p>
        <p class="show-detail__rating" v-if="show.rating.average">
          ⭐ {{ show.rating.average }} / 10
        </p>
        <p class="show-detail__summary" v-html="show.summary" />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const show = ref(null);
const loading = ref(false);
const error = ref(false);

async function fetchShow() {
  loading.value = true;

  try {
    const response = await fetch(
      `https://api.tvmaze.com/shows/${route.params.id}`
    );
    show.value = await response.json();
  } catch (e) {
    error.value = true;
  } finally {
    loading.value = false;
  }
}

onMounted(fetchShow);
</script>

<style scoped>
.show-detail {
  padding: var(--spacing-md);
}

.show-detail__back {
  display: inline-block;
  margin-bottom: var(--spacing-md);
  color: white;
  text-decoration: none;
}

.show-detail__back:hover {
  text-decoration: underline;
}

.show-detail__content {
  display: flex;
  gap: var(--spacing-lg);
  align-items: flex-start;
}

.show-detail__image {
  width: 200px;
  flex-shrink: 0;
  border-radius: 4px;
}

.show-detail__title {
  margin-bottom: var(--spacing-sm);
}

.show-detail__genres {
  color: #aaa;
  margin-bottom: var(--spacing-sm);
  font-size: 0.875rem;
}

.show-detail__rating {
  margin-bottom: var(--spacing-md);
}

.show-detail__summary {
  color: #ccc;
}

@media (max-width: 768px) {
  .show-detail__content {
    flex-direction: column;
  }

  .show-detail__image {
    width: 100%;
  }
}
</style>
