<script setup>
import {SnippetGroup} from "../classes/SnippetGroup.js";
import {computed, ref} from "vue";
import router from "../router/router.js";

const snippetGroups = defineModel();
const groupsCounter = ref(snippetGroups.value.length);
const searchQuery = ref("");

const filteredGroups = computed(() =>
    snippetGroups.value.filter(item =>
        item.name
            .replace(" ", "")
            .toLowerCase()
            .includes(
                searchQuery.value.toString()
                    .replace(" ", "")
                    .toLowerCase()
            )
    )
);

function createSnippetGroup() {
  const snippetGroup = new SnippetGroup(`New Group ${groupsCounter.value++}`);

  snippetGroups.value.push(snippetGroup);
}

function deleteSnippetGroup(key) {
  snippetGroups.value.splice(key, 1);
}

function clearSearch() {
  searchQuery.value = "";
}

function exportGroups() {
  const json = JSON.stringify(snippetGroups.value.map(g => g.exportData()), null, 2);
  const blob = new Blob([json], {type: 'application/json'});
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'snippet-groups.json';
  a.click();

  URL.revokeObjectURL(url);
}

function importGroups() {
  const input = document.createElement('input');
  input.type = "file";
  input.accept = ".json";

  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const parsed = JSON.parse(e.target.result);
      snippetGroups.value = parsed.map(g => SnippetGroup.importJSON(g));
      groupsCounter.value = snippetGroups.value.length;
    };
    reader.readAsText(file);
  };

  input.click();
}
</script>

<template>
  {{ snippetGroups }}

  <div class="snippet-container">

    <div class="snippet-header">
      <input type="text" name="Поиск" placeholder="Поиск..." v-model="searchQuery">

      <button class="btn-close" @click="clearSearch">X</button>
    </div>
    <div class="snippet-group-container">
      <div class="snippet-group" v-for="(item,key) in filteredGroups" :key="key">
        <span @click="router.push({name: 'Snippets View', params: {snippetGroupId:key}})">{{ item.name }}</span>
        <button class="btn-close" @click="deleteSnippetGroup(key)">X</button>
      </div>
    </div>

    <div class="controls">
      <button class="btn-create" @click="createSnippetGroup">Создать</button>

      <div class="utils">
        <button class="btn-util" @click="exportGroups">Экспорт</button>
        <button class="btn-util" @click="importGroups">Импорт</button>
      </div>

    </div>
  </div>
</template>

<style scoped>
.snippet-container {
  display: flex;
  flex-direction: column;
  margin: auto;
  border: 2px solid;
  width: 300px;
  gap: 10px;
  padding: 10px;
}

.snippet-header {
  /* padding: 20px 20px;*/
  display: flex;
  gap: 5px;
}

.snippet-group-container {
  /* padding: 50px 50px;*/
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 15px;
}

.snippet-group {
  display: flex;
}

.snippet-group span {
  cursor: pointer;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
  /* padding: 20px 20px;*/
}

.utils {
  display: flex;
  gap: 7px;
}

input, span {
  flex-grow: 1;
}

input, button {
  border: 1px solid darkgray;
  border-radius: 5px;
  padding: 5px;
}

.btn-util {
  flex-grow: 0.5;
}

.btn-close {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 5px 9px;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
}

.btn-create {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 6px 14px;
  font-size: 14px;
  cursor: pointer;
}
</style>