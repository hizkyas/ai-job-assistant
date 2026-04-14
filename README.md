# AI-Powered Job Application Assistant 🚀

> **Empowering Job Seekers with an Intelligent Agentic Workspace.**

This project is a comprehensive ecosystem designed to automate and optimize the tedious parts of searching for a career. Built with a modular, agentic architecture, it provides a unified dashboard, a Python-based intelligence layer, and a "magic" Chrome extension for autofilling applications.

---

## 🎨 Vision & User Experience

The **AI Job Assistant** is built for those who want to reclaim their time. By acting as an **AI Co-Pilot**, it helps you:
- **Analyze**: Instantly see how well your resume matches any job description.
- **Personalize**: Generate tailored answers to tough interview questions based on your unique profile.
- **Automate**: Autofill complex application forms across LinkedIn, Greenhouse, and more with a single click.

---

## 🏗️ Architecture & Frameworks

The system is split into three synchronized components:

### 1. The Dashboard (The User's Champion)
- **Framework**: [Next.js](https://nextjs.org/) (App Router, TypeScript).
- **Styling**: Vanilla CSS with modern Design Tokens (Midnight Dark Mode, Glassmorphism).
- **Core Logic**: Manages the user's "Digital Identity", application history, and Match Score analytics.

### 2. The Engine (The Intelligence)
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python).
- **Agent Orchestration**: [SmolAgents](https://github.com/huggingface/smolagents) by Hugging Face.
- **LLM Model**: [DeepSeek R1](https://deepseek.com/) (Distill Llama 70B) via **Groq Cloud**.
- **Tools**: Custom web scraper using BeautifulSoup for automated JD extraction.

### 3. The Extension (The Magic)
- **Framework**: Chrome Extension Manifest V3.
- **Injected Logic**: Intelligently identifies DOM elements (first name, email, bio) to perform seamless autofilling.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Python](https://www.python.org/) (3.10+)
- [Groq API Key](https://console.groq.com/)

### Installation

#### 1. Setup the Agents (Backend)
```bash
cd agents
python -m venv venv
.\venv\Scripts\Activate.ps1  # Windows
pip install -r requirements.txt
```
Create a `.env` file in the `agents` folder:
```env
GROQ_API_KEY=your_key_here
MODEL_ID=groq/deepseek-r1-distill-llama-70b
```

#### 2. Setup the Dashboard (Frontend)
```bash
cd dashboard
npm install
npm run dev
```

#### 3. Setup the Extension
1. Open Chrome and go to `chrome://extensions/`.
2. Enable **Developer Mode**.
3. Click **Load unpacked** and select the `/extension` directory in this repo.

---

## 🛠️ Roadmap & Future Enhancements
- [ ] **Multi-Agent Collaboration**: Specialized agents for Portfolio analysis vs. Resume analysis.
- [ ] **Self-Correction Logic**: Agent-in-the-loop to verify form data after autofilling.
- [ ] **Direct File Injection**: Automated resume uploads using File API.
- [ ] **Application Status Auto-Sync**: Tracking email responses to update the dashboard automatically.

---

## 🤝 Contribution

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---

**Built with ❤️ by [Hizkyas](https://github.com/hizkyas) as a first AI Agent Masterclass project.**
