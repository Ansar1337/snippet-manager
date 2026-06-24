import {defineStore} from "pinia";
import {ref} from "vue";

export const useTagsStore =
    defineStore("tags", () => {
            const tags = ref([]);

            function getTags() {
                return tags.value.slice();
            }

            function addTag(tag) {
                if (typeof tag === "string") {
                    if (!tags.value.includes(tag)) {
                        tags.value.push(tag);
                        return true;
                    }
                } else {
                    throw new Error("Tag must be a string!");
                }
            }

            function removeTag(tag) {
                const index = tags.value.indexOf(tag);
                tags.value.splice(index, 1);
            }

            return {addTag, removeTag, getTags};
        }
    );