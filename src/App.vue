<script setup>
import MainView from "./components/MainView.vue";
import SnippetsView from "./components/SnippetsView.vue";
import SnippetContentView from "./components/SnippetContentView.vue";
import {SnippetGroup} from "./classes/SnippetGroup.js";
import {Snippet} from "./classes/Snippet.js";
import {ref} from "vue";

const tags1 = ["tag1", "tag2", "tag3"];

const snippet1 = new Snippet("snippet1", tags1, "content1");
const snippet2 = new Snippet("snippet2", tags1, "content2");
const snippet3 = new Snippet("snippet3", tags1, "content3");

const group1 = [snippet1, snippet2, snippet3];

const tags2 = ["tags2", "tags2", "tags2"];

const snippetGroup1 = new SnippetGroup("Group1", group1);

const snippet4 = new Snippet("snippet4", tags2, "content4");
const snippet5 = new Snippet("snippet5", tags2, "content5");
const snippet6 = new Snippet("snippet6", tags2, "content6");

const group2 = [snippet4, snippet5, snippet6];

const snippetGroup2 = new SnippetGroup("Group2", group2);

// Мока
const snippetMock = [snippetGroup1, snippetGroup2];


const snippetGroups = ref(snippetMock);
/*
  0. Группы это обьекты. В каждой группе лежат снипетты
  1. Сниппеты это обьекты со свойствами (имя, тэги)
    1.1 Эти обьекты хранятся в массиве.
        Структура: array [Группа{
          cниппет{
            имя: ""
            тэги: ["1","2"]
          }}
        ]
*/
</script>

<template>
  <router-view v-model="snippetGroups"/>

</template>

<style>


</style>
