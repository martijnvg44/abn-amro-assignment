<template>
  <div class="search-input">
    <label for="search" class="search-input__label">Search shows</label>
    <input
      id="search"
      class="search-input__field"
      :value="modelValue"
      @input="onInput"
      type="search"
      autocomplete="off"
      spellcheck="false"
    />
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["update:modelValue"]);

let debounceTimer = null;

function onInput(event) {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    emit("update:modelValue", event.target.value);
  }, 300);
}
</script>

<style scoped>
.search-input__label {
  display: block;
  margin-block-end: var(--spacing-xs);
  font-size: 0.875rem;
  color: #aaa;
}

.search-input__field {
  width: 300px;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: 4px;
  border: 1px solid #555;
  background: #333;
  color: white;
}
</style>
