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

                <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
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

// GitHub username
const githubUsername = "ayushkhadse135-gif";

// GitHub API URL
const githubApiUrl = `https://api.github.com/users/${githubUsername}/repos`;

// Function to fetch GitHub repositories
async function loadRepos() {

    const reposContainer = document.querySelector("#repos-container");

    try {
        const response = await fetch(githubApiUrl);

        if (!response.ok) {
            throw new Error("Failed to fetch repositories");
        }

        const repos = await response.json();

        // Sort repositories by latest update
        repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

        // Display repository cards
        reposContainer.innerHTML = repos.map(repo => `
    <div class="repo-card">

        <h3>${repo.name}</h3>

        <p>${repo.description || "No description available."}</p>

        <div class="repo-details">
            <span>💻 ${repo.language || "Not specified"}</span>
            <span>⭐ ${repo.stargazers_count}</span>
        </div>

        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
            View Repository →
        </a>

    </div>
`).join("");

    } catch (error) {

        console.error("Error:", error);

        reposContainer.innerHTML =
            "<p>Unable to load repositories. Please try again later.</p>";
    }
}

// Call the function
loadRepos();




// THEME TOGGLE FUNCTIONALITY

const themeToggle = document.querySelector("#theme-toggle");
const body = document.body;

// Check previously saved theme
const savedTheme = localStorage.getItem("theme");

// Apply saved theme when page loads
if (savedTheme === "light") {
    body.classList.add("light");
    themeToggle.textContent = "🌙 Dark Mode";
} else {
    body.classList.remove("light");
    themeToggle.textContent = "☀️ Light Mode";
}

// Switch theme when button is clicked
themeToggle.addEventListener("click", () => {

    body.classList.toggle("light");

    if (body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    }

});





// CONTACT FORM VALIDATION

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const successMessage = document.querySelector("#form-success");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    } else if (message.length < 20) {
        messageError.textContent = "Message must be at least 20 characters.";
        isValid = false;
    }

    if (!isValid) return;

    try {
        const response = await fetch("https://ayush-portfolio-backend-5yuy.onrender.com/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        if (response.ok) {
            successMessage.textContent = result.message;
            contactForm.reset();
        } else {
            successMessage.textContent = result.message || "Something went wrong.";
        }

    } catch (error) {
        console.error("Contact form error:", error);

        successMessage.textContent =
            "Unable to connect to the server. Please try again later.";
    }
});