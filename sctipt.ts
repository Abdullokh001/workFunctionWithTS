
// first exercises

// 1. Har qanday qiymatni qabul qilib, o‘sha qiymatni qaytaradi
// function identity<T>(value: T): T {
//   return value;
// }

// 2. Arrayning birinchi elementini qaytaradi
// function firstElement<T>(arr: T[]): T | undefined {
//   return arr[0];
// }

// 3. Arrayning oxirgi elementini qaytaradi
// function lastElement<T>(arr: T[]): T | undefined {
//   return arr[arr.length - 1];
// }

// 4. Generic interface (key-value)
// interface KeyValue<K, V> {
//   key: K;
//   value: V;
// }

// const kv: KeyValue<string, number> = {
//   key: "age",
//   value: 25,
// };

// 5. Faqat length xususiyatiga ega bo‘lgan turlar
// function withLength<T extends { length: number }>(item: T): number {
//   return item.length;
// }

// 6. Sonlar arrayidagi eng kichik qiymat
// function minValue(arr: number[]): number {
//   return Math.min(...arr);
// }





// second exercise


// 1. Ikki obyektni birlashtirish
// function mergeObjects<T, U>(a: T, b: U): T & U {
//   return { ...a, ...b };
// }

// 2. Faqat number yoki string arraylarni sort qilish
// function sortArray<T extends number | string>(arr: T[]): T[] {
//   return [...arr].sort();
// }

// 3. Generic CRUD ombori
// interface Repository<T> {
//   create(item: T): void;
//   getAll(): T[];
// }

// class MemoryRepo<T> implements Repository<T> {
//   private store: T[] = [];

//   create(item: T): void {
//     this.store.push(item);
//   }

//   getAll(): T[] {
//     return this.store;
//   }
// }

// 4. Generic array manager class
// class ArrayManager<T> {
//   private data: T[] = [];

//   add(item: T) {
//     this.data.push(item);
//   }

//   remove(index: number) {
//     this.data.splice(index, 1);
//   }

//   size(): number {
//     return this.data.length;
//   }
// }

// 5. Cheklovli generic funksiya
// function echo<T extends number | string>(value: T): T {
//   return value;
// }

// 6. Takrorlanmas elementlar
// function uniqueArray<T>(arr: T[]): T[] {
//   return Array.from(new Set(arr));
// }





//third exercise 


// 1. KeyValueStore
// class KeyValueStore<K, V> {
//   private store = new Map<K, V>();

//   set(key: K, value: V): void {
//     this.store.set(key, value);
//   }

//   get(key: K): V | undefined {
//     return this.store.get(key);
//   }
// }

// 2. Stack (LIFO)
// class Stack<T> {
//   private items: T[] = [];

//   push(item: T) {
//     this.items.push(item);
//   }

//   pop(): T | undefined {
//     return this.items.pop();
//   }

//   peek(): T | undefined {
//     return this.items[this.items.length - 1];
//   }

//   isEmpty(): boolean {
//     return this.items.length === 0;
//   }
// }

// 3. Group by function
// function groupBy<T, K extends string | number>(
//   arr: T[],
//   keyGetter: (item: T) => K
// ): Record<K, T[]> {
//   return arr.reduce((acc, item) => {
//     const key = keyGetter(item);
//     (acc[key] ||= []).push(item);
//     return acc;
//   }, {} as Record<K, T[]>);
// }

// 4. Key-value juftliklarini birlashtirish
// function combinePairs<K, V>(
//   a: KeyValue<K, V>,
//   b: KeyValue<K, V>
// ): KeyValue<K, V>[] {
//   return [a, b];
// }

// 5. Cheklangan uzunlikdagi array
// class LimitedArray<T> {
//   private data: T[] = [];

//   constructor(private limit: number) {}

//   add(item: T) {
//     if (this.data.length >= this.limit) {
//       throw new Error("Limitdan oshib ketdi");
//     }
//     this.data.push(item);
//   }

//   getAll(): T[] {
//     return this.data;
//   }
// }




// fourth exercise

// 1. Queue (FIFO)
// class Queue<T> {
//   private items: T[] = [];

//   enqueue(item: T) {
//     this.items.push(item);
//   }

//   dequeue(): T | undefined {
//     return this.items.shift();
//   }

//   front(): T | undefined {
//     return this.items[0];
//   }

//   isEmpty(): boolean {
//     return this.items.length === 0;
//   }
// }

// 2. Rekursiv generic object
// type DeepObject<T> = {
//   [key: string]: T | DeepObject<T>;
// };

// 3. filterByType
// function filterByType<T, U extends T>(
//   arr: T[],
//   predicate: (item: T) => item is U
// ): U[] {
//   return arr.filter(predicate);
// }

// 4. Array ichidagi arraylarni tekislash
// function flatten<T>(arr: T[][]): T[] {
//   return arr.flat();
// }

// 5. Ikki genericli class
// class PairStore<T, U> {
//   constructor(public key: T, public value: U) {}
// }
