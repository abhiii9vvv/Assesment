const apiBaseInput = document.getElementById("apiBase");
const tokenField = document.getElementById("token");
const messages = document.getElementById("messages");
const tasksContainer = document.getElementById("tasks");
const meOutput = document.getElementById("meOutput");

const getApiBase = () => apiBaseInput.value.replace(/\/$/, "");

const setMessage = (msg) => {
  messages.textContent = typeof msg === "string" ? msg : JSON.stringify(msg, null, 2);
};

const setToken = (token) => {
  tokenField.value = token || "";
  localStorage.setItem("authToken", token || "");
};

const getToken = () => localStorage.getItem("authToken") || "";

const request = async (path, options = {}) => {
  const res = await fetch(`${getApiBase()}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {})
    },
    ...options
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw data;
  }
  return data;
};

const renderTasks = (tasks) => {
  tasksContainer.innerHTML = "";
  tasks.forEach((task) => {
    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `
      <strong>${task.title}</strong>
      <div>${task.description || ""}</div>
      <div>Status: ${task.status}</div>
      <div class="task-actions">
        <button data-action="done" data-id="${task._id}">Mark Done</button>
        <button data-action="delete" data-id="${task._id}">Delete</button>
      </div>
    `;
    tasksContainer.appendChild(div);
  });
};

const handleRegister = async () => {
  const body = {
    name: document.getElementById("regName").value,
    email: document.getElementById("regEmail").value,
    password: document.getElementById("regPassword").value,
    role: document.getElementById("regRole").value || "user",
    adminKey: document.getElementById("regAdminKey").value
  };

  const data = await request("/auth/register", {
    method: "POST",
    body: JSON.stringify(body)
  });
  setToken(data.token);
  setMessage(data);
};

const handleLogin = async () => {
  const body = {
    email: document.getElementById("loginEmail").value,
    password: document.getElementById("loginPassword").value
  };

  const data = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify(body)
  });
  setToken(data.token);
  setMessage(data);
};

const handleMe = async () => {
  const data = await request("/auth/me");
  meOutput.textContent = JSON.stringify(data, null, 2);
};

const handleCreateTask = async () => {
  const body = {
    title: document.getElementById("taskTitle").value,
    description: document.getElementById("taskDescription").value,
    status: document.getElementById("taskStatus").value
  };

  const data = await request("/tasks", {
    method: "POST",
    body: JSON.stringify(body)
  });
  setMessage(data);
};

const handleLoadTasks = async () => {
  const data = await request("/tasks");
  renderTasks(data.tasks || []);
  setMessage(data);
};

const handleTaskAction = async (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { action, id } = button.dataset;

  if (action === "delete") {
    const data = await request(`/tasks/${id}`, { method: "DELETE" });
    setMessage(data);
    await handleLoadTasks();
  }

  if (action === "done") {
    const data = await request(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status: "done" })
    });
    setMessage(data);
    await handleLoadTasks();
  }
};

const boot = () => {
  setToken(getToken());

  document.getElementById("registerBtn").addEventListener("click", () => {
    handleRegister().catch(setMessage);
  });
  document.getElementById("loginBtn").addEventListener("click", () => {
    handleLogin().catch(setMessage);
  });
  document.getElementById("meBtn").addEventListener("click", () => {
    handleMe().catch(setMessage);
  });
  document.getElementById("createTaskBtn").addEventListener("click", () => {
    handleCreateTask().catch(setMessage);
  });
  document.getElementById("loadTasksBtn").addEventListener("click", () => {
    handleLoadTasks().catch(setMessage);
  });

  tasksContainer.addEventListener("click", (event) => {
    handleTaskAction(event).catch(setMessage);
  });
};

boot();
