// let tasks = [];

// const input = document.getElementById("input");

// const btn = document.getElementById("btn");

// const taskList = document.getElementById("taskList");

// btn.addEventListener("click", () => {
//     const task = input.value;

//     if (task === "") {
//         return;
//     }

//     tasks.push(task);

//     localStorage.setItem("tasks", JSON.stringify(tasks));

//     const li = document.createElement("li");

//     li.textContent = task;

//     const deletebtn = document.createElement("button");

//     deletebtn.textContent = "Delete";

//     deletebtn.addEventListener("click", () => {
//         li.remove();
//         localStorage.removeItem("tasks", JSON.stringify(tasks));
//     })

//     li.appendChild(deletebtn);

//     taskList.appendChild(li);

//     input.value = "";
// })

// let tasks = [];

// const btn = document.querySelector("#btn");

// const input = document.querySelector("#input");

// const taskList = document.querySelector("#taskList");

// const total = document.querySelector(".total");

// const completed = document.querySelector(".completed");

// const pending = document.querySelector(".pending");

// const savedTasks = () => {
//   return JSON.parse(localStorage.getItem("tasks"));
//   //  localStorage.setItem("tasks", JSON.stringify(tasks));
// };

// const saved = savedTasks();

// if (saved) {
//   tasks = saved;
// }

// const updateCount = () => {
//   const totalTasks = tasks.length;

//   const completedTasks = tasks.filter((task) => task.completed).length;

//   const pendingTasks = tasks.filter((task) => task.completed === false).length;

//   total.textContent = totalTasks;

//   completed.textContent = completedTasks;

//   pending.textContent = pendingTasks;
// };

// const renderTasks = () => {
//   const li = document.createElement("li");

//   const checkbox = document.createElement("input");

//   checkbox.type = "checkbox";

//   li.appendChild(checkbox);

//   const text = document.createElement("span");

//   text.textContent = task;

//   checkbox.addEventListener("change", () => {
//     task.completed = checkbox.checked;
//     localStorage.setItem("tasks", JSON.stringify("tasks"));
//     if (checkbox.checked) {
//       text.style.textDecoration = "line-through";
//     } else {
//       text.style.textDecoration = "none";
//     }
//   });

//   li.appendChild(text);

//   const deletebtn = document.createElement("button");

//   deletebtn.textContent = "Delete";

//   deletebtn.addEventListener("click", () => {
//     tasks.splice(index, 1);
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//   });

//   li.appendChild(deletebtn);

//   taskList.appendChild(li);

//   input.value = "";
// };

// btn.addEventListener("click", () => {
//   const task = input.value;

//   if (task.trim() === "") {
//     return;
//   }

//   tasks.push({
//     text: task,
//     completed: false,
//   });

//   localStorage.setItem("tasks", JSON.stringify(tasks));
// });

let tasks = [];

const btn = document.querySelector("#btn");
const input = document.querySelector("#input");
const taskList = document.querySelector("#taskList");

const total = document.querySelector(".total");
const completed = document.querySelector(".completed");
const pending = document.querySelector(".pending");

// Get tasks from localStorage
const savedTasks = () => {
  return JSON.parse(localStorage.getItem("tasks")) || [];
};

tasks = savedTasks();

// Update counters
const updateCount = () => {
  total.textContent = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  completed.textContent = completedTasks;

  pending.textContent = tasks.length - completedTasks;
};

// Display tasks
const renderTasks = () => {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;

      localStorage.setItem("tasks", JSON.stringify(tasks));

      updateCount();
    });

    // Task text
    const text = document.createElement("span");

    text.textContent = task.text;

    if (task.completed) {
      text.style.textDecoration = "line-through";
    }

    checkbox.addEventListener("change", () => {
      text.style.textDecoration = checkbox.checked ? "line-through" : "none";
    });

    // Delete button
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);

      localStorage.setItem("tasks", JSON.stringify(tasks));

      renderTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  updateCount();
};

// Add task
btn.addEventListener("click", () => {
  const taskValue = input.value.trim();

  if (taskValue === "") {
    return;
  }

  tasks.push({
    text: taskValue,
    completed: false,
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";

  renderTasks();
});

// Show saved tasks when page loads
renderTasks();
