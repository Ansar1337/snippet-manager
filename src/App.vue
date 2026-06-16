<script setup>
import MainView from "./components/MainView.vue";
import SnippetsView from "./components/SnippetsView.vue";
import SnippetContentView from "./components/SnippetContentView.vue";
import {SnippetGroup} from "./classes/SnippetGroup.js";


const snippetGroup1 = new SnippetGroup("Group1",["snippet1"])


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
  <MainView/>
  <!--  <SnippetsView/>-->
  <!--  <SnippetContentView/>-->

</template>

<style>


</style>
