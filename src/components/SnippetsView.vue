<script setup>
import {computed, ref} from "vue";
import router from "../router/router.js";
import {Snippet} from "../classes/Snippet.js";
import {useTagsStore} from "../../store/TagsStore.js";

const snippetGroups = defineModel();
const searchQuery = ref("");

const props = defineProps(["snippetGroupId"]);
const group = computed(() => snippetGroups.value[props.snippetGroupId]);
const snippetsCounter = ref(group.value.snippetsArray.length);
const activeTags = ref([]);

const tagsStore = useTagsStore();

const filteredSnippets = computed(() =>

    group.value.snippetsArray
        // tag filter
        .filter(item =>
            activeTags.value.length === 0 ||
            activeTags.value.every(tag => item.tags.includes(tag))
        )
        // wording filter
        .filter(item =>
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

function deleteSnippet(item) {
  const id = group.value.snippetsArray.indexOf(item);
  group.value.snippetsArray.splice(id, 1);
}

function clearSearch() {
  searchQuery.value = "";
}

function createSnippet() {
  const snippet = new Snippet(`Snippet ${snippetsCounter.value++}`);
  group.value.snippetsArray.push(snippet);
}

function toggleActiveTag(eventObject) {
  const isActive = eventObject.target.classList.toggle("active");
  const tag = eventObject.target.innerText;
  if (isActive) {
    activeTags.value.push(tag);
  } else {
    const index = activeTags.value.indexOf(tag);
    activeTags.value.splice(index, 1);
  }
}

</script>

<template>
  <!--  1. Скрывать элементы, а не "удалять" при фильтрации для сохранения позиций элементов
  2. Каким то образом сохранить соотвествия по позициям между элементами в исходном и отфильтрованном массиве-->

  <div class="group-container">

    <div class="group-header">
      <input type="text" class="group-title" v-model="group.name">
      <input type="text" placeholder="search..." v-model="searchQuery">
      <button class="btn-close" @click="clearSearch">x</button>
    </div>

    <div class="tag-list-container">
      <div class="tag-item" v-for="tag in tagsStore.getTags()" @click="toggleActiveTag">{{ tag }}</div>
    </div>

    <div class="snippet-list">
      <template v-for="(item, key) in group.snippetsArray" :key="key">
        <div
            class="snippet-group"
            v-if="filteredSnippets.includes(item)"
        >
          <div class="snippet-name-row">
        <span
            @click="router.push({name: 'Snippet Content View', params: {snippetGroupId: props.snippetGroupId, snippetId: key }})">{{
            item.name
          }}</span>
            <button class="btn-close" @click="deleteSnippet(item)">x</button>
          </div>
          <div class="snippet-tags">
        <span class="tag" :class="{ 'tag-highlighted': activeTags.includes(tag) }" v-for="tag in item.tags"
              :key="tag">{{ tag }}</span>
          </div>
        </div>
      </template>
    </div>

    <button class="btn-create" @click="createSnippet">Create</button>

    <div class="group-footer">
      <button class="btn-back" @click="router.back()">Back</button>
    </div>

  </div>
</template>

<style scoped>
.group-container {
  display: flex;
  flex-direction: column;
  margin: auto;
  background-color: #1e2130;
  border: 1px solid #2a2e42;
  border-radius: 8px;
  width: 360px;
  gap: 12px;
  padding: 16px;
  color: #e4e6ef;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.group-title {
  border-radius: 4px;
  padding: 5px 10px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

.group-header input {
  flex-grow: 1;
  background-color: #13151f;
  border: 1px solid #2a2e42;
  border-radius: 5px;
  color: #e4e6ef;
  padding: 6px 8px;
  font-size: 14px;
}

.group-header input::placeholder {
  color: #6b6f85;
}

.tag-list-container {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  background-color: #13151f;
  border: 1px solid #2a2e42;
  border-radius: 5px;
  padding: 8px;
  font-size: 14px;
  box-sizing: border-box;
}

.tag-item {
  cursor: pointer;
  border: 1px solid #2a2e42;
  border-radius: 4px;
  padding: 3px 8px;
  font-size: 13px;
  color: #e4e6ef;
}

.tag-item:hover {
  border-color: #4f6ef7;
  color: #4f6ef7;
}

.tag-item.active {
  background-color: #4f6ef7;
  border-color: #4f6ef7;
  color: #ffffff;
}

.snippet-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.snippet-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background-color: #13151f;
  border: 1px solid #2a2e42;
  border-radius: 5px;
  padding: 8px;
}

.snippet-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.snippet-name-row span {
  flex-grow: 1;
  color: #e4e6ef;
  font-size: 14px;
}

.snippet-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  border-radius: 3px;
  padding: 2px 6px;
  font-size: 12px;
  line-height: 14px;
  background-color: #2a2e42;
  color: #a8abc0;
}

.tag-highlighted {
  background-color: #4f6ef7;
  color: #ffffff;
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

.btn-close {
  border: 1px solid #2a2e42;
  border-radius: 4px;
  padding: 5px 9px;
  font-size: 13px;
}

.btn-create {
  background-color: #4f6ef7;
  border: 1px solid #4f6ef7;
  border-radius: 4px;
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

.group-footer {
  display: flex;
  justify-content: center;
  padding-top: 10px;
}

.btn-back {
  border: 1px solid #2a2e42;
  border-radius: 4px;
  padding: 8px 40px;
  font-size: 14px;
}
</style>