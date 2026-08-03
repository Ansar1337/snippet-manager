import {Snippet} from "../classes/Snippet.js";
import {SnippetGroup} from "../classes/SnippetGroup.js";

function getMockData() {
    const tags1 = ["tag1", "tag2", "tag3", "tag4"];

    const snippet1 = new Snippet("snippet1", [...tags1], "content1");
    const group1 = [snippet1];
    const snippetGroup1 = new SnippetGroup("Group1", group1);

    // Mock data
    const snippetMock = [snippetGroup1];

    localStorage.setItem("snippetsData", JSON.stringify(snippetMock.map(g => g.exportData())));
    return snippetMock;
}

function getFromLocalStorage() {
    const raw = localStorage.getItem("snippetsData");

    if (!raw) {
        return null;
    }

    const data = JSON.parse(raw);

    return data.map(snippetsData => {
        const snippets = snippetsData.snippets.map(snippet => {
            return new Snippet(snippet.name, snippet.tags, snippet.content);
        });
        return new SnippetGroup(snippetsData.name, snippets);
    });
}

export function getSnippetsData() {
    return getFromLocalStorage() ?? getMockData();
}

export function updateSnippetsData(snippetsArray) {
    localStorage.setItem("snippetsData", JSON.stringify(snippetsArray.map(g => g.exportData())));
}