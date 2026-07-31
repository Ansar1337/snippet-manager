<script setup>
import {onBeforeMount, ref, watch} from "vue";
import {useTagsStore} from "../store/TagsStore.js";
import {getSnippetsData, updateSnippetsData} from "./helpers/dataProvider.js";

const snippetGroups = ref(getSnippetsData());

const tagsStore = useTagsStore();

onBeforeMount(() => {
  for (let i = 0; i < snippetGroups.value.length; i++) {
    for (let j = 0; j < snippetGroups.value[i].snippetsArray.length; j++) {
      const tags = snippetGroups.value[i].snippetsArray[j].tags;
      tags.forEach((tag) => tagsStore.addTag(tag));
    }
  }
});

watch(
    snippetGroups,
    (newValue) => {
      updateSnippetsData(newValue);
    },
    {deep: true}
);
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
