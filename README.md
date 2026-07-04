# 📄 Resume Analyzer

An AI-powered Resume Analyzer built with **FastAPI**, **LangChain**, and **Groq LLM** that helps users evaluate their resumes against a given job description. The application analyzes resumes, identifies matching skills, highlights missing keywords, and provides actionable suggestions to improve the chances of getting shortlisted by Applicant Tracking Systems (ATS).

---

## 🚀 Features

* Upload Resume (PDF)
* Upload Job Description (PDF or Text)
* AI-powered Resume Analysis
* ATS Match Score
* Missing Skills & Keywords
* Strengths & Improvement Suggestions
* FastAPI REST APIs
* Modular Backend Architecture
* Environment Variable Support

---

## 🛠️ Tech Stack

### Backend

* Python 3.11+
* FastAPI
* LangChain
* Groq LLM
* PyMuPDF
* Pydantic
* Uvicorn

---

## 📂 Project Structure

```text
resume-analyser/
│
├── backend/
│   ├── api/
│   ├── services/
│   ├── models/
│   ├── schemas/
│   ├── config/
│   ├── main.py
│
├── .env
├── pyproject.toml
├── README.md
```

---

## ⚙️ Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Resume-Analyser.git
cd Resume-Analyser
```

---

### 2. Create Virtual Environment

```bash
uv venv --python 3.11
```

Activate the virtual environment:

**macOS/Linux**

```bash
source .venv/bin/activate
```

**Windows**

```bash
.venv\Scripts\activate
```

---

### 3. Install Dependencies

```bash
uv sync
```

or

```bash
uv pip install -r requirements.txt
```

---

### 4. Configure Environment Variables

Create a `.env` file in the project root.

Example:

```env
GROQ_API_KEY=your_groq_api_key
```

> **Note:** Never commit your `.env` file to GitHub.

---

## ▶️ Run the Project

Start the FastAPI server:

```bash
uv run uvicorn backend.main:app --reload
```

or

```bash
uvicorn backend.main:app --reload
```

The API will be available at:

```text
http://localhost:8000
```

Swagger Documentation:

```text
http://localhost:8000/docs
```

---

## 📌 API Endpoints

| Method | Endpoint       | Description                            |
| ------ | -------------- | -------------------------------------- |
| POST   | `/api/analyze` | Analyze resume against job description |

---

## 🎯 Future Improvements

* Resume History
* Multiple Resume Support
* User Authentication
* Download AI Analysis Report
* Skill Gap Visualization
* Resume Score Dashboard
* Support for Multiple LLM Providers

---

## 🤝 Contributing

Contributions, suggestions, and improvements are always welcome. Feel free to fork the repository and submit a pull request.

---

## 📄 License

This project is developed for learning and portfolio purposes.
