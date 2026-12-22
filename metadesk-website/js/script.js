// ---------------- HIRE FREELANCER ----------------
function hireFreelancer(name, domain) {

    let projects = JSON.parse(localStorage.getItem("projects")) || [];

    const newProject = {
        id: Date.now(),
        freelancer: name,
        domain: domain
    };

    projects.push(newProject);

    localStorage.setItem("projects", JSON.stringify(projects));

    // store active project to open
    localStorage.setItem("activeProject", JSON.stringify(newProject));

    window.location.href = "workspace.html";
}


// ---------------- LOAD DASHBOARD PROJECTS ----------------
window.onload = function () {

    const projectList = document.getElementById("projectList");

    if (projectList) {
        const projects = JSON.parse(localStorage.getItem("projects")) || [];

        if (projects.length === 0) {
            projectList.innerHTML = "<p>No projects yet. Hire a freelancer!</p>";
            return;
        }

        projects.forEach(project => {

            const div = document.createElement("div");
            div.className = "card";

            div.innerHTML = `
                <h3>${project.domain}</h3>
                <p>Freelancer: ${project.freelancer}</p>
                <button onclick="openWorkspace(${project.id})">Open Workspace</button>
            `;

            projectList.appendChild(div);
        });
    }

    // LOAD ACTIVE WORKSPACE
    const data = localStorage.getItem("activeProject");

    if (data) {
        const project = JSON.parse(data);

        const title = document.getElementById("projectTitle");
        const freelancer = document.getElementById("freelancerName");
        const domain = document.getElementById("projectDomain");

        if (title) title.innerText = project.domain + " Workspace";
        if (freelancer) freelancer.innerText = "Freelancer: " + project.freelancer;
        if (domain) domain.innerText = "Domain: " + project.domain;
    }
};


// ---------------- OPEN EXISTING WORKSPACE ----------------
function openWorkspace(id) {

    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    const project = projects.find(p => p.id === id);

    localStorage.setItem("activeProject", JSON.stringify(project));

    window.location.href = "workspace.html";
}


// ---------------- SIDEBAR SWITCH ----------------
function showSection(sectionId) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(sectionId).classList.add("active");
}
// Category chip selection
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", function () {

        document.querySelectorAll(".filter-btn")
            .forEach(b => b.classList.remove("active"));

        this.classList.add("active");
    });
});