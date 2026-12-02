---
title: "JS Capsules: Arrays"
slug: "js-capsules-arrays"
publishedAt: "2022-01-04T07:37:34.627Z"
brief: "An array is a data structure used to store a collection of elements in an ordered form. An array can store elements of different data types - strings…"
coverImage: "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/js-capsules-arrays/cover.png"
tags:
  - "JavaScript"
  - "Programming Tips"
  - "2Articles1Week"
readTimeInMinutes: 3
canonicalUrl: "https://dpkreativ.hashnode.dev/js-capsules-arrays"
sourceUrl: "https://dpkreativ.hashnode.dev/js-capsules-arrays"
---

## What's an Array?
An array is a data structure used to store a **collection** of elements in an **ordered** form.
```
let myArray = ["cheese", "milk", true, 8, "flamingo"];
```
An array can store elements of different data types - strings, numbers, booleans, objects, and even other arrays. The first element of an array always has an index `0`. 

To access specific elements in an array, you use bracket notation:
```
console.log(myArray[0]); // "cheese"
console.log(myArray[2]); // true
```

## Forms of Array
The simplest form of an array is a **linear array**. It looks like this:
```
let linearArray = ["music",  13, "poetry", "prose", false, "edit"];
```
When an array contains other arrays, it is called a **multi-dimensional array**. It often looks like this:
```
let multiArray = ["bacon", ["nascar", "speed", 2], "water tank", false, 2];
```
A **homogenous array** contains elements of one data type:
```
let stringsArray = ["bed", "table", "phone", "laptop", "tv", "headset"];
```
A **heterogenous array** contains elements of different data types:
```
let mixedArray = [
    "Carl", 
    {homeAddress: "40 Grove street", city: "San Andreas"}, 
    [40, true, "seven"], 
    "clips", 
    24, 
    false
];
```

## Common Array methods/properties
### Array Methods
[`push()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push), 
[`unshift()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift), 
[`pop()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop), 
[`shift()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift),
[`slice()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice),
[`splice()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice),
[`join()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join),
[`sort()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort),
[`map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map),
[`includes()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes),
[`reduce()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/Reduce),
[`indexOf()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf),
[`forEach()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
### Array Properties
[`length`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length), 
[`prototype`](https://www.w3schools.com/jsref/jsref_prototype_array.asp), 
[`constructor`](https://www.w3schools.com/jsref/jsref_constructor_array.asp)

## Further reading
- [Array - JavaScript | MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [Array data structure - Wikipedia](https://en.wikipedia.org/wiki/Array_data_structure)
- [Array - JavaScript Info](https://javascript.info/array)
- [JavaScript Array Types - Matthew Horne](https://matthewhorne.me/javascript-array-types/)
- [Array Methods - JavaScript Info](https://javascript.info/array-methods)
