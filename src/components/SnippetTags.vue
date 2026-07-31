<script setup>

import {computed, ref} from "vue";
import {useTagsStore} from "../../store/TagsStore.js";

const tags = defineModel();

const tagStore = useTagsStore();

const searchQuery = ref("");
const isPopupOpen = ref(false);

const searchInput = ref(null);

const filteredTags = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return tagStore.getTags().filter((tag) => {
    const isAlreadySelected = tags.value.includes(tag);
    const matchesQuery = query.length === 0 || tag.toLowerCase().startsWith(query);
    return !isAlreadySelected && matchesQuery;
  });
});

function openPopup() {
  isPopupOpen.value = true;
}

function closePopup() {
  isPopupOpen.value = false;
}

function selectTag(tag) {
  if (!tags.value.includes(tag)) {
    tags.value.push(tag);
  }
  searchQuery.value = "";
  closePopup();
  searchInput.value?.blur();
}

function removeTag(tag) {
  const index = tags.value.indexOf(tag);
  if (index !== -1) {
    tags.value.splice(index, 1);
  }
}

function handleEnter() {
  const value = searchQuery.value.trim();
  if (value.length === 0) {
    return;
  }

  if (!tags.value.includes(value)) {
    tags.value.push(value);
    tagStore.addTag(value);
  }

  searchQuery.value = "";
  closePopup();
  searchInput.value?.blur();
}

function removeGlobalTag(tag) {
  tagStore.removeTag(tag);
}
</script>

<template>
  <div class="tag-section">
    <div class="tag-list">
      <span v-for="tag in tags" :key="tag" class="tag-chip">
        <span class="tag-chip-label">{{ tag }}</span>
        <button type="button" class="tag-chip-remove" @click="removeTag(tag)">×</button>
      </span>
    </div>

    <div class="tag-search-wrapper">
      <input
          ref="searchInput"
          type="text"
          class="tag-search-input"
          placeholder="добавить тег"
          v-model="searchQuery"
          @focus="openPopup()"
          @blur = "closePopup()"
          @keydown.enter="handleEnter"
      />

      <div v-if="isPopupOpen" class="tag-popup" @mousedown.prevent>
        <div
            v-for="tag in filteredTags"
            :key="tag"
            class="tag-popup-item"
            @click="selectTag(tag)"
        >
          {{ tag }}

          <button @click.stop="removeGlobalTag(tag)">X</button>
        </div>


        <div v-if="filteredTags.length === 0" class="tag-popup-empty">
          Нажмите Enter чтобы создать новый тег
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tag-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tag-list {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 6px;
}

.tag-chip {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  padding: 4px 6px 4px 10px;
  background-color: #1e2130;
  border-width: 1px;
  border-style: solid;
  border-color: #4f6ef7;
  border-radius: 12px;
  font-size: 13px;
  color: #ffffff;
}

.tag-chip-label {
  white-space: nowrap;
}

.tag-chip-remove {
  background-color: transparent;
  border-width: 0;
  color: #8b93b8;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
}

.tag-chip-remove:hover {
  color: #ffffff;
}

.tag-search-wrapper {
  position: relative;
  width: 220px;
}

.tag-search-input {
  width: 100%;
  box-sizing: border-box;
  background-color: #13151f;
  border-width: 1px;
  border-style: solid;
  border-color: #2a2e42;
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 14px;
  color: #ffffff;
}

.tag-search-input:focus {
  outline: none;
  border-color: #4f6ef7;
}

.tag-popup {
  position: absolute;
  left: 0;
  right: 0;
  max-height: 200px;
  overflow-y: auto;
  background-color: #1e2130;
  border-width: 1px;
  border-style: solid;
  border-color: #2a2e42;
  border-radius: 6px;
  z-index: 10;
}

.tag-popup-item {
  padding: 8px 10px;
  font-size: 14px;
  color: #ffffff;
  cursor: pointer;
}

.tag-popup-item:hover {
  background-color: #4f6ef7;
}

.tag-popup-empty {
  padding: 8px 10px;
  font-size: 13px;
  color: #8b93b8;
}
</style>