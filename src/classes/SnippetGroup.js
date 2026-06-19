import {Snippet} from "./Snippet.js";
import {toRaw} from "vue";

export class SnippetGroup {
    __name__;
    __snippetsArray__ = [];


    constructor(name, snippetsArray = []) {
        this.name = name;
        snippetsArray.forEach((item) => this.addSnippet(item));
    }

    get name() {
        return this.__name__;
    }

    set name(newName) {
        this.__name__ = newName;
    }

    get snippetsArray() {
        return this.__snippetsArray__;
    }

    addSnippet(newSnippet) {
        if (newSnippet instanceof Snippet) {
            this.__snippetsArray__.push(newSnippet);
        } else {
            throw new Error("Argument must be an instance of 'Snippet'");
        }
    }

    deleteSnippet(index) {
        this.__snippetsArray__.splice(index, 1);
    }

    toJSON() {
        return {
            name: this.__name__,
            snippets: toRaw(this.__snippetsArray__).map(s => s.toJSON())
        };
    }
}