console.log("Portfolio JavaScript connected successfully!");


// Mobile Hamburger designing part

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});


// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});


// Project data
const projects = [
    {
        title: "To-Do List Application",
        description: "A task management application that helps users organize daily activities, add tasks and track completed tasks.",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://ayushkhadse135-gif.github.io/to-do-list-application/",
        image: "images/todo-app.webp"
    },
    {
        title: "Personal Portfolio Website",
        description: "A responsive personal portfolio website showcasing my introduction, technical skills, projects and contact information.",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://ayushkhadse135-gif.github.io/Ayush-Khadse-portfolio/",
        image: "images/portfolio.webp"
    },
    {
        title: "Distraction-Free YouTube",
        description: "A project focused on creating a cleaner YouTube browsing experience by reducing unnecessary distractions.",
        tags: ["HTML", "CSS"],
        link: "https://ayushkhadse135-gif.github.io/focus-tube-application/",
        image: "images/focustube.webp"
    }
];


// Function to display project cards
function renderProjects(projectList = projects) {
    const projectsContainer = document.querySelector(".projects-container");

    projectsContainer.innerHTML = projectList.map(project => `
        <div class="project-card">
            <img src="${project.image}" alt="${project.title}">

            <div class="project-info">
                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="tech-stack">
                    ${project.tags.join(" | ")}
                </div>

                <a href="${project.link}" target="_blank" class="project-link">
                    View Project
                </a>
            </div>
        </div>
    `).join("");
}

// Display all projects
renderProjects();


// Project filtering
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        const filteredProjects = projects.filter(project => {
            if (selectedFilter === "all") {
                return true;
            }

            if (selectedFilter === "HTML/CSS") {
                return project.tags.includes("HTML") &&
                       project.tags.includes("CSS");
            }

            return project.tags.includes(selectedFilter);
        });

        renderProjects(filteredProjects);

        // Update active button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    });
});