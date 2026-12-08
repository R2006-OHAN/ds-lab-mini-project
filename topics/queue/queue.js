
let queue = [];

function render() {
    const container = document.getElementById("queue");
    container.innerHTML = "";

    queue.forEach(value => {
        const div = document.createElement("div");
        div.className = "queue-item";
        div.textContent = value;
        container.appendChild(div);
    });
}

function enqueue() {
    const input = document.getElementById("value");

    if (input.value === "") return;

    queue.push(Number(input.value));
    input.value = "";
    render();

    document.getElementById("message").textContent = "Element enqueued!";
}

function dequeue() {
    if (queue.length === 0) {
        alert("Queue Underflow!");
        return;
    }

    const removed = queue.shift();
    render();

    document.getElementById("message").textContent =
        "Dequeued: " + removed;
}

function front() {
    document.getElementById("message").textContent =
        queue.length ? "Front: " + queue[0] : "Queue is empty";
}
