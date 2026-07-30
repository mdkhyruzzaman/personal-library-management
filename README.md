# Personal Library Management

> A full-stack web application built entirely through **Vibe Coding** — exploring the future of AI-assisted software development.

![Vibe Coding](https://img.shields.io/badge/Developed%20with-Vibe%20Coding-blueviolet)
![Django](https://img.shields.io/badge/Backend-Django%206.0-092E20?logo=django&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Build%20Tool-Vite%208-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Styling-TailwindCSS%204-06B6D4?logo=tailwindcss&logoColor=white)

---

## What is Vibe Coding?

**Vibe Coding** is a new approach to software development where an AI agent handles the majority of coding tasks — from architecture design to debugging — while the developer provides high-level guidance and creative direction. This project is a hands-on exploration of that concept.

Every feature, every line of code, and every bug fix in this project was driven by AI-assisted development using **OpenCode** with the **Mimo v2.5** model.

---

## Project Overview

Personal Library Management is a web application that allows users to:

- **Add, edit, and delete** books from their personal collection
- **Search and filter** books by title, author, genre, or status
- **Track reading progress** — mark books as unread, reading, or completed
- **Categorize** books with custom genres and tags
- **Responsive UI** that works on desktop and mobile

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Backend** | Django | 6.0 |
| **API** | Django REST Framework | 3.17 |
| **Authentication** | JWT (Simple JWT) | 5.5 |
| **CORS** | django-cors-headers | 4.9 |
| **Frontend** | React | 19.2 |
| **Build Tool** | Vite | 8.1 |
| **Styling** | TailwindCSS | 4.3 |
| **Routing** | React Router | 7.6 |
| **HTTP Client** | Axios | 1.7 |
| **Components** | shadcn/ui | 4.16 |
| **Icons** | Lucide React | 1.28 |

---

## How Vibe Coding Works

### The Workflow

1. **Describe** — I described what I wanted in plain language
2. **AI Generates** — The AI agent generated the code
3. **Test & Debug** — I tested the output, and the AI fixed issues
4. **Iterate** — We refined until it worked perfectly

### How Errors Were Solved

Most errors were resolved through a collaborative loop:

- **Runtime errors** — Described the error message to the AI, which identified the root cause and provided a fix
- **Dependency conflicts** — Let the AI analyze compatibility and suggest version adjustments
- **UI/UX issues** — Showed screenshots or described behavior, and the AI adjusted the styling or logic
- **API integration** — The AI handled endpoint design, serialization, and data validation end-to-end

The AI could read the entire codebase context, understand relationships between files, and make changes that were consistent across both backend and frontend.

---

## Getting Started

### Prerequisites

- **Python 3.12+**
- **Node.js 18+** (or 20+)
- **npm** or **pnpm**

### Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start development server
python manage.py runserver
```

Backend runs at `http://localhost:8000`

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## Project Structure

```
personal-library-management/
├── backend/
│   ├── catalog/           # Main Django app
│   │   ├── models.py      # Book & Genre models
│   │   ├── views.py       # API views
│   │   ├── serializers.py # DRF serializers
│   │   ├── urls.py        # API routes
│   │   └── admin.py       # Admin configuration
│   ├── config/            # Django project settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/           # API client (Axios)
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utility functions
│   │   ├── main.jsx       # App entry point
│   │   └── index.css      # Global styles
│   ├── public/            # Static assets
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── LICENSE
└── README.md
```

---

## Key Takeaways from Vibe Coding

### What Worked Well

- **Rapid prototyping** — Went from idea to working app in significantly less time
- **Full-stack consistency** — AI maintained consistent patterns across backend and frontend
- **Quick debugging** — Error messages were fed back to AI for instant resolution
- **Learning accelerator** — Exposed to best practices and patterns throughout development

### Challenges & Lessons

- **Context management** — For very large changes, breaking them into smaller tasks improved accuracy
- **Domain knowledge** — Human judgment was essential for UX decisions and business logic
- **Testing** — AI-generated tests caught edge cases I might have missed
- **Code review** — Reviewing AI output helped learn new patterns and approaches

---

## Contributing

This is a personal project, but contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- **OpenCode** — The AI coding assistant that powered this project
- **Mimo v2.5** — The model behind the code generation
- The **Vibe Coding** community for pioneering this new development paradigm

---

<p align="center">
  <i>Built with curiosity, powered by AI, and refined through human creativity.</i>
</p>
