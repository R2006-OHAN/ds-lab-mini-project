
let root = null;

class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

function height(node) {
    return node ? node.height : 0;
}

function updateHeight(node) {
    node.height = 1 + Math.max(
        height(node.left),
        height(node.right)
    );
}

function balance(node) {
    return node
        ? height(node.left) - height(node.right)
        : 0;
}

function rotateRight(y) {
    const x = y.left;
    const temp = x.right;

    x.right = y;
    y.left = temp;

    updateHeight(y);
    updateHeight(x);

    return x;
}

function rotateLeft(x) {
    const y = x.right;
    const temp = y.left;

    y.left = x;
    x.right = temp;

    updateHeight(x);
    updateHeight(y);

    return y;
}

function add(node, value) {
    if (!node) return new Node(value);

    if (value < node.value) {
        node.left = add(node.left, value);
    } else if (value > node.value) {
        node.right = add(node.right, value);
    } else {
        return node;
    }

    updateHeight(node);

    const bf = balance(node);

    // Left Left
    if (bf > 1 && value < node.left.value) {
        return rotateRight(node);
    }

    // Right Right
    if (bf < -1 && value > node.right.value) {
        return rotateLeft(node);
    }

    // Left Right
    if (bf > 1 && value > node.left.value) {
        node.left = rotateLeft(node.left);
        return rotateRight(node);
    }

    // Right Left
    if (bf < -1 && value < node.right.value) {
        node.right = rotateRight(node.right);
        return rotateLeft(node);
    }

    return node;
}

function insert() {
    const input = document.getElementById("value");
    if (input.value === "") return;

    const value = Number(input.value);
    root = add(root, value);

    input.value = "";
    render();
    message("Inserted " + value + " and balanced the tree.");
}

function minimum(node) {
    while (node.left) node = node.left;
    return node;
}

function remove(node, value) {
    if (!node) return null;

    if (value < node.value) {
        node.left = remove(node.left, value);
    } else if (value > node.value) {
        node.right = remove(node.right, value);
    } else {
        if (!node.left || !node.right) {
            node = node.left || node.right;
        } else {
            const successor = minimum(node.right);
            node.value = successor.value;
            node.right = remove(node.right, successor.value);
        }
    }

    if (!node) return null;

    updateHeight(node);

    const bf = balance(node);

    // Left Left
    if (bf > 1 && balance(node.left) >= 0) {
        return rotateRight(node);
    }

    // Left Right
    if (bf > 1 && balance(node.left) < 0) {
        node.left = rotateLeft(node.left);
        return rotateRight(node);
    }

    // Right Right
    if (bf < -1 && balance(node.right) <= 0) {
        return rotateLeft(node);
    }

    // Right Left
    if (bf < -1 && balance(node.right) > 0) {
        node.right = rotateRight(node.right);
        return rotateLeft(node);
    }

    return node;
}

function removeNode() {
    const input = document.getElementById("value");
    if (input.value === "") return;

    const value = Number(input.value);

    if (!find(root, value)) {
        message("Value not found!");
        return;
    }

    root = remove(root, value);
    input.value = "";
    render();
    message("Deleted " + value + " and rebalanced the tree.");
}

function find(node, value) {
    if (!node) return false;
    if (node.value === value) return true;

    return value < node.value
        ? find(node.left, value)
        : find(node.right, value);
}

function search() {
    const value = Number(document.getElementById("value").value);
    message(find(root, value) ? "Value found!" : "Value not found!");
}

function inorder(node, result = []) {
    if (!node) return result;

    inorder(node.left, result);
    result.push(node.value);
    inorder(node.right, result);

    return result;
}

function showInorder() {
    message("Sorted: " + inorder(root).join(" → "));
}

function render() {
    const container = document.getElementById("tree");
    container.innerHTML = "";

    if (!root) return;

    const queue = [root];

    while (queue.length) {
        const node = queue.shift();

        const div = document.createElement("div");
        div.className = "tree-node";
        div.textContent =
            node.value + " (BF: " + balance(node) + ")";

        container.appendChild(div);

        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
}

function message(text) {
    document.getElementById("message").textContent = text;
}

render();
