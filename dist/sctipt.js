"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function identity(value) {
    return value;
}
function firstElement(arr) {
    return arr[0];
}
function lastElement(arr) {
    return arr[arr.length - 1];
}
const kv = {
    key: "age",
    value: 25,
};
function withLength(item) {
    return item.length;
}
function minValue(arr) {
    return Math.min(...arr);
}
function mergeObjects(a, b) {
    return { ...a, ...b };
}
function sortArray(arr) {
    return [...arr].sort();
}
class MemoryRepo {
    store = [];
    create(item) {
        this.store.push(item);
    }
    getAll() {
        return this.store;
    }
}
class ArrayManager {
    data = [];
    add(item) {
        this.data.push(item);
    }
    remove(index) {
        this.data.splice(index, 1);
    }
    size() {
        return this.data.length;
    }
}
function echo(value) {
    return value;
}
function uniqueArray(arr) {
    return Array.from(new Set(arr));
}
class KeyValueStore {
    store = new Map();
    set(key, value) {
        this.store.set(key, value);
    }
    get(key) {
        return this.store.get(key);
    }
}
class Stack {
    items = [];
    push(item) {
        this.items.push(item);
    }
    pop() {
        return this.items.pop();
    }
    peek() {
        return this.items[this.items.length - 1];
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
function groupBy(arr, keyGetter) {
    return arr.reduce((acc, item) => {
        const key = keyGetter(item);
        (acc[key] ||= []).push(item);
        return acc;
    }, {});
}
function combinePairs(a, b) {
    return [a, b];
}
class LimitedArray {
    limit;
    data = [];
    constructor(limit) {
        this.limit = limit;
    }
    add(item) {
        if (this.data.length >= this.limit) {
            throw new Error("Limitdan oshib ketdi");
        }
        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
}
class Queue {
    items = [];
    enqueue(item) {
        this.items.push(item);
    }
    dequeue() {
        return this.items.shift();
    }
    front() {
        return this.items[0];
    }
    isEmpty() {
        return this.items.length === 0;
    }
}
function filterByType(arr, predicate) {
    return arr.filter(predicate);
}
function flatten(arr) {
    return arr.flat();
}
class PairStore {
    key;
    value;
    constructor(key, value) {
        this.key = key;
        this.value = value;
    }
}
//# sourceMappingURL=sctipt.js.map