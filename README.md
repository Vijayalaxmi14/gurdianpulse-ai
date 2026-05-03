# GuardianPulse AI — Early Warning System for Child Health & Wellbeing

**Vibe-a-thon 2026 Submission by Team InnovateX**

GuardianPulse AI is a complete full-stack solution designed to detect subtle early warning signs of stress, anxiety, and burnout in children by integrating physical and mental health monitoring.

## 🚀 Features
- **AI Journal Analyzer:** NLP sentiment analysis on daily thoughts.
- **Burnout Predictor:** Pattern recognition for imminent health risks.
- **Mood Heatmap:** Monthly emotional trend visualization.
- **Smart Sleep Coach:** Personalized hygiene recommendations.
- **Parent-Child Chat:** Secure, real-time private channel.
- **Doctor Report:** One-click professional PDF generation.
- **Voice Input:** Hands-free logging for younger children.
- **Habit Streaks:** Gamified healthy behavior tracking.

## 🛠 Tech Stack
- **Frontend:** React.js, Tailwind CSS, Recharts, Framer Motion
- **Backend:** Node.js, Express, MongoDB, Socket.io
- **ML API:** Python, Flask, TextBlob, Scikit-learn
- **Auth:** JWT Authentication
- **PDF:** jsPDF, html2canvas

## 📦 Setup Instructions

### 1. Prerequisites
- Node.js & npm
- Python 3.x
- MongoDB (running locally at `mongodb://localhost:27017/guardianpulse`)

### 2. Installation
From the root directory:
```bash
npm install
npm run install-all
```

### 3. Training the ML Model
```bash
npm run train
```

### 4. Database Seeding (Demo Setup)
```bash
npm run seed
```

### 5. Running the Application
```bash
npm start
```

## 🧑‍💻 Demo Credentials
- **Child Dashboard:** `child@demo.com` / `password123`
- **Parent Dashboard:** `parent@demo.com` / `password123`

## 🌟 Demo Flow
1. **Login** as a child.
2. **Submit** daily data (Sleep 4h, Screen 8h, Mood 😞) to trigger a HIGH RISK alert.
3. Observe **AI Predictions** and **Burnout Warning**.
4. Switch to **Parent View** to see the alert, use the **Secure Chat**, and generate a **Doctor Report**.

---
*Built with ❤️ for Vibe-a-thon 2026*
