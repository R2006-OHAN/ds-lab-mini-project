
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
        node.next = head;
    } else {
        let current = head;
        while (current.next !== head) {
            current = current.next;
        }
        current.next = node;
        node.next = head;
    }

    input.value = "";
    render();
    message("Node inserted!");
}

function removeNode() {
    const value = Number(document.getElementById("value").value);

    if (!head) {
        message("List is empty");
        return;
    }

    if (head.data === value) {
        if (head.next === head) {
            head = null;
        } else {
            let last = head;
            while (last.next !== head) last = last.next;

            head = head.next;
            last.next = head;
        }
    } else {
        let current = head;

        while (current.next !== head && current.next.data !== value) {
            current = current.next;
        }

        if (current.next === head) {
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

    if (!head) {
        message("List is empty");
        return;
    }

    let current = head;
    let position = 1;

    do {
        if (current.data === value) {
            message("Found at position " + position);
            return;
        }
        current = current.next;
        position++;
    } while (current !== head);

    message("Value not found");
}

function render() {
    const container = document.getElementById("list");
    container.innerHTML = "";

    if (!head) return;

    let current = head;

    do {
        const div = document.createElement("div");
        div.className = "node";
        div.textContent = current.data;
        container.appendChild(div);

        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.textContent = "→";
        container.appendChild(arrow);

        current = current.next;
    } while (current !== head);

    const back = document.createElement("b");
    back.textContent = "HEAD";
    container.appendChild(back);
}

function message(text) {
    document.getElementById("message").textContent = text;
}
