<script setup>
import {SnippetGroup} from "../classes/SnippetGroup.js";
import {ref} from "vue";

const snippetGroups = defineModel();
const groupsCounter = ref(snippetGroups.value.length);

function createSnippetGroup() {
  const snippetGroup = new SnippetGroup(`New Group ${groupsCounter.value++}`);

  snippetGroups.value.push(snippetGroup);
}

function deleteSnippetGroup(key) {
  snippetGroups.value.splice(key, 1);
}
</script>

<template>
  {{ snippetGroups }}

  <div class="snippet-container">

    <div class="snippet-header">
      <input type="text" name="Поиск" placeholder="Поиск...">

      <button class="btn-close">X</button>
    </div>
    <div class="snippet-group-container">
      <div class="snippet-group" v-for="(item,key) in snippetGroups" :key="key">
        <span>{{ item.name }}</span>
        <button class="btn-close" @click="deleteSnippetGroup(key)">X</button>
      </div>

      <!--      <div class="snippet-item">-->
      <!--        <span>Новоя группа</span>-->
      <!--        <button class="btn-close">X</button>-->
      <!--      </div>-->

      <!--      <div class="snippet-item">-->
      <!--        <span>Новоя группа тест</span>-->
      <!--        <button class="btn-close">X</button>-->
      <!--      </div>-->
    </div>

    <div class="controls">
      <button class="btn-create" @click="createSnippetGroup">Создать</button>

      <div class="utils">
        <button class="btn-util">Экспорт</button>
        <button class="btn-util">Импорт</button>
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