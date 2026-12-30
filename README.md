# HireMate – AI Interview Coach

HireMate is an AI-powered interview preparation platform designed to help job seekers practice interviews and improve their answering skills through personalized AI feedback.

## Features

- **User Authentication:** Secure user registration and login.
- **Role-Based Interviews:** Select a specific job role to begin interview practice.
- **AI Question Generation:** Generates interview questions based on the selected job role.
- **Answer Evaluation:** Evaluates submitted answers and provides feedback.
- **Detailed Feedback:** Provides scores out of 10, strengths, weaknesses, and improved versions of answers.
- **Personalized Interviews:** Uses previous answers and feedback to make subsequent questions more relevant.
- **Interview History:** Stores previous interview sessions and their results.

## Tech Stack

**Frontend**
- React.js
- CSS
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MySQL

**AI Integration**
- LLM/API-based question generation and answer evaluation

## Project Structure

```text
HireMate/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Vidhii2101/HireMate.git
cd HireMate
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file with your required database credentials, authentication secrets, and AI API configuration.

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Project Goal

The goal of HireMate is to make interview preparation more accessible and interactive by combining AI-powered question generation, answer evaluation, and personalized feedback in one platform.

## Author

**Vidhii2101**

GitHub: https://github.com/Vidhii2101

---

*HireMate – Practice smarter. Interview better.*
