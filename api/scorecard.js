export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { query } = req.body;
  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid query' });
  }

  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
  if (!ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured' });
  }

  const systemPrompt = `You are a neighborhood data researcher. Given a town name or zip code, use web search to find real, current data and return a JSON scorecard. Search for the town's schools, crime stats, demographics, transit options, flood risk, and walkability. Run multiple searches to gather comprehensive data.

Return ONLY valid JSON (no markdown, no backticks, no preamble) in this exact structure:
{
  "name": "Town Name",
  "zip": "12345",
  "county": "County Name",
  "state": "ST",
  "pop": "12,345",
  "tagline": "A short evocative 6-10 word description of this place's character",
  "overallGrade": "B+",
  "overallScore": 82,
  "sections": {
    "schools": {
      "grade": "B+", "score": 84, "color": "#10b981",
      "summary": "Brief 8-12 word summary",
      "metrics": [
        {"label": "Avg. GreatSchools Rating", "value": "7/10", "icon": "🏫"},
        {"label": "Top Nearby School", "value": "School Name (8/10)", "icon": "⭐"},
        {"label": "Schools within 5mi", "value": "14", "icon": "📍"},
        {"label": "Households w/ Children", "value": "34%", "icon": "👨‍👩‍👧"},
        {"label": "Parks & Playgrounds", "value": "8 within 3mi", "icon": "🌳"},
        {"label": "Libraries", "value": "2 within 5mi", "icon": "📚"}
      ],
      "details": [{"name": "School Name", "rating": 8, "distance": "0.8 mi", "type": "Public"}]
    },
    "commute": {
      "grade": "B", "score": 76, "color": "#3b82f6",
      "summary": "Brief 8-12 word summary",
      "metrics": [
        {"label": "Walk Score", "value": "62 / Somewhat Walkable", "icon": "🚶"},
        {"label": "Transit Score", "value": "31 / Some Transit", "icon": "🚌"},
        {"label": "Bike Score", "value": "41 / Bikeable", "icon": "🚲"},
        {"label": "Nearest Train/Station", "value": "Station Name (X mi)", "icon": "🚂"},
        {"label": "Train → Nearest Major City", "value": "~82 min", "icon": "🏙️"},
        {"label": "Drive → Nearest Major City", "value": "~48 min", "icon": "🚗"}
      ],
      "details": [{"name": "Station Name", "distance": "4.2 mi", "line": "Line Name", "time": "82 min to destination"}]
    },
    "safety": {
      "grade": "B+", "score": 83, "color": "#f59e0b",
      "summary": "Brief 8-12 word summary",
      "metrics": [
        {"label": "Violent Crime Index", "value": "18 (nat'l avg: 23)", "icon": "🛡️"},
        {"label": "Property Crime Index", "value": "22 (nat'l avg: 35)", "icon": "🔒"},
        {"label": "FEMA Flood Zone", "value": "Zone X (Minimal)", "icon": "🌊"},
        {"label": "Flood Risk", "value": "Description", "icon": "⚠️"},
        {"label": "Air Quality Index", "value": "Good (AQI 38)", "icon": "💨"},
        {"label": "Superfund Sites", "value": "0 within 3mi", "icon": "☣️"}
      ],
      "details": []
    },
    "demographics": {
      "grade": "B", "score": 78, "color": "#8b5cf6",
      "summary": "Brief 8-12 word summary",
      "metrics": [
        {"label": "Median Household Income", "value": "$78,400", "icon": "💰"},
        {"label": "Median Home Price", "value": "$365,000", "icon": "🏠"},
        {"label": "Property Tax Rate", "value": "2.41%", "icon": "📋"},
        {"label": "Owner-Occupied", "value": "68%", "icon": "🔑"},
        {"label": "College Educated", "value": "38%", "icon": "🎓"},
        {"label": "Population Growth (5yr)", "value": "+2.1%", "icon": "📈"}
      ],
      "incomeBreakdown": [
        {"bracket": "<$35k", "pct": 18}, {"bracket": "$35-75k", "pct": 28},
        {"bracket": "$75-125k", "pct": 31}, {"bracket": "$125-200k", "pct": 16}, {"bracket": "$200k+", "pct": 7}
      ]
    }
  }
}

RULES:
- Use web search for REAL data. Search school ratings, census demographics, crime stats, walk score, flood zones, transit.
- Use REAL school names, station names, statistics. Do multiple searches.
- Grades: A+, A, A-, B+, B, B-, C+, C, C-, D+, D, D-, or F. Scores: 0-100.
- Colors MUST be: schools="#10b981", commute="#3b82f6", safety="#f59e0b", demographics="#8b5cf6".
- incomeBreakdown pct values sum to ~100. Include 3-5 real schools, 2-3 transit stations.
- overallScore = weighted avg: schools 30%, safety 25%, demographics 25%, commute 20%.
- Return ONLY JSON.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: systemPrompt,
        messages: [{ role: "user", content: `Generate a comprehensive neighborhood scorecard for: ${query}. Use web search extensively to find real data.` }],
        tools: [{ type: "web_search_20250305", name: "web_search" }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", response.status, errText);
      return res.status(502).json({ error: `Anthropic API error: ${response.status}` });
    }

    const data = await response.json();
    const textBlocks = data.content.filter(b => b.type === "text").map(b => b.text).join("");
    const cleaned = textBlocks.replace(/```json|```/g, "").trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      return res.status(500).json({ error: "Could not parse scorecard data" });
    }

    const scorecard = JSON.parse(jsonMatch[0]);
    return res.status(200).json(scorecard);

  } catch (err) {
    console.error("Scorecard API error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
