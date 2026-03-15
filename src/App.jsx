import { useState, useEffect, useCallback } from "react";

const SECTION_META = {
  schools: { icon: "🎓", title: "Schools & Family", key: "schools" },
  commute: { icon: "🚂", title: "Commute & Transit", key: "commute" },
  safety: { icon: "🛡️", title: "Safety & Environment", key: "safety" },
  demographics: { icon: "📊", title: "Demographics & Income", key: "demographics" },
};

const SAMPLE_TOWNS = {
  wappingers: {
    name: "Wappingers Falls", zip: "12590", county: "Dutchess County", state: "NY",
    pop: "6,048", tagline: "Small-town charm, solid schools, river access",
    overallGrade: "B+", overallScore: 82,
    sections: {
      schools: { grade: "B+", score: 84, color: "#10b981", summary: "Strong public schools with several high-performers nearby", metrics: [{ label: "Avg. GreatSchools Rating", value: "7/10", icon: "🏫" }, { label: "Top Nearby School", value: "Wappingers Jr. High (8/10)", icon: "⭐" }, { label: "Schools within 5mi", value: "14", icon: "📍" }, { label: "Households w/ Children", value: "34%", icon: "👨‍👩‍👧" }, { label: "Parks & Playgrounds", value: "8 within 3mi", icon: "🌳" }, { label: "Libraries", value: "2 within 5mi", icon: "📚" }], details: [{ name: "Wappingers Jr. High School", rating: 8, distance: "0.8 mi", type: "Public" }, { name: "Gayhead Elementary", rating: 7, distance: "1.2 mi", type: "Public" }, { name: "Van Wyck Jr. High", rating: 7, distance: "2.1 mi", type: "Public" }, { name: "Roy C. Ketcham High", rating: 6, distance: "3.4 mi", type: "Public" }] },
      commute: { grade: "B", score: 76, color: "#3b82f6", summary: "Metro North accessible, car-dependent day to day", metrics: [{ label: "Walk Score", value: "62 / Somewhat Walkable", icon: "🚶" }, { label: "Transit Score", value: "31 / Some Transit", icon: "🚌" }, { label: "Bike Score", value: "41 / Bikeable", icon: "🚲" }, { label: "Nearest Train", value: "New Hamburg (4.2 mi)", icon: "🚂" }, { label: "Train → Grand Central", value: "~82 min", icon: "🏙️" }, { label: "Drive → White Plains", value: "~48 min", icon: "🚗" }], details: [{ name: "New Hamburg Station", distance: "4.2 mi", line: "Metro North — Hudson", time: "82 min to GCT" }, { name: "Beacon Station", distance: "8.1 mi", line: "Metro North — Hudson", time: "78 min to GCT" }] },
      safety: { grade: "B+", score: 83, color: "#f59e0b", summary: "Low crime, moderate flood risk near creek areas", metrics: [{ label: "Violent Crime Index", value: "18 (nat'l avg: 23)", icon: "🛡️" }, { label: "Property Crime Index", value: "22 (nat'l avg: 35)", icon: "🔒" }, { label: "FEMA Flood Zone", value: "Zone X (Minimal)", icon: "🌊" }, { label: "Flood Risk Near Creek", value: "Moderate — Zone AE along Wappinger Creek", icon: "⚠️" }, { label: "Air Quality Index", value: "Good (AQI 38)", icon: "💨" }, { label: "Superfund Sites", value: "0 within 3mi", icon: "☣️" }], details: [] },
      demographics: { grade: "B", score: 78, color: "#8b5cf6", summary: "Middle-income, stable, high homeownership", metrics: [{ label: "Median Household Income", value: "$78,400", icon: "💰" }, { label: "Median Home Price", value: "$365,000", icon: "🏠" }, { label: "Property Tax Rate", value: "2.41%", icon: "📋" }, { label: "Owner-Occupied", value: "68%", icon: "🔑" }, { label: "College Educated", value: "38%", icon: "🎓" }, { label: "Population Growth (5yr)", value: "+2.1%", icon: "📈" }], incomeBreakdown: [{ bracket: "<$35k", pct: 18 }, { bracket: "$35-75k", pct: 28 }, { bracket: "$75-125k", pct: 31 }, { bracket: "$125-200k", pct: 16 }, { bracket: "$200k+", pct: 7 }] }
    }
  },
  hopewell: {
    name: "Hopewell Junction", zip: "12533", county: "Dutchess County", state: "NY",
    pop: "18,903", tagline: "Suburban feel, top-tier schools, family-oriented",
    overallGrade: "A-", overallScore: 88,
    sections: {
      schools: { grade: "A", score: 93, color: "#10b981", summary: "Excellent schools — Wappingers CSD is a regional standout", metrics: [{ label: "Avg. GreatSchools Rating", value: "8/10", icon: "🏫" }, { label: "Top Nearby School", value: "John Jay High (9/10)", icon: "⭐" }, { label: "Schools within 5mi", value: "11", icon: "📍" }, { label: "Households w/ Children", value: "41%", icon: "👨‍👩‍👧" }, { label: "Parks & Playgrounds", value: "6 within 3mi", icon: "🌳" }, { label: "Libraries", value: "2 within 5mi", icon: "📚" }], details: [{ name: "John Jay High School", rating: 9, distance: "1.1 mi", type: "Public" }, { name: "Fishkill Plains Elementary", rating: 8, distance: "1.8 mi", type: "Public" }, { name: "Gayhead Elementary", rating: 7, distance: "3.2 mi", type: "Public" }] },
      commute: { grade: "C+", score: 64, color: "#3b82f6", summary: "Car-dependent — train stations require a drive", metrics: [{ label: "Walk Score", value: "22 / Car-Dependent", icon: "🚶" }, { label: "Transit Score", value: "14 / Minimal Transit", icon: "🚌" }, { label: "Bike Score", value: "28 / Minimal", icon: "🚲" }, { label: "Nearest Train", value: "New Hamburg (8.7 mi)", icon: "🚂" }, { label: "Train → Grand Central", value: "~90 min (incl. drive)", icon: "🏙️" }, { label: "Drive → White Plains", value: "~55 min", icon: "🚗" }], details: [{ name: "New Hamburg Station", distance: "8.7 mi", line: "Metro North — Hudson", time: "82 min to GCT" }, { name: "Beacon Station", distance: "12.3 mi", line: "Metro North — Hudson", time: "78 min to GCT" }] },
      safety: { grade: "A", score: 92, color: "#f59e0b", summary: "Very safe, minimal flood risk, clean environment", metrics: [{ label: "Violent Crime Index", value: "8 (nat'l avg: 23)", icon: "🛡️" }, { label: "Property Crime Index", value: "14 (nat'l avg: 35)", icon: "🔒" }, { label: "FEMA Flood Zone", value: "Zone X (Minimal)", icon: "🌊" }, { label: "Flood Risk", value: "Very Low", icon: "✅" }, { label: "Air Quality Index", value: "Good (AQI 32)", icon: "💨" }, { label: "Superfund Sites", value: "0 within 5mi", icon: "☣️" }], details: [] },
      demographics: { grade: "A-", score: 89, color: "#8b5cf6", summary: "Upper-middle income, highly educated, family-centric", metrics: [{ label: "Median Household Income", value: "$112,600", icon: "💰" }, { label: "Median Home Price", value: "$455,000", icon: "🏠" }, { label: "Property Tax Rate", value: "2.68%", icon: "📋" }, { label: "Owner-Occupied", value: "84%", icon: "🔑" }, { label: "College Educated", value: "51%", icon: "🎓" }, { label: "Population Growth (5yr)", value: "+4.3%", icon: "📈" }], incomeBreakdown: [{ bracket: "<$35k", pct: 8 }, { bracket: "$35-75k", pct: 17 }, { bracket: "$75-125k", pct: 32 }, { bracket: "$125-200k", pct: 28 }, { bracket: "$200k+", pct: 15 }] }
    }
  },
  beacon: {
    name: "Beacon", zip: "12508", county: "Dutchess County", state: "NY",
    pop: "13,769", tagline: "Artsy, walkable, revitalized — the Hudson Valley hot spot",
    overallGrade: "B+", overallScore: 81,
    sections: {
      schools: { grade: "B-", score: 72, color: "#10b981", summary: "Improving district, some strong options, mixed ratings", metrics: [{ label: "Avg. GreatSchools Rating", value: "6/10", icon: "🏫" }, { label: "Top Nearby School", value: "Rombout Middle (7/10)", icon: "⭐" }, { label: "Schools within 5mi", value: "9", icon: "📍" }, { label: "Households w/ Children", value: "29%", icon: "👨‍👩‍👧" }, { label: "Parks & Playgrounds", value: "11 within 3mi", icon: "🌳" }, { label: "Libraries", value: "2 within 3mi", icon: "📚" }], details: [{ name: "Rombout Middle School", rating: 7, distance: "0.6 mi", type: "Public" }, { name: "Beacon High School", rating: 6, distance: "1.1 mi", type: "Public" }, { name: "Glenham Elementary", rating: 6, distance: "1.8 mi", type: "Public" }] },
      commute: { grade: "A-", score: 88, color: "#3b82f6", summary: "Best transit in the area — walkable downtown + direct Metro North", metrics: [{ label: "Walk Score", value: "78 / Very Walkable", icon: "🚶" }, { label: "Transit Score", value: "48 / Some Transit", icon: "🚌" }, { label: "Bike Score", value: "62 / Bikeable", icon: "🚲" }, { label: "Nearest Train", value: "Beacon Station (0.4 mi)", icon: "🚂" }, { label: "Train → Grand Central", value: "~78 min", icon: "🏙️" }, { label: "Drive → White Plains", value: "~52 min", icon: "🚗" }], details: [{ name: "Beacon Station", distance: "0.4 mi", line: "Metro North — Hudson", time: "78 min to GCT" }, { name: "New Hamburg Station", distance: "6.2 mi", line: "Metro North — Hudson", time: "82 min to GCT" }] },
      safety: { grade: "B-", score: 71, color: "#f59e0b", summary: "Generally safe downtown, some flood risk along Hudson", metrics: [{ label: "Violent Crime Index", value: "21 (nat'l avg: 23)", icon: "🛡️" }, { label: "Property Crime Index", value: "29 (nat'l avg: 35)", icon: "🔒" }, { label: "FEMA Flood Zone", value: "Mixed — Zone AE along riverfront", icon: "🌊" }, { label: "Flood Risk", value: "High near waterfront, Low inland", icon: "⚠️" }, { label: "Air Quality Index", value: "Good (AQI 35)", icon: "💨" }, { label: "Superfund Sites", value: "1 within 5mi (Dennings Point)", icon: "☣️" }], details: [] },
      demographics: { grade: "B+", score: 80, color: "#8b5cf6", summary: "Gentrifying arts community, rising prices, diverse mix", metrics: [{ label: "Median Household Income", value: "$72,100", icon: "💰" }, { label: "Median Home Price", value: "$425,000", icon: "🏠" }, { label: "Property Tax Rate", value: "2.18%", icon: "📋" }, { label: "Owner-Occupied", value: "54%", icon: "🔑" }, { label: "College Educated", value: "44%", icon: "🎓" }, { label: "Population Growth (5yr)", value: "+8.7%", icon: "📈" }], incomeBreakdown: [{ bracket: "<$35k", pct: 22 }, { bracket: "$35-75k", pct: 26 }, { bracket: "$75-125k", pct: 27 }, { bracket: "$125-200k", pct: 17 }, { bracket: "$200k+", pct: 8 }] }
    }
  }
};

async function fetchScorecard(query) {
  const response = await fetch("/api/scorecard", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query })
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `Server error: ${response.status}`);
  }
  return response.json();
}

/* ─── UI Components ─── */

function GradeRing({ grade, score, size = 72, color, delay = 0 }) {
  const [animScore, setAnimScore] = useState(0);
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  useEffect(() => {
    setAnimScore(0);
    const timer = setTimeout(() => {
      let s = 0;
      const step = () => { s += 2; if (s > score) s = score; setAnimScore(s); if (s < score) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(timer);
  }, [score, delay, grade]);
  const offset = circ - (animScore / 100) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="5" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="5" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.05s linear" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', sans-serif", fontSize: size * 0.36, fontWeight: 700, color }}>{grade}</div>
    </div>
  );
}

function BarChart({ data, color }) {
  const max = Math.max(...data.map(d => d.pct));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100, marginTop: 12 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#475569" }}>{d.pct}%</span>
          <div style={{ width: "100%", maxWidth: 48, height: `${(d.pct / max) * 70}px`, background: `linear-gradient(to top, ${color}, ${color}99)`, borderRadius: "6px 6px 0 0" }} />
          <span style={{ fontSize: 13, color: "#94a3b8", textAlign: "center", lineHeight: 1.2 }}>{d.bracket}</span>
        </div>
      ))}
    </div>
  );
}

function SectionCard({ sectionKey, data, isExpanded, onToggle, delay }) {
  const meta = SECTION_META[sectionKey];
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(false); const t = setTimeout(() => setVisible(true), delay); return () => clearTimeout(t); }, [delay, data]);

  const bgTint = { schools: "rgba(16,185,129,0.04)", commute: "rgba(59,130,246,0.04)", safety: "rgba(245,158,11,0.04)", demographics: "rgba(139,92,246,0.04)" }[sectionKey];

  return (
    <div onClick={onToggle} style={{
      background: isExpanded ? bgTint : "white", borderRadius: 20, padding: isExpanded ? "20px 24px 24px" : "20px 24px",
      cursor: "pointer", boxShadow: isExpanded ? `0 8px 32px ${data.color}15` : "0 2px 12px rgba(0,0,0,0.04)",
      border: isExpanded ? `2px solid ${data.color}30` : "2px solid #f1f5f9",
      transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <GradeRing grade={data.grade} score={data.score} color={data.color} size={64} delay={delay + 200} />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18 }}>{meta.icon}</span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 700, color: "#1e293b" }}>{meta.title}</span>
          </div>
          <div style={{ fontSize: 16, color: "#64748b", marginTop: 3, lineHeight: 1.4 }}>{data.summary}</div>
        </div>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: isExpanded ? `${data.color}15` : "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, color: isExpanded ? data.color : "#94a3b8", transition: "all 0.3s ease", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}>▾</div>
      </div>

      {isExpanded && (
        <div style={{ marginTop: 20, animation: "fadeSlideIn 0.3s ease" }} onClick={e => e.stopPropagation()}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {(data.metrics || []).map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "10px 12px", background: "white", borderRadius: 12, border: "1px solid #f1f5f9" }}>
                <span style={{ fontSize: 19, flexShrink: 0, marginTop: 1 }}>{m.icon}</span>
                <div>
                  <div style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.3 }}>{m.label}</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: "#1e293b", marginTop: 1 }}>{m.value}</div>
                </div>
              </div>
            ))}
          </div>

          {sectionKey === "schools" && data.details && data.details.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8 }}>Nearby Schools</div>
              {data.details.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16, color: "#1e293b" }}>{s.name}</div>
                    <div style={{ fontSize: 14, color: "#94a3b8" }}>{s.type} · {s.distance}</div>
                  </div>
                  <div style={{ background: s.rating >= 8 ? "#dcfce7" : s.rating >= 6 ? "#fef9c3" : "#fee2e2", color: s.rating >= 8 ? "#166534" : s.rating >= 6 ? "#854d0e" : "#991b1b", padding: "3px 12px", borderRadius: 20, fontSize: 15, fontWeight: 700 }}>{s.rating}/10</div>
                </div>
              ))}
            </div>
          )}

          {sectionKey === "commute" && data.details && data.details.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8 }}>Transit Stations</div>
              {data.details.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16, color: "#1e293b" }}>{s.name}</div>
                    <div style={{ fontSize: 14, color: "#94a3b8" }}>{s.line}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#3b82f6" }}>{s.distance}</div>
                    <div style={{ fontSize: 14, color: "#94a3b8" }}>{s.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {sectionKey === "demographics" && data.incomeBreakdown && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 4 }}>Income Distribution</div>
              <BarChart data={data.incomeBreakdown} color={data.color} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CompareView({ towns, onBack }) {
  const sectionKeys = ["schools", "commute", "safety", "demographics"];
  return (
    <div>
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#3b82f6", fontSize: 17, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, marginBottom: 20, fontFamily: "'Outfit', sans-serif", padding: 0 }}>← Back to Scorecard</button>
      <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <div style={{ display: "grid", gridTemplateColumns: `160px repeat(${towns.length}, minmax(150px, 1fr))`, gap: 0, background: "white", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", border: "1px solid #e2e8f0" }}>
          <div style={{ padding: "20px 12px", background: "#f8fafc", borderBottom: "2px solid #e2e8f0" }} />
          {towns.map((t, i) => (
            <div key={i} style={{ padding: "14px 12px", borderBottom: "2px solid #e2e8f0", textAlign: "center", background: "#f8fafc" }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 17, fontWeight: 700, color: "#1e293b" }}>{t.name}</div>
              <div style={{ marginTop: 6, display: "flex", justifyContent: "center" }}>
                <GradeRing grade={t.overallGrade} score={t.overallScore} color="#f43f5e" size={48} delay={100} />
              </div>
            </div>
          ))}
          {sectionKeys.map(sk => (
            <React.Fragment key={sk}>
              <div style={{ padding: "14px 12px", display: "flex", alignItems: "center", gap: 6, borderBottom: "1px solid #f1f5f9", background: "#fafbfc" }}>
                <span style={{ fontSize: 14 }}>{SECTION_META[sk].icon}</span>
                <span style={{ fontSize: 15, fontWeight: 600, color: "#475569" }}>{SECTION_META[sk].title}</span>
              </div>
              {towns.map((t, i) => {
                const sec = t.sections[sk];
                return sec ? (
                  <div key={i} style={{ padding: "12px", textAlign: "center", borderBottom: "1px solid #f1f5f9", borderLeft: "1px solid #f1f5f9" }}>
                    <GradeRing grade={sec.grade} score={sec.score} color={sec.color} size={40} delay={200} />
                    <div style={{ fontSize: 13, color: "#64748b", marginTop: 4, lineHeight: 1.2 }}>{sec.summary}</div>
                  </div>
                ) : <div key={i} style={{ padding: "12px", borderBottom: "1px solid #f1f5f9", borderLeft: "1px solid #f1f5f9", color: "#cbd5e1" }}>—</div>;
              })}
            </React.Fragment>
          ))}
          {[
            { label: "Median Income", get: t => t.sections?.demographics?.metrics?.[0]?.value || "—" },
            { label: "Home Price", get: t => t.sections?.demographics?.metrics?.[1]?.value || "—" },
            { label: "Property Tax", get: t => t.sections?.demographics?.metrics?.[2]?.value || "—" },
            { label: "Walk Score", get: t => (t.sections?.commute?.metrics?.[0]?.value || "—").split("/")[0].trim() },
            { label: "Nearest Train", get: t => t.sections?.commute?.metrics?.[3]?.value || "—" },
            { label: "School Rating", get: t => t.sections?.schools?.metrics?.[0]?.value || "—" },
          ].map((row, ri) => (
            <React.Fragment key={`m-${ri}`}>
              <div style={{ padding: "10px 12px", fontSize: 14, fontWeight: 600, color: "#94a3b8", borderBottom: "1px solid #f1f5f9", background: "#fafbfc", display: "flex", alignItems: "center" }}>{row.label}</div>
              {towns.map((t, i) => (
                <div key={i} style={{ padding: "10px 12px", textAlign: "center", fontSize: 15, fontWeight: 600, color: "#1e293b", borderBottom: "1px solid #f1f5f9", borderLeft: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "center" }}>{row.get(t)}</div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function LoadingScorecard() {
  const messages = ["Searching school ratings...", "Checking flood zones...", "Looking up transit options...", "Pulling census data...", "Analyzing crime statistics...", "Calculating walkability...", "Building your scorecard..."];
  const [msgIdx, setMsgIdx] = useState(0);
  useEffect(() => { const i = setInterval(() => setMsgIdx(p => (p + 1) % messages.length), 2800); return () => clearInterval(i); }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 20px", gap: 20, background: "white", borderRadius: 24, border: "1px solid #e2e8f0" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", border: "4px solid #e2e8f0", borderTopColor: "#3b82f6", animation: "spin 0.9s linear infinite" }} />
      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, color: "#1e293b" }}>Researching neighborhood...</div>
      <div style={{ fontSize: 16, color: "#3b82f6", fontWeight: 500, animation: "fadeSlideIn 0.4s ease", minHeight: 20, textAlign: "center" }} key={msgIdx}>{messages[msgIdx]}</div>
      <div style={{ fontSize: 14, color: "#94a3b8" }}>This usually takes 15-30 seconds</div>
    </div>
  );
}

/* ─── Main App ─── */

export default function App() {
  const [towns, setTowns] = useState({ ...SAMPLE_TOWNS });
  const [activeTown, setActiveTown] = useState("wappingers");
  const [expandedSection, setExpandedSection] = useState(null);
  const [view, setView] = useState("scorecard");
  const [searchInput, setSearchInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = useCallback(async () => {
    const query = searchInput.trim();
    if (!query || isLoading) return;
    setIsLoading(true); setError(null); setView("scorecard"); setExpandedSection(null);
    try {
      const data = await fetchScorecard(query);
      const key = (data.name || query).toLowerCase().replace(/[^a-z0-9]/g, "_").slice(0, 40);
      setTowns(prev => ({ ...prev, [key]: data }));
      setActiveTown(key);
      setSearchInput("");
    } catch (err) {
      console.error("Scorecard error:", err);
      setError(err.message || "Couldn't generate scorecard — try a more specific town name or zip code.");
    } finally { setIsLoading(false); }
  }, [searchInput, isLoading]);

  const removeTown = useCallback((key, e) => {
    e.stopPropagation();
    setTowns(prev => { const next = { ...prev }; delete next[key]; return next; });
    if (activeTown === key) {
      const remaining = Object.keys(towns).filter(k => k !== key);
      setActiveTown(remaining[0] || "");
    }
  }, [activeTown, towns]);

  const town = towns[activeTown];
  const townKeys = Object.keys(towns);
  const allTownsList = townKeys.map(k => towns[k]);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #eef4ff 0%, #f0fdf4 50%, #fefce8 100%)", fontFamily: "'Outfit', -apple-system, sans-serif", padding: "0 0 40px 0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        input::placeholder { color: #94a3b8; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 40%, #1d4ed8 100%)", padding: "24px 32px 28px", borderRadius: "0 0 28px 28px", marginBottom: 24, boxShadow: "0 8px 32px rgba(37,99,235,0.2)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🏡</div>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 32, color: "white", fontWeight: 800, letterSpacing: -0.5 }}>Settle</span>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.15)", padding: "3px 10px", borderRadius: 20, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>MVP</span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1, position: "relative" }}>
              <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()} placeholder="Search any town, city, or zip code..." disabled={isLoading} style={{ width: "100%", padding: "14px 16px 14px 44px", background: "white", border: "2px solid transparent", borderRadius: 14, color: "#1e293b", fontSize: 18, fontFamily: "'Outfit', sans-serif", outline: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} />
              <span style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", fontSize: 17 }}>🔍</span>
            </div>
            <button onClick={handleSearch} disabled={isLoading || !searchInput.trim()} style={{ padding: "14px 28px", background: isLoading ? "#94a3b8" : "white", border: "none", borderRadius: 14, color: isLoading ? "white" : "#2563eb", fontSize: 18, fontWeight: 700, cursor: isLoading ? "not-allowed" : "pointer", fontFamily: "'Outfit', sans-serif", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", whiteSpace: "nowrap" }}>
              {isLoading ? "Researching..." : "Get Scorecard"}
            </button>
          </div>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", marginTop: 10, fontWeight: 500 }}>AI-powered neighborhood research · Schools, transit, safety & demographics</div>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 16px" }}>
        {error && (
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 14, padding: "12px 16px", marginBottom: 16, color: "#dc2626", fontSize: 16, fontWeight: 500, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {error}
            <button onClick={() => setError(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#dc2626", fontSize: 19, padding: 0 }}>×</button>
          </div>
        )}

        {/* Town pills */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          {townKeys.map(key => {
            const t = towns[key];
            const isActive = activeTown === key;
            const isSample = key in SAMPLE_TOWNS;
            return (
              <button key={key} onClick={() => { setActiveTown(key); setExpandedSection(null); setView("scorecard"); }}
                style={{ padding: "10px 16px", background: isActive ? "white" : "rgba(255,255,255,0.65)", border: isActive ? "2px solid #3b82f6" : "2px solid transparent", borderRadius: 14, cursor: "pointer", textAlign: "left", boxShadow: isActive ? "0 4px 16px rgba(59,130,246,0.15)" : "0 1px 4px rgba(0,0,0,0.04)", fontFamily: "'Outfit', sans-serif", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, flexShrink: 0, background: isActive ? "#3b82f6" : "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: isActive ? "white" : "#64748b" }}>{t.overallGrade?.[0]}{t.overallGrade?.includes("-") ? "−" : t.overallGrade?.includes("+") ? "+" : ""}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#1e293b", whiteSpace: "nowrap" }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>{t.zip} · {t.overallGrade}</div>
                </div>
                {!isSample && <span onClick={e => removeTown(key, e)} style={{ color: "#cbd5e1", fontSize: 19, cursor: "pointer", padding: "0 0 0 4px", lineHeight: 1 }}>×</span>}
              </button>
            );
          })}
        </div>

        {/* View toggle */}
        {townKeys.length >= 2 && !isLoading && (
          <div style={{ display: "flex", gap: 6, marginBottom: 20, background: "rgba(255,255,255,0.5)", borderRadius: 14, padding: 4, width: "fit-content" }}>
            <button onClick={() => setView("scorecard")} style={{ padding: "8px 20px", borderRadius: 11, border: "none", cursor: "pointer", fontSize: 16, fontWeight: 600, fontFamily: "'Outfit', sans-serif", background: view === "scorecard" ? "#3b82f6" : "transparent", color: view === "scorecard" ? "white" : "#64748b" }}>Scorecard</button>
            <button onClick={() => setView("compare")} style={{ padding: "8px 20px", borderRadius: 11, border: "none", cursor: "pointer", fontSize: 16, fontWeight: 600, fontFamily: "'Outfit', sans-serif", background: view === "compare" ? "#3b82f6" : "transparent", color: view === "compare" ? "white" : "#64748b" }}>Compare ({townKeys.length})</button>
          </div>
        )}

        {isLoading && <LoadingScorecard />}
        {!isLoading && view === "compare" && <CompareView towns={allTownsList} onBack={() => setView("scorecard")} />}

        {!isLoading && view === "scorecard" && town && (
          <>
            <div style={{ background: "white", borderRadius: 24, padding: "28px 28px", marginBottom: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.04)", border: "1px solid #e2e8f0", position: "relative", overflow: "hidden", animation: "fadeSlideIn 0.4s ease" }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, background: "radial-gradient(circle, rgba(59,130,246,0.06), transparent)", borderRadius: "50%" }} />
              <div style={{ position: "absolute", bottom: -20, left: -20, width: 120, height: 120, background: "radial-gradient(circle, rgba(16,185,129,0.06), transparent)", borderRadius: "50%" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 20, position: "relative" }}>
                <GradeRing grade={town.overallGrade} score={town.overallScore} color="#f43f5e" size={88} delay={0} />
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 36, fontWeight: 800, color: "#0f172a", lineHeight: 1.1, letterSpacing: -0.5 }}>{town.name}</div>
                  <div style={{ fontSize: 16, color: "#64748b", marginTop: 5, fontWeight: 500 }}>{town.zip} · {town.county}, {town.state}{town.pop ? ` · Pop. ${town.pop}` : ""}</div>
                  {town.tagline && <div style={{ fontSize: 16, color: "#3b82f6", fontWeight: 600, marginTop: 6 }}>"{town.tagline}"</div>}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {Object.keys(SECTION_META).map((key, i) => (
                town.sections[key] && <SectionCard key={key + activeTown} sectionKey={key} data={town.sections[key]} isExpanded={expandedSection === key} onToggle={() => setExpandedSection(expandedSection === key ? null : key)} delay={i * 80 + 80} />
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: 28, padding: "16px", fontSize: 14, color: "#94a3b8", lineHeight: 1.6, fontWeight: 500 }}>
              {Object.keys(SAMPLE_TOWNS).includes(activeTown) ? "Sample data for prototype · Settle MVP v0.3" : "AI-researched data · May contain approximations · Settle MVP v0.3"}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
