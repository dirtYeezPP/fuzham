const words = ["cat", "car", "apple", "banana",
    "html", "typescript", "claude", "javascript",
    "sitting", "kitten", "kitchen", "chicken",
    "mitten", "grape", "pineapple", "orange",
    "python", "rust", "javascript", "meow"
];

const MAX_RESULTS = 5;

function levenshtein(a, b) {
    
}

const input = document.getElementById("search");
const results = document.getElementById("results");

input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    results.innerHTML = "";

    if (query == "") return;

    const results = words
        .map((word) => ({ word, distance: levenshtein(query, word.toLowerCase()) }))
        .sort((x, y) => x.distance - y.distance)
        .slice(0, MAX_RESULTS);

    for (const { word, distance } of results) {
        const li = document.createElement("li");
        li.innerHTML = `<span>${word}</span><span class="distance">${distance}</span>`;
        results.appendChild(li);
    }
}); 