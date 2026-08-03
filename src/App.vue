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

</script>

<template>
  <router-view v-model="snippetGroups"/>

</template>

<style>


</style>
