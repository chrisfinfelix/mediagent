# MediAgent 🏥
> An AI-powered medical assistant that identifies symptoms, recommends over-the-counter medicines, and links users to Amazon to purchase them.

**Live Demo:** [mediagent-one.vercel.app](https://mediagent-one.vercel.app)

---

## What It Does

You type your symptoms. MediAgent figures out what's wrong, recommends the right medicines, shows you official dosage and warnings, and sends you straight to Amazon to buy them — with one click.

```
"I have a headache and mild fever"
              ↓
    AI identifies condition
              ↓
    Recommends Paracetamol + Ibuprofen
              ↓
    Shows dosage, purpose, warnings
              ↓
    "Search on Amazon" → opens Amazon with your results
```

---

## Screenshots

### Chat Interface
- Clean chat window with suggestion chips
- AI responds with condition and severity
- Medicine cards appear in sidebar

### Medicine Card
- Medicine name and dosage
- Purpose and warnings
- One-click Amazon search button

---

## Tech Stack

### Frontend
| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| TailwindCSS | Styling |
| Zustand | Global state management |
| Axios | API calls to backend |
| React Router | Page navigation |
| Lucide React | Icons |
| Instrument Serif + DM Sans | Fonts |

### Backend
| Tool | Purpose |
|------|---------|
| Node.js | JavaScript runtime |
| Express.js | Web server |
| Nodemon | Auto-restart on file changes |
| CORS | Cross-origin security |
| dotenv | Environment variable loading |
| express-rate-limit | Rate limiting (30 req/10 min) |

### APIs
| API | Cost | Purpose |
|-----|------|---------|
| Groq (llama-3.3-70b) | Free | AI medical reasoning |
| OpenFDA | Free | Medicine details, dosage, warnings |
| Amazon Associates | Free | Affiliate search links |

### Deployment
| Service | What |
|---------|------|
| Vercel | Frontend hosting |
| Render | Backend hosting |

---

## Project Structure

```
mediagent/
├── .env.example
├── package.json
│
├── backend/
│   ├── package.json
│   ├── .eslintrc.json
│   ├── .prettierrc
│   └── src/
│       ├── server.js                    ← starts the Express server
│       ├── prompts/
│       │   └── medicalSystemPrompt.js   ← AI instructions and rules
│       ├── services/
│       │   ├── claudeService.js         ← calls Groq AI
│       │   ├── amazonService.js         ← generates affiliate links
│       │   └── fdaService.js            ← fetches FDA medicine data
│       ├── routes/
│       │   ├── chat.js                  ← POST /api/chat
│       │   ├── medicines.js             ← GET /api/medicines/:name
│       │   └── cart.js                  ← GET /api/cart/link
│       └── middleware/
│           ├── rateLimiter.js           ← blocks excessive requests
│           └── safetyFilter.js          ← blocks dangerous drug queries
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .eslintrc.json
    ├── .prettierrc
    ├── package.json
    └── src/
        ├── main.jsx                     ← React entry point
        ├── App.jsx                      ← routing
        ├── store.js                     ← Zustand global state
        ├── index.css                    ← global styles + CSS variables
        ├── services/
        │   └── api.js                   ← all backend API calls
        ├── hooks/
        │   └── useChat.js               ← chat session logic
        ├── pages/
        │   └── Chat.jsx                 ← main page layout
        └── components/
            ├── Chat/
            │   ├── ChatWindow.jsx       ← input + message list
            │   ├── MessageBubble.jsx    ← single chat message
            │   └── TypingIndicator.jsx  ← animated dots while AI thinks
            └── Medicine/
                └── MedicineCard.jsx     ← medicine recommendation card
```

---

## Getting Started

### Prerequisites
- Node.js (nodejs.org)
- Git (git-scm.com)
- Groq API key (console.groq.com — free)
- Amazon Associates account (affiliate-program.amazon.com — free)

### Installation

```bash
# Clone the repo
git clone https://github.com/chrisfinfelix/mediagent.git
cd mediagent

# Install all dependencies
npm run install:all

# Set up environment variables
cd backend
copy .env.example .env
```

Open `.env` and fill in your keys:

```env
GROQ_API_KEY=your-groq-key-here
AMAZON_PARTNER_TAG=yourtag-20
FDA_API_BASE=https://api.fda.gov
PORT=3001
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### Run Locally

```bash
# From root folder — starts both frontend and backend
npm run dev
```

- Frontend → http://localhost:5173
- Backend → http://localhost:3001
- Health check → http://localhost:3001/health

---

## API Endpoints

| Method | Endpoint | What It Does |
|--------|----------|-------------|
| POST | `/api/chat` | Send symptoms → get AI response + medicine list |
| GET | `/api/medicines/:name` | Get FDA details for a medicine |
| GET | `/api/cart/link?q=Ibuprofen` | Get Amazon affiliate search URL |

### Example Request

```bash
POST http://localhost:3001/api/chat
Content-Type: application/json

{ "message": "I have a headache and mild fever" }
```

### Example Response

```json
{
  "success": true,
  "data": {
    "condition": "Tension headache with mild viral infection",
    "severity": "low",
    "explanation": "Headaches and mild fevers are commonly caused by viral infections...",
    "doctorAdvice": false,
    "emergencyWarning": false,
    "medicines": [
      {
        "name": "Paracetamol",
        "dosage": "500mg every 4-6 hours",
        "purpose": "Pain relief and fever reduction",
        "warnings": "Do not exceed 4000mg in 24 hours",
        "amazonSearchUrl": "https://www.amazon.com/s?k=Paracetamol&tag=mediagent20-20"
      }
    ]
  }
}
```

---

## Git Branching Strategy

```
main     → production only. Never commit here directly.
  │
  └── dev    → all features merge here first for testing
        │
        ├── feature/chat-window
        ├── feature/amazon-integration
        └── feature/medicine-cards
```

### Workflow

```bash
# Start new feature
git checkout dev
git checkout -b feature/your-feature-name

# Commit your work
git add .
git commit -m "feat: what you built"

# Merge back to dev
git checkout dev
git merge feature/your-feature-name
git push origin dev

# Release to production
git checkout main
git merge dev
git push origin main
```

---

## Safety Features

- **Medical disclaimer** shown on every screen
- **Prescription drugs blocked** — AI never recommends antibiotics, opioids, or any prescription medication
- **Emergency detection** — high severity symptoms trigger an immediate emergency services warning
- **Safety filter middleware** — every request scanned for dangerous drug keywords before reaching AI
- **Rate limiting** — 30 requests per 10 minutes per IP address
- **Stateless** — no health data stored anywhere

---

## How the Affiliate System Works

```
User clicks "Search on Amazon"
        ↓
Amazon search loads with tag: mediagent20-20
        ↓
Amazon plants a 24-hour tracking cookie
        ↓
User buys anything on Amazon within 24 hours
        ↓
Commission earned (1-4% depending on category)
```

After **3 qualifying sales**, Amazon PA API access unlocks which enables showing product prices, images, and ratings directly inside the app.

---

## Roadmap

### Phase 1 — MVP (Complete ✅)
- [x] Groq AI medical reasoning
- [x] OpenFDA medicine details
- [x] Amazon affiliate links
- [x] Full chat UI
- [x] Deployed live

### Phase 2 — After 3 Amazon Sales
- [ ] Amazon PA API — product images, prices, ratings inside app
- [ ] Real "Add to Cart" button with pre-filled Amazon cart
- [ ] Drug interaction checker
- [ ] User accounts and medicine history

### Phase 3 — Growth
- [ ] Mobile app (React Native)
- [ ] Upgrade to Claude API for better medical reasoning
- [ ] Multi-language support
- [ ] SEO and content pages

---

## Environment Variables Reference

| Variable | Required | Where to Get |
|----------|----------|-------------|
| `GROQ_API_KEY` | Yes | console.groq.com |
| `AMAZON_PARTNER_TAG` | Yes | affiliate-program.amazon.com |
| `FDA_API_BASE` | Yes | hardcode: https://api.fda.gov |
| `PORT` | Yes | set to 3001 |
| `FRONTEND_URL` | Yes | http://localhost:5173 locally |
| `NODE_ENV` | Yes | development or production |

---

## Deployment

### Frontend — Vercel
1. Connect GitHub repo to Vercel
2. Set root directory to `frontend`
3. Add environment variable: `VITE_API_URL=https://your-render-url.onrender.com/api`
4. Deploy

### Backend — Render
1. Connect GitHub repo to Render
2. Set root directory to `backend`
3. Build command: `npm install`
4. Start command: `node src/server.js`
5. Add all environment variables
6. Deploy

---

## License

MIT — free to use, modify, and distribute.

---

## Disclaimer

MediAgent is for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a licensed physician before taking any medication.

---

*Built by Felix — May 2026*
