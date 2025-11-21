const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

function addTask() {
  const text = input.value.trim();
  if (text === "") return;
  const li = document.createElement("li");
  li.className = "task";
  const span = document.createElement("span");
  span.textContent = text;
  span.addEventListener("click", () => {
    span.style.textDecoration =
      span.style.textDecoration === "line-through" ? "none" : "line-through";
  });
  const del = document.createElement("button");
  del.className = "delete";
  del.textContent = "Delete";
  del.addEventListener("click", () => li.remove());
  li.appendChild(span);
  li.appendChild(del);
  list.appendChild(li);
  input.value = "";
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
