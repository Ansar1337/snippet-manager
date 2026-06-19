export class Snippet {
    __name__;
    __tags__;
    __content__;


    constructor(name, tags = [], content = "") {
        this.__name__ = name;
        this.__tags__ = tags;
        this.__content__ = content;
    }

    get name() {
        return this.__name__;
    }

    set name(value) {
        this.__name__ = value;
    }

    get tags() {
        return this.__tags__;
    }

    addTag(tag) {
        this.__tags__.push(tag);
    }

    deleteTag(index) {
        this.__tags__.splice(index, 1);
    }

    get content() {
        return this.__content__;
    }

    set content(value) {
        this.__content__ = value;
    }

    exportData() {
        return {
            name: this.__name__,
            tags: [...this.__tags__],
            content: this.__content__
        };
    }

    static importJSON(data) {
        return new Snippet(data.name, data.tags, data.content);
    }

}