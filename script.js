const taskForm = document.querySelector(".task-form");
const taskInput = document.querySelector(".task-form input");
const categorySelect = document.querySelector(".task-form select");
const taskList = document.querySelector(".task-list");
const searchInput = document.querySelector(".filter-section input");
const filterSelect = document.querySelector(".filter-section select");
const toggleBtn = document.querySelector(".toggle-btn");
const body = document.body;

const totalCount = document.querySelectorAll(".stat-card p")[0];
const completedCount = document.querySelectorAll(".stat-card p")[1];
const pendingCount = document.querySelectorAll(".stat-card p")[2];

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

loadTasks();

taskForm.addEventListener("submit", function(e){
  e.preventDefault();

  const title = taskInput.value.trim();
  const category = categorySelect.value;

  if(!title || category === "Select Category") return;

  const task = {
    id: Date.now(),
    title,
    category,
    status: "pending"
  };

  tasks.push(task);
  saveTasks();
  createTaskCard(task);

  taskInput.value = "";
  categorySelect.selectedIndex = 0;

  updateCounters();
});

function createTaskCard(task) {
  const card = document.createElement("div");
  card.classList.add("task-card");

  card.setAttribute("data-id",task.id);
  card.setAttribute("data-status",task.status);
  card.setAttribute("data-category",task.category);
  if(task.status === "completed"){
    card.classList.add("completed");
  }
  const info = document.createElement("div");
  info.classList.add("task-info");

  const title = document.createElement("h3");
  title.append(document.createTextNode(task.title));

  const category = document.createElement("p");
  category.append(document.createTextNode(`Category: ${task.category}`));

  info.append(title);
  info.append(category);

  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  actions.innerHTML = `
    <button class="edit">Edit</button>
    <button class="complete">Complete</button>
    <button class="delete">Delete</button>
  `;

  card.append(info,actions);

  taskList.prepend(card);
}

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
  taskList.innerHTML = "";

  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    const card = document.createElement("div");
    card.classList.add("task-card");

    card.dataset.id = task.id;
    card.dataset.status = task.status;
    card.dataset.category = task.category;

    if(task.status === "completed"){
      card.classList.add("completed");
    }
    card.innerHTML = `
      <div class="task-info">
        <h3>${task.title}</h3>
        <p>Category:${task.category}</p>
      </div>
      <div class="task-actions">
        <button class="edit">Edit</button>
        <button class="complete">Complete</button>
        <button class="delete">Delete</button>
      </div>
    `;

    fragment.append(card);
  });

  taskList.append(fragment);
  updateCounters();
}
taskList.addEventListener("click",function(e){
  const card = e.target.closest(".task-card");
  if(!card) return;

  const id = Number(card.dataset.id);

  if(e.target.classList.contains("delete")){
    card.remove();
    tasks = tasks.filter((task) => task.id !== id);
  }

  if(e.target.classList.contains("complete")){
    card.classList.toggle("completed");

    const task = tasks.find((task) => task.id === id);

    if(task.status === "pending"){
      task.status = "completed";
      card.setAttribute("data-status", "completed");
    } else {
      task.status = "pending";
      card.setAttribute("data-status", "pending");
    }
  }

  if(e.target.classList.contains("edit")){
    const oldTitle = card.querySelector("h3");
    const newValue = prompt("Edit task", oldTitle.textContent);

    if(newValue){
      const newTitle = document.createElement("h3");
      newTitle.textContent = newValue;

      oldTitle.replaceWith(newTitle); // replaceWith used

      const task = tasks.find((task) => task.id === id);
      task.title = newValue;
    }
  }

  saveTasks();
  updateCounters();
});

function updateCounters(){
  totalCount.textContent = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  completedCount.textContent = completed;
  pendingCount.textContent = tasks.length - completed;
}

searchInput.addEventListener("input", function(){
  const value = this.value.toLowerCase();
  const cards = document.querySelectorAll(".task-card");

  cards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();

    card.style.display = title.includes(value) ? "flex" : "none";
  });
});

filterSelect.addEventListener("change", function(){
  const value = this.value.toLowerCase();
  const cards = document.querySelectorAll(".task-card");

  cards.forEach((card) => {
    const category = card.dataset.category.toLowerCase();

    if (value === "all" || category === value) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
});

toggleBtn.addEventListener("click", function(){
  body.classList.toggle("dark");

  if(body.classList.contains("dark")){
    body.dataset.theme = "dark";
    body.setAttribute("data-theme", "dark");
  }else{
    body.dataset.theme = "light";
    body.setAttribute("data-theme", "light");
  }
});

console.log(taskInput.hasAttribute("placeholder"));
console.log(taskInput.getAttribute("placeholder"));

taskInput.setAttribute("maxlength", "50");

const demoText = document.createElement("p");
demoText.textContent = "Task Section Started";

taskList.before(demoText);

const demoEnd = document.createElement("p");
demoEnd.textContent = "Task Section Ended";

taskList.after(demoEnd);

const grandparent = document.querySelector(".grandparent");
const parent = document.querySelector(".parent");
const child = document.querySelector(".child-btn");

grandparent.addEventListener(
  "click",
  () => console.log("Grandparent Capture"),
  true
);

parent.addEventListener(
  "click",
  () => console.log("Parent Capture"),
  true
);

child.addEventListener(
  "click",
  () => console.log("Child Capture"),
  true
);

grandparent.addEventListener("click", () =>
  console.log("Grandparent Bubble")
);

parent.addEventListener("click", () =>
  console.log("Parent Bubble")
);

child.addEventListener("click", () =>
  console.log("Child Bubble")
);