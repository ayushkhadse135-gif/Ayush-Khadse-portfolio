# Ayush Khadse | Personal Portfolio

A responsive personal portfolio website showcasing my introduction, technical skills, projects, and experience with frontend and backend development.

🌐 **Live Portfolio:**  
https://ayushkhadse135-gif.github.io/Ayush-Khadse-portfolio/

⚙️ **Live Backend:**  
https://ayush-portfolio-backend-5yuy.onrender.com/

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
- Resend integration for email delivery.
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
- Resend
- dotenv
- CORS
- REST API
- JSON

**Tools & Deployment**
- Visual Studio Code
- Git and GitHub
- npm
- Postman
- GitHub Pages
- Render

## 📂 Project Structure

```text
week_01/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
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

**Note:** The `.env` file and `node_modules` folder are excluded from GitHub using `.gitignore`.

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
RESEND_API_KEY=your_resend_api_key
RECEIVER_EMAIL=your_email@gmail.com
EMAIL_USER=your_email@gmail.com
```

Replace the placeholders with your own configuration.

**Security:** Never upload your `.env` file or API key to GitHub.

### 5. Start the backend server

```bash
npm start
```

The backend will run locally at:

```text
http://localhost:5000
```

## 📬 Contact Form API

The backend provides an API endpoint for receiving contact form submissions.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Receives contact form data and sends an email |

### Sample Request

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello! I would like to know more about your projects."
}
```

### Successful Response

```json
{
  "success": true,
  "message": "Your message has been sent successfully!"
}
```

## 🌐 Deployment

- **Frontend:** Hosted on GitHub Pages.
- **Backend:** Hosted on Render.
- **Email Service:** Resend.

The frontend communicates with the deployed Express.js backend using the Fetch API. The backend processes the submitted information and uses Resend to deliver email notifications.

## 📚 What I Learned

- Building responsive websites using HTML and CSS.
- Implementing interactive features using JavaScript.
- Fetching public repository data using the GitHub API.
- Understanding frontend-backend communication.
- Creating REST APIs using Node.js and Express.js.
- Integrating an external email service using Resend.
- Managing environment variables and protecting API keys.
- Testing APIs using Postman.
- Deploying a backend application using Render.

## 👨‍💻 Author

**Ayush Khadse**

- GitHub: https://github.com/ayushkhadse135-gif/
- LinkedIn: https://www.linkedin.com/in/ayush-khadse-7a611a344/