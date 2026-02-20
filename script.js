

let projects = JSON.parse(localStorage.getItem("projects")) || [];
let totalTasks = 0;
let completedTasks = 0;

const projectList = document.getElementById("projectList");

function updateStats() {
  document.getElementById("totalProjects").textContent = projects.length;
  document.getElementById("totalTasks").textContent = totalTasks;
  document.getElementById("completedTasks").textContent = completedTasks;
}

function renderProjects() {
  projectList.innerHTML = "";
  projects.forEach((project, index) => {
    const div = document.createElement("div");
    div.className = "project-item";
    div.innerHTML = `
      <span>${project.name}</span>
      <button onclick="completeProject(${index})">Complete</button>
    `;
    projectList.appendChild(div);
  });
  updateStats();
}

function addProject() {
  const name = prompt("Enter project name:");
  if (!name) return;

  projects.push({ name });
  totalTasks += 5; // demo task count
  localStorage.setItem("projects", JSON.stringify(projects));
  renderProjects();
}

function completeProject(index) {
  completedTasks += 5; // demo
  projects.splice(index, 1);
  localStorage.setItem("projects", JSON.stringify(projects));
  renderProjects();
}

renderProjects();