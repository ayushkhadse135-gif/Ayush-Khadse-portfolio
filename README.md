# 🌐 Personal Portfolio Website

**Live Website:** [View My Portfolio](https://ayushkhadse135-gif.github.io/Ayush-Khadse-portfolio/)

A modern, responsive personal portfolio website built using HTML5, CSS3, and JavaScript to showcase my profile, technical skills, projects, GitHub repositories, and contact information.

## 👨‍💻 About Me

Hi! I'm Ayush Khadse, a Third-Year Computer Engineering student.

I am interested in Full Stack Development, Data Structures and Algorithms, and Artificial Intelligence. I enjoy building responsive web applications, solving programming problems, and exploring new technologies.

## ✨ Features

- Modern dark-themed user interface.
- Responsive navigation bar.
- Mobile hamburger menu with toggle functionality.
- Personal introduction and profile photo.
- About Me section.
- Technical Skills section.
- Dynamic project cards generated using JavaScript.
- Project filtering by technology (All, HTML/CSS, JavaScript).
- Live GitHub repository integration using GitHub REST API.
- Dynamic display of public repositories.
- Repository information including name, description, programming language, and stars.
- Loading and error handling for GitHub API requests.
- Dark Mode and Light Mode toggle.
- Saves theme preference using localStorage.
- Interactive cards with hover effects.
- Contact form with Name, Email, and Message fields.
- Client-side form validation using JavaScript.
- Helpful error messages for invalid form fields.
- Success message after valid form submission.
- Accessible form labels and keyboard navigation.
- Visible keyboard focus indicators.
- Smooth scrolling and animations.
- Responsive layout for desktop, tablet, and mobile devices.

## 🛠️ Technologies Used

- **HTML5** – Website structure and semantic elements.
- **CSS3** – Styling, layouts, animations, and responsive design.
- **JavaScript** – Dynamic content, project filtering, form validation, API integration, and theme switching.
- **Fetch API** – Fetching public GitHub repositories.
- **Async/Await** – Handling asynchronous API requests.
- **GitHub REST API** – Retrieving public repository information.
- **LocalStorage** – Saving visitor theme preferences.
- **Git & GitHub** – Version control and project hosting.
- **GitHub Pages** – Website deployment.

## 📂 Project Structure

```text
week_01/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── images/
    ├── profile.webp
    ├── portfolio.webp
    ├── todo-app.webp
    ├── focustube.webp
    └── portfolio-screenshot.png
```

## 📸 Portfolio Screenshot

Here is a preview of my personal portfolio website:

![Ayush's Personal Portfolio](images/portfolio-screenshot.png)

## 📱 Responsive Design

The website is designed to work across different screen sizes.

- **Desktop:** Horizontal navigation and project cards in rows.
- **Tablet:** Adaptive layouts and spacing.
- **Mobile:** Hamburger navigation, compact theme toggle, and vertically stacked project cards.

## ⚡ JavaScript Functionality

### 1. Project Section

- Generates project cards dynamically from a JavaScript array.
- Filters projects based on selected technologies.
- Highlights the currently selected filter.
- Provides interactive project links.

### 2. GitHub Repository Integration

- Fetches public repositories using the GitHub REST API.
- Displays repository names, descriptions, programming languages, and star counts.
- Sorts repositories by their latest update.
- Displays loading and error messages.

### 3. Theme