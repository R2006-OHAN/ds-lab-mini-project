
let stack = [];

function render() {
    const container = document.getElementById("stack");
    container.innerHTML = "";

    stack.forEach(value => {
        const div = document.createElement("div");
        div.className = "stack-item";
        div.textContent = value;
        container.appendChild(div);
    });
}

function push() {
    const input = document.getElementById("value");
    if (input.value === "") return;

    stack.push(Number(input.value));
    input.value = "";
    render();
    document.getElementById("message").textContent = "Element pushed!";
}

function pop() {
    if (stack.length === 0) {
        alert("Stack Underflow!");
        return;
    }

    const removed = stack.pop();
    render();
    document.getElementById("message").textContent =
        "Popped: " + removed;
}

function peek() {
    document.getElementById("message").textContent =
        stack.length ? "Top: " + stack[stack.length - 1] : "Stack is empty";
}
