
const topics = [
    ["Stack", "stack"],
    ["Queue", "queue"],
    ["Linked List", "linked-list"],
    ["Circular Linked List", "circular-linked-list"],
    ["Tower of Hanoi", "tower-of-hanoi"],
    ["Sparse Matrix", "sparse-matrix"],
    ["Binary Tree", "binary-tree"],
    ["Binary Search Tree", "binary-search-tree"],
    ["Tree Traversal", "tree-traversal"],
    ["AVL Tree", "avl-tree"]
];

const container = document.getElementById("topics");

container.innerHTML = topics.map(([name, folder]) => `
    <div class="topic-card">
        <h3>${name}</h3>
        <p>Learn ${name} with interactive examples.</p>
        <a href="topics/${folder}/index.html">Explore</a>
    </div>
`).join("");
