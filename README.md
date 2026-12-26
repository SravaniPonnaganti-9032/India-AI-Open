# 🏏 India AI Open

**An AI-powered cricket platform built with React, Node.js, Express, MongoDB, and Socket.IO.**

India AI Open brings cricket fans closer to the game with live match updates, ball-by-ball commentary, fan interaction, and match predictions.

## 🚀 Features

- 🔐 **User Authentication** – User registration and login.
- 🏏 **Live Scoreboard** – View match scores and updates.
- 🎙️ **Ball-by-Ball Commentary** – Follow match events.
- 💬 **Fan Chat** – Interact with other cricket fans.
- 🤖 **Next Over Prediction** – Predict upcoming over runs.
- 🏆 **Leaderboard** – View fan prediction points.
- ❓ **Ask the Match** – Get information about the current match.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT Authentication

## 📁 Project Structure

```text
India-AI-Open/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/SravaniPonnaganti-9032/India-AI-Open.git
cd India-AI-Open
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure your own environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
GEMINI_API_KEY=your_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in your terminal (usually `http://localhost:5173`).

## 🔒 Security

- Environment variables are stored in `.env`.
- Secret keys and credentials should never be committed to GitHub.
- `.gitignore` excludes sensitive configuration files and dependencies.

## 🎯 Project Goal

To create an interactive cricket platform that combines real-time match information, AI-powered features, and fan engagement in one place.

## 👩‍💻 Developer

**Ponnaganti Sravani**

GitHub: [SravaniPonnaganti-9032](https://github.com/SravaniPonnaganti-9032)

---

⭐ If you find this project interesting, consider giving the repository a star!
