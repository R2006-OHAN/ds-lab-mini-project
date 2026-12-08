
let head = null;

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

function insert() {
    const input = document.getElementById("value");
    if (input.value === "") return;

    const node = new Node(Number(input.value));

    if (!head) {
        head = node;
    } else {
        let current = head;
        while (current.next) current = current.next;
        current.next = node;
    }

    input.value = "";
    render();
    message("Node inserted!");
}

function removeNode() {
    const input = document.getElementById("value");
    if (input.value === "") return;

    const value = Number(input.value);

    if (!head) {
        message("List is empty");
        return;
    }

    if (head.data === value) {
        head = head.next;
    } else {
        let current = head;

        while (current.next && current.next.data !== value) {
            current = current.next;
        }

        if (!current.next) {
            message("Value not found");
            return;
        }

        current.next = current.next.next;
    }

    render();
    message("Node deleted!");
}

function search() {
    const value = Number(document.getElementById("value").value);
    let current = head;
    let position = 1;

    while (current) {
        if (current.data === value) {
            message("Found at position " + position);
            return;
        }
        current = current.next;
        position++;
    }

    message("Value not found");
}

function render() {
    const container = document.getElementById("list");
    container.innerHTML = "";

    let current = head;

    while (current) {
        const div = document.createElement("div");
        div.className = "node";
        div.textContent = current.data;
        container.appendChild(div);

        if (current.next) {
            const arrow = document.createElement("span");
            arrow.className = "arrow";
            arrow.textContent = "→";
            container.appendChild(arrow);
        }

        current = current.next;
    }

    if (head) {
        const end = document.createElement("span");
        end.textContent = "→ NULL";
        container.appendChild(end);
    }
}

function message(text) {
    document.getElementById("message").textContent = text;
}
