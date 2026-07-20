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
            .replaceAll(" ", "")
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
  background-color: #1e2130;
  border: 1px solid #2a2e42;
  border-radius: 8px;
  width: 320px;
  gap: 12px;
  padding: 16px;
  color: #e4e6ef;
}

.snippet-header {
  display: flex;
  gap: 6px;
}

.snippet-header input {
  background-color: #13151f;
  border: 1px solid #2a2e42;
  border-radius: 5px;
  color: #e4e6ef;
  padding: 6px 8px;
  flex-grow: 1;
}

.snippet-header input::placeholder {
  color: #6b6f85;
}

.snippet-group-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
}

.snippet-group {
  display: flex;
  align-items: center;
  background-color: #13151f;
  border: 1px solid #2a2e42;
  border-radius: 5px;
  padding: 6px 8px;
}

.snippet-group span {
  flex-grow: 1;
  cursor: pointer;
  color: #e4e6ef;
}

.snippet-group span:hover {
  color: #4f6ef7;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.utils {
  display: flex;
  gap: 7px;
}

input, button {
  border: 1px solid #2a2e42;
  border-radius: 5px;
  padding: 6px 8px;
  font-size: 13px;
}

button {
  background-color: transparent;
  color: #e4e6ef;
  cursor: pointer;
}

button:hover {
  border-color: #4f6ef7;
  color: #4f6ef7;
}

.btn-util {
  flex-grow: 0.5;
}

.btn-close {
  padding: 5px 9px;
  font-size: 13px;
}

.btn-create {
  background-color: #4f6ef7;
  border-color: #4f6ef7;
  color: #ffffff;
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 500;
}

.btn-create:hover {
  background-color: #3d5adb;
  border-color: #3d5adb;
  color: #ffffff;
}
</style>