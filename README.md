# Ayush Khadse | Personal Portfolio

A responsive personal portfolio website showcasing my introduction, technical skills, projects, and experience with frontend and backend development.

🌐 **Live Portfolio:** https://ayushkhadse135-gif.github.io/Ayush-Khadse-portfolio/

## 👨‍💻 About Me

I'm Ayush Khadse, a Third Year Computer Engineering student interested in Full Stack Development, Data Structures, and Artificial Intelligence.

I enjoy building responsive web applications, learning new technologies, and solving real-world problems through code.

## 🚀 Features

### Frontend
- Responsive design for desktop, tablet, and mobile.
- Dark and light mode with saved theme preference.
- Mobile-friendly hamburger navigation.
- Dynamic project cards using JavaScript.
- Project filtering by technology.
- GitHub API integration to display public repositories.
- Contact form with client-side validation.
- Accessible keyboard navigation and visible focus indicators.

### Backend
- Node.js backend runtime.
- Express.js server and REST API.
- Contact form API using POST requests.
- Server-side input validation.
- Nodemailer integration with Gmail.
- Email notifications delivered to my inbox.
- Environment variables managed using dotenv.
- CORS configuration for frontend-backend communication.
- Error handling for failed requests.

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- LocalStorage
- GitHub REST API

**Backend**
- Node.js
- Express.js
- Nodemailer
- dotenv
- CORS

**Tools**
- Visual Studio Code
- Git and GitHub
- Postman
- GitHub Pages

## 📂 Project Structure

```text
week_01/
│
├── backend/
│   ├── node_modules/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── images/
│   ├── focustube.webp
│   ├── portfolio.webp
│   ├── profile.webp
│   ├── todo-app.webp
│   └── portfolio-screenshot.png
│
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

**Note:** The actual `.env` file and `node_modules` folder are excluded from GitHub using `.gitignore`.

## 📸 Portfolio Screenshot

![Ayush's Personal Portfolio](images/portfolio-screenshot.png)

## ⚙️ Backend Setup

Follow these steps to run the backend locally.

### 1. Clone the repository

```bash
git clone https://github.com/ayushkhadse135-gif/Ayush-Khadse-portfolio.git
```

### 2. Navigate to the backend folder

```bash
cd Ayush-Khadse-portfolio/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
RECEIVER_EMAIL=your_gmail@gmail.com
```

Replace the placeholders with your own Gmail configuration.

**Security:** Never upload your `.env` file or Gmail App Password to GitHub.

### 5. Start the backend server

```bash
node server.js
```

The backend will run at:

```text
http://localhost:5000
```

## 📬 Contact Form API

The backend provides an API endpoint for receiving contact form submissions.

| Method | Endpoint | Description |
|---|---|