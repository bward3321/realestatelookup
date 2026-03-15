# Settle — Neighborhood Scorecard MVP

AI-powered neighborhood intelligence for homebuyers. Enter any town, city, or zip code and get a comprehensive scorecard covering schools, transit, safety, demographics, and more.

## Tech Stack
- **Frontend**: React + Vite
- **Backend**: Vercel Serverless Functions
- **AI**: Claude API with web search for real-time neighborhood research

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
Create a `.env.local` file:
```
ANTHROPIC_API_KEY=your-api-key-here
```

### 3. Run locally
```bash
npm run dev
```

### 4. Deploy to Vercel
Push to GitHub — Vercel auto-deploys. Make sure to add `ANTHROPIC_API_KEY` as an environment variable in your Vercel project settings.

## Project Structure
```
├── api/
│   └── scorecard.js      # Serverless function — proxies Claude API
├── src/
│   ├── App.jsx            # Main scorecard application
│   └── main.jsx           # React entry point
├── public/
│   └── favicon.svg
├── index.html
├── vercel.json            # Vercel routing config
└── package.json
```
