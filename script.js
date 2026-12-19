const API = "http://localhost:3000/api/tasks";
const input = document.querySelector("#newtask input");
const push = document.querySelector("#push");
const container = document.querySelector("#tasks");

async function request(url, method = "GET", body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body && { body: JSON.stringify(body) }),
  });

  const data = await res.json();

  if (!res.ok || data.success === false) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

async function loadTasks() {
  try {
    const { data } = await request(API);
    container.innerHTML = "";

    data.forEach((task) => {
      const div = document.createElement("div");
      div.className = `task ${task.completed ? "completed" : ""}`;

      div.innerHTML = `
        <span>${task.title}</span>
        <button class="delete">🗑️</button>
      `;

      div.querySelector("span").onclick = async () => {
        try {
          await request(`${API}/${task._id}`, "PUT", {
            completed: !task.completed,
          });
          loadTasks();
        } catch (err) {
          alert(err.message);
        }
      };

      div.querySelector(".delete").onclick = async () => {
        try {
          await request(`${API}/${task._id}`, "DELETE");
          loadTasks();
        } catch (err) {
          alert(err.message);
        }
      };

      container.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
}

async function addTask() {
  const title = input.value.trim();

  if (!title) return alert("Please enter a task");

  try {
    await request(API, "POST", { title, completed: false });
    input.value = "";
    loadTasks();
  } catch (err) {
    alert(err.message);
  }
}

push.onclick = addTask;

input.onkeydown = (e) => {
  if (e.key === "Enter") addTask();
};

loadTasks();
