# 2026-12-04 - START 
1. I should start up some sort of application or something in that matter, to initiate a UI in which searching is possible. 
2. Initial thought is to first recreate a sort of "exact text match search" in order to just get that functionality done. 

---

## FUZZ.JS 

### WORDS & MAX RESULTS 
The `words` array holds everything that can be searched through. New words can simply be added to the list if wanted. <br>
`MAX_RESULTS` decides how many results are shown at most. 

``` js 
const words = ["cat", "car", "apple", "banana", 
    "html", "typescript", "claude", "javascript", 
    "sitting", "kitten", "kitchen", "chicken", 
    "mitten", "grape", "pineapple", "orange", 
    "python", "rust", "javascript", "meow"
]; 

const MAX_RESULTS = 5; 
```

### LEVENSHTEIN FUNCTION 
``` js

```

---

### INPUT & RESULTS SHOWCASE 
The input field and the results list are first found by their IDs. 

``` js 
const input = document.getElementById("search");
const resultsList = document.getElementById("results");
```

--- 

#### EVENT LISTENER 

An event listener is added to the input field. The code inside it runs every time something is typed or deleted in the search box.  

```js
input.addEventListener("input", () => {
  // ...
});
```

##### READING THE QUERY 

The `query` variable holds the value of the input. It is trimmed from white spaces before and after the word, and then converted to lowercase. 
The old results are then cleared, so that the new ones can be added. 

```js
const query = input.value.trim().toLowerCase();
resultsList.innerHTML = "";
```

If the query is empty, the function returns early, so no results are shown. 

```js
if (query === "") return;
```

---

#### CALCULATING THE RESULTS 

The words are run through a chain of three array methods, where each step works on the result of the step before: 
- `map` turns each word into an object holding the word and its distance to the query. 
- `sort` orders the objects by distance, smallest first, so the closest matches come first. 
- `slice(0, MAX_RESULTS)` keeps only the first five results

```js
const results = words
  .map((word) => ({ word, distance: levenshtein(query, word.toLowerCase()) }))
  .sort((x, y) => x.distance - y.distance)
  .slice(0, MAX_RESULTS);
```

--- 

#### SHOWING THE RESULTS 
The results are looped through. For each one, an `<li>` element is created that holds the word and its distance, and it is then appended to the results list in the HTML. 

```js
for (const { word, distance } of results) {
  const li = document.createElement("li");
  li.innerHTML = `<span>${word}</span><span class="distance">${distance}</span>`;
  resultsList.appendChild(li);
}
```