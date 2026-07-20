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

    getSnippet(snippetId) {
        return this.__snippetsArray__[snippetId];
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

    exportData() {
        return {
            name: this.__name__,
            snippets: (this.__snippetsArray__).map(s => s.exportData())
        };
    }

    static importJSON(data) {
        const snippets = data.snippets.map(s => Snippet.importJSON(s));
        return new SnippetGroup(data.name, snippets);
    }
}