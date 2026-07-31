<script setup>

import {computed} from "vue";
import SnippetTags from "./SnippetTags.vue";
import router from "../router/router.js";
import {useTagsStore} from "../../store/TagsStore.js";

const snippetGroups = defineModel();

const props = defineProps(["snippetGroupId", "snippetId"]);

const snippet = computed(() => snippetGroups.value?.[props.snippetGroupId]?.getSnippet(props.snippetId) ?? null);

const tagStore = useTagsStore();

const allTags = tagStore.getTags();
</script>

<template>

  <div class="snippet-container">
    <div class="snippet-info">
      <input class="snippet-title" v-model="snippet.name">


      <div class="tag-section">
        <SnippetTags v-model="snippet.tags" :available-tags="allTags"/>
      </div>
    </div>

    <textarea class="snippet-content" placeholder="контент" v-model="snippet.content"></textarea>

    <button class="btn-copy">Копировать</button>

    <div class="snippet-footer">
      <button class="btn-back" @click="router.back()">Назад</button>
    </div>

  </div>
</template>

<style scoped>
.snippet-container {
  display: flex;
  flex-direction: column;
  margin: auto;
  border: 2px solid darkgray;
  width: 360px;
  gap: 12px;
  padding: 16px;
}

.snippet-title {
  align-self: flex-start;
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 6px 14px;
  font-size: 14px;
  flex-basis: 100%;
}

.snippet-info {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.snippet-content {
  width: 100%;
  height: 180px;
  border: 1px solid darkgray;
  border-radius: 4px;
  font-size: 14px;
}

.tag-section {
  flex-grow: 1;
}

.tag-dropdown {
  padding: 10px;
  text-align: center;
  cursor: pointer;
  width: 100%;
}

.btn-create-tag {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 5px 12px;
  font-size: 13px;
  cursor: pointer;
}

.btn-copy {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 6px 16px;
  font-size: 14px;
  cursor: pointer;
}

.snippet-footer {
  display: flex;
  justify-content: center;
  padding-top: 10px;
}

.btn-back {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 8px 40px;
  font-size: 14px;
  cursor: pointer;
}
</style>