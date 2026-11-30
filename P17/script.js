
// Original Portfolio Array
const projects = [
    { name: "Personal Portfolio", completed: true, hours: 10 },
    { name: "Responsive Website", completed: true, hours: 12 },
    { name: "Animated Card", completed: true, hours: 8 },
    { name: "JavaScript Dashboard", completed: false, hours: 15 }
];

// Display Dashboard Statistics
function updateStats() {
    document.getElementById("totalProjects").textContent =
        projects.length;

    document.getElementById("completedProjects").textContent =
        projects.filter(project => project.completed).length;

    document.getElementById("totalHours").textContent =
        projects.reduce((total, project) => total + project.hours, 0);
}

// Display Projects Using Loop
function displayProjects() {
    let output = "";

    for (const project of projects) {
        output += `
            <div class="project-item">
                <h3>${project.name}</h3>
                <p>Hours: ${project.hours}</p>
                <p class="${project.completed ? "completed" : "pending"}">
                    ${project.completed ? "Completed" : "Pending"}
                </p>
            </div>
        `;
    }

    document.getElementById("projectList").innerHTML = output;
}

// Show All Projects
function showAll() {
    let output = "";

    for (const project of projects) {
        output += `${project.name} - ${project.hours} Hours\n`;
    }

    document.getElementById("result").textContent = output;
}

// Using map()
function showNames() {
    const names = projects.map(project => project.name);

    document.getElementById("result").textContent =
        names.join("\n");
}

// Using filter()
function showCompleted() {
    const completed = projects.filter(project => project.completed);

    document.getElementById("result").textContent =
        completed.map(project => project.name).join("\n");
}

// Using reduce()
function calculateHours() {
    const total = projects.reduce(
        (sum, project) => sum + project.hours, 0
    );

    document.getElementById("result").textContent =
        `Total Project Hours: ${total}`;
}

// Using Spread Operator
function addProject() {
    const newProject = {
        name: "New Web Project",
        completed: false,
        hours: 5
    };

    const updatedProjects = [...projects, newProject];

    document.getElementById("result").textContent =
        updatedProjects.map(project => project.name).join("\n") +
        `\n\nUpdated Array: ${updatedProjects.length} projects` +
        `\nOriginal Array: ${projects.length} projects`;
}

// Display Original Array
function showOriginal() {
    document.getElementById("result").textContent =
        JSON.stringify(projects, null, 2);
}

// Initialize Dashboard
updateStats();
displayProjects();
