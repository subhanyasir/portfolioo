export type Project = {
  id: string
  title: string
  category: string
  description: string
  shortDescription?: string
  image: string
  images?: string[]
  tags: string[]
  year: string
  link?: string
  videoUrl?: string
  fullDescription?: string
  libraries?: string[]
  installation?: string
  readme?: string
}

export const projects: Project[] = [
  {
    id: "suno-pipeline",
    title: "Suno Pipeline 🎵",
    category: "Discord Bot & Automation",
    shortDescription: "Automatically scrapes, downloads, and logs Suno tracks triggered from Discord.",
    description:
      "A Discord bot that detects Suno song URLs, scrapes metadata (title, lyrics, BPM, key), downloads audio and cover art, and logs everything to CSV.",
    image: "/projects/suno.png",
    images: ["/projects/suno.png"],
    tags: ["Python", "Discord.py", "Playwright", "CSV Export"],
    year: "2025",
    libraries: ["discord.py", "playwright", "python-dotenv", "requests"],
    installation: "pip install -r requirements.txt\nplaywright install chromium",
    readme: `# Suno Pipeline 🎵

Automatically scrapes, downloads, and logs Suno tracks triggered from Discord.

## What it does

| Step | Action |
|------|--------|
| **Trigger** | You paste a suno.com/song/… URL in any Discord channel |
| **Scrape** | Playwright headlessly opens the page and extracts Title, Lyrics, Styles, Date, BPM, Key |
| **Download** | Audio (.m4a) + Cover art (.jpeg) saved to suno_library/{song_id}/ |
| **Log** | Track info appended to suno_library/tracks.csv |
| **Notify** | Discord webhook posts a rich embed with all the details |

## Setup (Windows)

### 1 — Python
Make sure you have **Python 3.11+** installed.

### 2 — Install dependencies
\`\`\`
pip install -r requirements.txt
playwright install chromium
\`\`\`

### 3 — Create a Discord Bot
1. Go to https://discord.com/developers/applications
2. Click **New Application** → give it a name
3. Go to **Bot** tab → click **Add Bot**
4. Copy your token and add to .env

### 4 — Configure .env
\`\`\`
DISCORD_BOT_TOKEN=your_token_here
DISCORD_WEBHOOK_URL=your_webhook_here
\`\`\`

### 5 — Run the bot
\`\`\`
python bot.py
\`\`\``,
  },
  {
    id: "amazon-automation",
    title: "Amazon Influencer Video Automation",
    category: "Browser Automation",
    shortDescription: "Automates video watching on Amazon influencer pages with human-like behavior.",
    description:
      "A Python-based bot that opens Amazon product pages, watches merchant and influencer videos, simulates human behavior, and includes a real-time web dashboard for monitoring.",
    image: "/projects/amazon.png",
    images: ["/projects/amazon.png", "/projects/amazon-1.png"],
    tags: ["Python", "Playwright", "PyAutoGUI", "Flask", "Socket.IO"],
    year: "2024",
    libraries: ["playwright", "pyautogui", "requests", "beautifulsoup4", "flask", "flask-socketio", "gevent"],
    installation: "pip install playwright pyautogui requests beautifulsoup4 flask flask-socketio gevent\nplaywright install chromium",
    readme: `# Amazon Influencer Video Automation Bot

## Overview
Automates video watching on Amazon influencer pages with realistic human behavior simulation.

## Key Features
- ✅ Persistent login session (no repeated logins)
- ✅ Stealth browser configuration (Playwright + Chromium)
- ✅ Real mouse movement via pyautogui
- ✅ Video progress tracking using HTML5 APIs
- ✅ Configurable watch percentage (min/max)
- ✅ Real-time web dashboard (Flask + Socket.IO)

## Installation

### 1. Install Python
Download from: https://www.python.org/downloads/

### 2. Install Dependencies
\`\`\`bash
pip install playwright pyautogui requests beautifulsoup4 flask flask-socketio gevent
playwright install chromium
\`\`\`

## Running the Bot
\`\`\`bash
python amazon_bot.py
\`\`\`

Dashboard available at: http://127.0.0.1:5000

## Configuration (config.json)
\`\`\`json
{
  "pastebin_url": "https://pastebin.com/raw/XXXX",
  "min_watch_percent": 60,
  "max_watch_percent": 70,
  "link_interval": 5,
  "chrome_session_path": "./chrome_session",
  "headless": false
}
\`\`\`

## Features
- Persistent Chrome session (cookies saved)
- Realistic mouse movement
- Video progress detection
- Real-time monitoring dashboard
- Author filtering support`,
  },
  {
    id: "direct-assurance",
    title: "Direct Assurance Quote Automation",
    category: "Web Scraping & Automation",
    shortDescription: "Automated car insurance quote generation with intelligent parameter variation.",
    description:
      "A Selenium-based bot that intelligently generates car insurance quotes on Direct Assurance (France), handles dynamic content, retries with parameter variation, and exports Excel reports.",
    image: "/projects/direct-assurance.png",
    tags: ["Python", "Selenium", "Undetected-ChromeDriver", "Excel Export"],
    year: "2024",
    libraries: ["selenium", "undetected-chromedriver", "openpyxl", "beautifulsoup4", "python-dotenv"],
    installation: "pip install selenium undetected-chromedriver openpyxl beautifulsoup4 python-dotenv",
    videoUrl: "https://www.youtube.com/embed/FJ9-ETkzQGo",
    readme: `# Direct Assurance Quote Automation Bot

An automated Selenium-based bot for generating car insurance quotes on Direct Assurance (France).

## Features
- 🚗 Automated car insurance quote generation
- 🔄 Intelligent retry mechanism with parameter variation
- 💰 Automatic price optimization (targets quotes ≤18€)
- 📊 Excel report generation with contract details
- 🍪 Cookie management for session persistence
- 📸 Screenshot capture at key steps
- 📝 Comprehensive logging

## Requirements
- Python 3.8+
- Chrome browser
- Windows/macOS/Linux

## Installation

### 1. Clone Repository
\`\`\`bash
git clone <repo-url>
cd direct-assurance-bot
\`\`\`

### 2. Create Virtual Environment
\`\`\`bash
python -m venv venv
venv\\Scripts\\activate
\`\`\`

### 3. Install Dependencies
\`\`\`bash
pip install -r requirements.txt
\`\`\`

## Configuration
Create input.json:
\`\`\`json
{
  "plate": "GW141VB",
  "model_name": "AUDI",
  "email": "your@email.com",
  "phone": "0123456789",
  "iban": "FR763000..."
}
\`\`\`

## Usage
\`\`\`bash
python direct_assurance_bot.py input.json
\`\`\`

## Output
- automation.log - Detailed execution log
- cookies.json - Saved session
- summary.xlsx - Contract summary`,
  },
  {
    id: "binance-scanner",
    title: "Binance Spike Scanner Alert",
    category: "Trading Bot",
    shortDescription: "Real-time Binance futures spike scanner with Telegram alerts.",
    description:
      "An async Python bot that monitors Binance USDT perpetual symbols for price spikes in real-time, sends alerts via Telegram, and provides comprehensive health monitoring.",
    image: "/projects/binance.png",
    images: ["/projects/binance.png"],
    tags: ["Python", "Asyncio", "Binance API", "WebSocket", "Telegram"],
    year: "2025",
    libraries: ["python-binance", "aiohttp", "python-telegram-bot", "asyncio"],
    installation: "pip install python-binance aiohttp python-telegram-bot",
    readme: `# Binance Futures Spike Scanner

Real-time Binance futures spike scanner with Telegram alerts.

## Features
- 🚀 Real-time monitoring of all USDT perpetuals
- 📊 Spike detection with configurable thresholds
- 📱 Instant Telegram notifications
- ♥️ Health monitoring & stats
- 🔄 Automatic recovery on connection loss

## Installation
\`\`\`bash
pip install python-binance aiohttp python-telegram-bot
\`\`\`

## Configuration
\`\`\`python
# .env
TELEGRAM_BOT_TOKEN=your_token
TELEGRAM_CHAT_ID=your_chat_id
\`\`\`

## Running
\`\`\`bash
python main.py
\`\`\`

## How It Works
1. Fetches all active USDT perpetual symbols
2. Streams kline data via WebSocket
3. Calculates spike conditions
4. Sends Telegram alerts
5. Logs health stats every 5 minutes`,
  },
  {
    id: "web-scraper",
    title: "Company Web Scraper",
    category: "Data Mining",
    shortDescription: "Intelligent scraper for mining company data with keyword matching.",
    description:
      "A Node.js web scraper that searches for companies matching primary and secondary keywords, exports results to CSV and JSON, with intelligent retry and rate limiting.",
    image: "/projects/scraper.png",
    images: ["/projects/scraper.png"],
    tags: ["Node.js", "Puppeteer", "Google Search API", "CSV/JSON Export"],
    year: "2024",
    libraries: ["puppeteer", "axios", "cheerio", "csv-writer"],
    installation: "npm install",
    readme: `# Company Web Scraper

Intelligent scraper for mining company data using keyword matching and search APIs.

## Installation

### 1. Install Node.js
Download from: https://nodejs.org/

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

## Configuration
Create .env file:
\`\`\`
GOOGLE_API_KEY=your_key_here
GOOGLE_SEARCH_ENGINE_ID=your_id_here
\`\`\`

## Usage
\`\`\`bash
npm start
\`\`\`

## Output Files
- primary_list.csv - Companies matching primary keywords
- primary_list.json - Same in JSON format
- secondary_list.csv - Companies also matching secondary keywords
- secondary_list.json - Same in JSON format

## Features
- Keyword-based search
- Location filtering
- Rate limiting (2000ms delay)
- CSV & JSON export
- Comprehensive error handling`,
  },
  {
    id: "tickets-bot",
    title: "Ticket Bot GUI",
    category: "Desktop Application",
    shortDescription: "Electron-based ticket booking control panel with real-time monitoring.",
    description:
      "A full-featured Electron desktop app with Express backend and Socket.IO for real-time monitoring of multi-account ticket booking automation. Includes live logs, ticket transfers, and account management.",
    image: "/projects/tickets.png",
    images: ["/projects/tickets.png", "/projects/tickets-1.png"],
    tags: ["Electron", "Express", "Socket.IO", "Playwright", "React"],
    year: "2025",
    libraries: ["electron", "express", "socket.io", "playwright", "node-gyp"],
    installation: "npm install\nnpm start",
    videoUrl: "https://www.youtube.com/embed/7fKdcWR23bY",
    readme: `# Ticket Bot GUI

Advanced ticket booking control panel with Electron desktop app.

## Features
- 📋 Multi-account management (6-7 simultaneous)
- 🚀 One-click bot launcher
- 📊 Real-time monitoring dashboard
- 💸 Ticket transfer system
- ⚙️ Global settings management
- ♥️ Live log streaming with filtering

## Installation

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Start the App
\`\`\`bash
npm start
\`\`\`

## Folder Structure
\`\`\`
tickets/
├── main.js              # Electron entry
├── server.js            # Express + Socket.io
├── package.json
├── src/
│   ├── bot-engine.js    # Playwright automation
│   └── account-manager.js
├── ui/
│   ├── index.html       # Control panel
│   ├── styles.css
│   └── app.js           # Frontend logic
└── data/
    ├── accounts.json
    └── settings.json
\`\`\`

## Usage
1. Add accounts in Accounts tab
2. Configure settings
3. Click "Start All" in Launcher
4. Monitor in real-time`,
  },
  // ─────────────────────────────────────────────────────────────────
  // ADDITIONAL PROJECTS (Hidden by default, shown with "Show all" toggle)
  // ─────────────────────────────────────────────────────────────────
  {
    id: "script-executor",
    title: "Script Executor Extension",
    category: "Browser Extension",
    description:
      "A Chrome extension that injects and runs custom scripts in-page, with a clean popup editor, saved snippets, and one-click execution.",
    image: "/projects/executor.png",
    images: ["/projects/executor.png", "/projects/executor-1.png", "/projects/executor-2.png"],
    tags: ["Chrome Extension", "JavaScript", "Manifest V3"],
    year: "2025",
  },
  {
    id: "bettor-telegram",
    title: "Bettor → Telegram Bot",
    category: "Automation Bot",
    description:
      "Monitors live sports wagers in real time and pushes instant, formatted alerts to Telegram so users never miss a betting opportunity.",
    image: "/projects/telegram-bot.png",
    images: ["/projects/telegram-bot.png", "/projects/telegram-bot-1.png", "/projects/telegram-bot-2.png", "/projects/telegram-bot-3.png"],
    tags: ["Python", "Telegram API", "Web Scraping"],
    year: "2025",
    videoUrl: "https://www.youtube.com/embed/kL7V27VmI5Q",
  },
  {
    id: "trendyol-automation",
    title: "Trendyol Automation",
    category: "E-Commerce Automation",
    description:
      "An end-to-end Playwright automation for the Trendyol marketplace — handling listings, data sync, and repetitive seller tasks on autopilot.",
    image: "/projects/trendyol.png",
    images: ["/projects/trendyol.png", "/projects/trendyol-1.png"],
    tags: ["Python", "Playwright", "Automation"],
    year: "2024",
    videoUrl: "https://www.youtube.com/embed/1www6yQfxJ0",
  },
  {
    id: "amazon-review-scraper",
    title: "Amazon Review Scraper",
    category: "Data Scraping",
    description:
      "A resilient scraper that extracts product reviews, ratings, and metadata from Amazon at scale and exports clean, structured datasets.",
    image: "/projects/review-scraper.png",
    images: ["/projects/review-scraper.png"],
    tags: ["Python", "Data Mining", "CSV Export"],
    year: "2024",
    videoUrl: "https://www.youtube.com/embed/RigoT_Zd2n8",
  },
]

export type ProjectVideo = {
  title: string
  description: string
  // Paste a YouTube or Loom embed URL here (e.g. https://www.youtube.com/embed/VIDEO_ID
  // or https://www.loom.com/embed/VIDEO_ID). Leave empty to show a "coming soon" placeholder.
  embedUrl: string
}

export const videos: ProjectVideo[] = [
  {
    title: "Ticket Bot GUI — Live Demo",
    description: "Real-time multi-account ticket automation dashboard and monitoring system.",
    embedUrl: "https://www.youtube.com/embed/7fKdcWR23bY",
  },
  {
    title: "Bettor → Telegram Bot — Live Alerts",
    description: "The bot detecting live wagers and firing formatted alerts to Telegram.",
    embedUrl: "https://www.youtube.com/embed/kL7V27VmI5Q",
  },
  {
    title: "Trendyol Automation — In Action",
    description: "Playwright driving the Trendyol seller dashboard end to end.",
    embedUrl: "https://www.youtube.com/embed/1www6yQfxJ0",
  },
  {
    title: "Amazon Review Scraper — Run",
    description: "Scraping reviews at scale and exporting a clean CSV dataset.",
    embedUrl: "https://www.youtube.com/embed/RigoT_Zd2n8",
  },
]

export type Service = {
  title: string
  description: string
}

export const services: Service[] = [
  {
    title: "n8n & Workflow Automation",
    description:
      "Custom n8n workflows that connect your tools, automate repetitive work, and let your business run on autopilot.",
  },
  {
    title: "AI Agents & Chatbots",
    description:
      "AI agents, voice agents (Vapi), and chatbots built with OpenAI and Claude that handle support, sales, and operations.",
  },
  {
    title: "Web Scraping & Data Mining",
    description:
      "Resilient scrapers and crawlers that extract, clean, and deliver structured data from any site at scale.",
  },
  {
    title: "Bots & Integrations",
    description:
      "Telegram/Discord bots, browser extensions, Zapier and Make integrations, custom APIs, and webhooks wired to your stack.",
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "opsubi built our scraping pipeline exactly to spec and delivered ahead of schedule. The data has been rock-solid and clean ever since.",
    name: "Verified Buyer",
    role: "Data Operations",
  },
  {
    quote:
      "The Telegram alert bot completely changed how fast we react. Clear communication throughout and it just works, 24/7.",
    name: "Verified Buyer",
    role: "Sports Analytics",
  },
  {
    quote:
      "Knows automation inside out. Took our messy manual process and turned it into a clean n8n workflow that saves us hours every day.",
    name: "Verified Buyer",
    role: "Agency Founder",
  },
]
