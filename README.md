# 🤖 Coding Instructor AI

An AI-powered Coding Instructor built using **React, Tailwind CSS, Node.js, Express, and Google Gemini API**.
This project acts like a DSA instructor chatbot that answers programming and algorithm-related questions.

---

# 🚀 Features

* 💬 Chat with AI instructor
* 🧠 Specialized in Data Structures and Algorithms
* ⚡ Fast responses using Gemini API
* 🎨 Modern UI with Tailwind CSS
* 📂 Full-stack project (React + Node.js)
* 🔒 Secure API key handling using environment variables

---

# 🛠️ Tech Stack

**Frontend**

* React.js
* Tailwind CSS
* Vite

**Backend**

* Node.js
* Express.js
* Gemini API (Google AI Studio)
* curl (API communication)

---

# 📁 Project Structure

```
coding-instructor-ai/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation Guide

## 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/coding-instructor-ai.git

cd coding-instructor-ai
```

---

## 2️⃣ Backend Setup

Go to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install express cors dotenv
```

Create `.env` file:

```
API_KEY=your_gemini_api_key_here
```

Start backend server:

```bash
node server.js
```

Backend will run on:

```
http://localhost:5000
```

---

## 3️⃣ Frontend Setup

Open new terminal and go to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

# 🔑 How to Get Gemini API Key

1. Go to Google AI Studio:

https://aistudio.google.com/app/apikey

2. Click:

```
Create API Key
```

3. Copy API key

4. Paste in backend `.env` file:

```
API_KEY=your_key_here
```

---

# ▶️ How to Run Project

Start backend:

```bash
cd backend
node server.js
```

Start frontend:

```bash
cd frontend
npm run dev
```

Open browser:

```
http://localhost:5173
```

---

# 💬 Example Questions

You can ask:

```
Explain binary search
Write Python code for linked list
What is time complexity of quicksort
```

---

# 🔒 Security Note

Never upload your API key publicly.

Use `.env` file:

```
API_KEY=your_key_here
```

Add `.env` in `.gitignore`

---

# 📸 Screenshot

(Add your project screenshot here)

---

# 👨‍💻 Author

Your Name
GitHub: https://github.com/YOUR_USERNAME

---

# ⭐ Support

If you like this project, please give it a star ⭐ on GitHub.
