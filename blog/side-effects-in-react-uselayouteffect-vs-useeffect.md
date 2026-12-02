---
title: "Side Effects in React: useLayoutEffect vs useEffect"
slug: "side-effects-in-react-uselayouteffect-vs-useeffect"
publishedAt: "2025-02-19T03:07:41.538Z"
brief: "React’s data flow process is straightforward—it breaks down the user interface into components, builds a tree of elements, and updates the DOM when components change. Explore how to handle side effects using useLayoutEffect and compare it with useEffect."
coverImage: "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/side-effects-in-react-uselayouteffect-vs-useeffect/cover.jpg"
tags:
  - "React"
  - "useEffect"
  - "useLayoutEffect"
  - "General Programming"
readTimeInMinutes: 4
canonicalUrl: "https://www.memberstack.com/blog/uselayouteffect-vs-useeffect"
sourceUrl: "https://dpkreativ.hashnode.dev/side-effects-in-react-uselayouteffect-vs-useeffect"
---

React’s data flow process is straightforward—it breaks down the user interface into components, builds a tree of elements, and updates the DOM when components change. However, some operations, such as interacting with an API, fall outside this flow. These operations are called **side effects**.

A side effect is any observable change that occurs after a function runs, apart from its return value. Common side effects include network requests, data fetching, and manual DOM manipulations.

In this article, we will explore how to handle side effects in React using `useLayoutEffect` and compare it with `useEffect`.

## **Prerequisites**

To follow along, you should have:

* A good understanding of **functional programming** with JavaScript and React.
    
* Experience using the `useEffect` hook.
    

---

## **What is** `useLayoutEffect`?

According to React’s [official documentation](https://reactjs.org/docs/hooks-reference.html#uselayouteffect):

> The signature is identical to `useEffect`, but it fires synchronously after all DOM mutations.

### **Understanding** `useEffect`

Here’s the function signature of `useEffect`:

```javascript
useEffect(
  // callback function,
  [ /* dependencies */ ]
);
```

`useEffect` takes two arguments:

1. A **callback function** containing the side effect logic.
    
2. A **dependencies array**, which triggers the callback when any listed variable changes. If the array is empty (`[]`), the effect runs only once when the component mounts.
    

### **Understanding** `useLayoutEffect`

The function signature for `useLayoutEffect` is identical:

```javascript
useLayoutEffect(
  // callback function,
  [ /* dependencies */ ]
);
```

The difference lies in *when* they execute.

---

## `useLayoutEffect` vs `useEffect` – The Difference

Both hooks share the same syntax and can often be used interchangeably, but there is one key difference: **execution timing**.

### **Execution Flow of** `useEffect`

![](https://cdn.prod.website-files.com/5c2a9a234fdbba7439c48fa4/623af8f5a99966cfac893201_D5VxN4v0TjI1ekWLxF6uqz_wywYl-cV_sOkoHJe4z_rDk_jdkhoLB42QJ4YwZo0oVFkqOPg-JdRToiedI2k8zAjvKB99Mp4j2CN0Slmkj2E4L0hD29AE6ONMq--TwLT2YaeMCCxF.png)

When a user triggers a re-render (e.g., by updating state or props), React updates the screen first, then runs the `useEffect` callback asynchronously **after** the DOM updates.

### **Execution Flow of** `useLayoutEffect`

![](https://cdn.prod.website-files.com/5c2a9a234fdbba7439c48fa4/623af8f52a09b47eded309dd_wVycD4mtvUUnB03LtamQvK1Z7SMFegC-GY_3V5CTTiYxWOxexfubUmzbSNYvVcyr5ryxIB4jp6kRL_gUGln8Otj-KYJN0P1YrpRzw1n89nfyzJhL_0t-Mm2eDGM9tmB0z14kSXU8.png)

In contrast, `useLayoutEffect` runs **synchronously before the DOM updates**.

Let's illustrate this with an example:

```javascript
const Comparison = () => {
  // with useEffect
  useEffect(() => {
    console.log('This is useEffect');
  }, []);

  // with useLayoutEffect
  useLayoutEffect(() => {
    console.log('This is useLayoutEffect');
  }, []);

  return <div>Comparison</div>;
};

export default Comparison;
```

### **What Happens in the Console?**

![](https://cdn.prod.website-files.com/5c2a9a234fdbba7439c48fa4/623af93b2a09b46dfcd3439f_4O8-l4HIW3mGn0x0Rzg_4cyU8WydaWudaQnOU_lUst7Mi5Woqt2NCj_BYeaglbQv378ueWUv5Im0pYfeqAmCiFJ_FHp15WNhlWXqOx-jdhpRT9tBGG5acT-wJe-d5CEGRMFSGvmC.png)

* Since `useLayoutEffect` runs **before** the DOM updates, it logs **first**.
    
* After the DOM updates, `useEffect` runs asynchronously and logs **second**.
    

---

## **When to Use** `useLayoutEffect`

Most of the time, `useEffect` is preferred because it executes after the DOM updates, reducing performance bottlenecks. However, in some cases, `useLayoutEffect` is necessary, especially when dealing with **DOM measurements or visual updates**.

### **Example: Rendering a Rectangle with** `useEffect`

```javascript
import React, { useEffect, useRef, useState } from 'react';

const RenderRectangle = () => {
  const [display, setDisplay] = useState(false);
  const rectangle = useRef();
  
  useEffect(() => {
    if (rectangle.current == null) return;
    rectangle.current.style.backgroundColor = 'green';
    rectangle.current.style.marginTop = '20px';
  }, [display]);
  
  return (
    <div>
      <h1>useEffect - Render Rectangle</h1>
      <button
        style={{ width: 100, height: 40, borderRadius: 5 }}
        onClick={() => setDisplay(!display)}
      >
        {display ? 'Hide' : 'Show'}
      </button>
      {/* Rectangle */}
      {display && (
        <div
          style={{ width: 100, height: 50, backgroundColor: 'red' }}
          ref={rectangle}
        ></div>
      )}
    </div>
  );
};

export default RenderRectangle;
```

### **Behavior in the Browser**

When the button is clicked:

![](https://cdn.prod.website-files.com/5c2a9a234fdbba7439c48fa4/623af9a336be849ef4d87aae_P9OnogSiUP2X2SABazBG-QHTKhsFSvJULUhsRWZUPJ7MMnalCE42mDZdOUZDvjKTGd2GUnThiG3Wx-lsvSd7Kq6jWOhIWlpQM7OHkySm6V9WHnWQMeTepod7KQ6lLlminwnZYMw8.gif)

1. The **rectangle appears in red** (its initial color).
    
2. After the render, `useEffect` updates it to **green** and adds a **top margin**.
    
3. This creates a **visual flicker**, as the color change happens after rendering.
    

### **Fixing the Flicker with** `useLayoutEffect`

```javascript
import React, { useLayoutEffect, useRef, useState } from 'react';

const RenderRectangle = () => {
  const [display, setDisplay] = useState(false);
  const rectangle = useRef();

  useLayoutEffect(() => {
    if (rectangle.current == null) return;
    rectangle.current.style.backgroundColor = 'green';
    rectangle.current.style.marginTop = '20px';
  }, [display]);

  return (
    <div style={{ width: '100%', maxWidth: '800px', margin: 'auto' }}>
      <h1>useLayoutEffect - Render Rectangle</h1>
      <button
        style={{ width: 100, height: 40, borderRadius: 5 }}
        onClick={() => setDisplay(!display)}
      >
        {display ? 'Hide' : 'Show'}
      </button>
      {/* Rectangle */}
      {display && (
        <div
          style={{ width: 100, height: 50, backgroundColor: 'red' }}
          ref={rectangle}
        ></div>
      )}
    </div>
  );
};

export default RenderRectangle;
```

### **Behavior After Using** `useLayoutEffect`

![](https://cdn.prod.website-files.com/5c2a9a234fdbba7439c48fa4/623af9d8844ec9172ea303f4_GXYyJHntBY-TwccEC-z0YWQs5KZFa3R81xJbA97ASaVsl3x4JQeapNmrksC_FTmd7IFgKqrhPeNHjAJhxzXa8MFFtcTjjklAPEeiYJ6ANE9vH_D-LVPbvTMochmNWBLCoX_OJiBj.gif)

* Since `useLayoutEffect` runs **before the DOM updates**, the rectangle is immediately **green** with the correct margin.
    
* There is **no flicker** or transition glitch.
    

---

## **Conclusion**

In this article, we explored:

* How `useLayoutEffect` differs from `useEffect`.
    
* When to use `useLayoutEffect` for smoother DOM updates.
    
* How to avoid UI glitches by choosing the right hook for the job.
    

For most cases, **stick with** `useEffect`, as it ensures a non-blocking UI. However, when working with **DOM measurements or layout-dependent styles**, `useLayoutEffect` provides a better user experience.

Want to try the examples in action? Check out the **CodeSandbox demo** [here](https://codesandbox.io/embed/uselayouteffect-fenjtg?fontsize=14&hidenavigation=1&theme=dark)! 🚀
