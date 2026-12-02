---
title: "JS Capsules: Sets"
slug: "js-capsules-sets"
publishedAt: "2022-09-23T02:33:19.266Z"
brief: "A Set is a collection of unique values. The emphasis on unique is because a Set cannot store the same data more than once. It stores each piece of data as…"
coverImage: "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/js-capsules-sets/cover.png"
tags:
  - "2Articles1Week"
  - "General Programming"
  - "JavaScript"
readTimeInMinutes: 3
canonicalUrl: "https://dpkreativ.hashnode.dev/js-capsules-sets"
sourceUrl: "https://dpkreativ.hashnode.dev/js-capsules-sets"
---

## Introduction

A `Set` is a collection of **unique** values. The emphasis on _unique_ is because a `Set` cannot store the same data more than once. It stores each piece of data as a unique key with an inherent value of `true`.

It was introduced in JavaScript ES6 and can store primitive data types and objects.

## Syntax

```jsx
new Set(x);
// -> where x is an iterable i.e.: a string or an array
// -> if there is no 'x', it starts as an empty Set
```

One use case for `Set` is storing user ids. To illustrate:

```jsx
const userIDs = new Set();

const ab001c = { firstName: 'Mark', lastName: 'Cuban' };
const ab002c = { firstName: 'Jeff', lastName: 'Bezos' };
const ab003c = { firstName: 'Bill', lastName: 'Gates' };

userIDs.add(ab001c); // adds ab001c to the Set
userIDs.add(ab002c); // adds ab002c to the Set
userIDs.add(ab003c); // adds ab003c to the Set
userIDs.add(ab001c); // will not add ab001c to the Set, because it already exists
```

Here, you created a new `Set` object for `userIDs` and added some user ids to it. If a user id already exists in the set, it will not be re-added.

## Properties and Methods

### Properties

`Set.prototype.size`: This property returns the number of values in a given set.

For instance:

```jsx
console.log(userIDs.size);
// 3
```

### Methods

`Set.prototype.add()`: Adds data to your set. If the data already exists, it does not add it.

```jsx
const ab004c = { firstName: 'Warren', lastName: 'Buffet' };

userIDs.add(ab004c); // Adds ab004c to userIDs
```

`Set.prototype.delete()`: Removes data from your set. If the data does not exist, nothing gets deleted.

```jsx
userIDs.delete(ab001c); // Deletes ab001c from userIDs

userIDs.delete(ab005c); // ab005c does not exist, so nothing gets deleted
```

`Set.prototype.has()`: Checks if the specified data exists in your set and returns a boolean.

```jsx
userIDs.has(ab003c); // returns true because ab003c exists

userIDs.has(ab001c); // returns false because ab001c no longer exists
```

`Set.prototype.entries()`: Returns an `Iterator` object with data from your set in `[value, value]` pairs.

```jsx
userIDs.entries();

/*
 [Set Entries] {
  [
    { firstName: 'Jeff', lastName: 'Bezos' },
    { firstName: 'Jeff', lastName: 'Bezos' }
  ],
  [
    { firstName: 'Bill', lastName: 'Gates' },
    { firstName: 'Bill', lastName: 'Gates' }
  ],
  [
    { firstName: 'Warren', lastName: 'Buffet' },
    { firstName: 'Warren', lastName: 'Buffet' }
  ]
}
 */
```

`Set.prototype.values()`: Returns an `Iterator` object with all the values in your set.

```jsx
userIDs.values();

/*
[Set Iterator] {
  { firstName: 'Jeff', lastName: 'Bezos' },
  { firstName: 'Bill', lastName: 'Gates' },
  { firstName: 'Warren', lastName: 'Buffet' }
}
*/
```

`Set.prototype.keys()`: Returns an `Iterator` object with all the values in your set, same as `Set.prototype.values()`.

`Set.prototype.forEach()`: Executes a callback function on each value in your set.

```jsx
userIDs.forEach((x) => console.log(x));

// logs each value in userIDs to your console
```

`Set.prototype.clear()`: Deletes all values from a set.

```jsx
userIDs.clear();

console.log(userIDs); // Set(0) {}
```

## Conclusion

This article taught you about JavaScript’s `Set` object and how to work with it. To learn more about `Set`, check out these resources below.

## Resources

- [The Set JavaScript Data Structure (flaviocopes.com)](https://flaviocopes.com/javascript-data-structures-set/)
- [Set - JavaScript | MDN (mozilla.org)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [Sets in JavaScript - GeeksforGeeks](https://www.geeksforgeeks.org/sets-in-javascript/)
- [JavaScript Program to Illustrate Different Set Operations (programiz.com)](https://www.programiz.com/javascript/examples/set-operations)
