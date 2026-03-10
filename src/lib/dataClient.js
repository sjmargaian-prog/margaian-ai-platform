// ═══════════════════════════════════════════════════════
//  MARGAIAN DATA CLIENT
//  Supabase integration layer with local fallback
// ═══════════════════════════════════════════════════════
//
//  SUPABASE SETUP:
//  Run this SQL in your Supabase SQL editor to create tables:
//
//  -- Opportunities pipeline
//  CREATE TABLE opportunities (
//    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//    name TEXT NOT NULL,
//    category TEXT NOT NULL,
//    location TEXT NOT NULL,
//    capital_required INTEGER NOT NULL,
//    risk_level TEXT CHECK (risk_level IN ('Low', 'Medium', 'High')),
//    market_growth INTEGER CHECK (market_growth BETWEEN 0 AND 100),
//    capital_efficiency INTEGER CHECK (capital_efficiency BETWEEN 0 AND 100),
//    timing INTEGER CHECK (timing BETWEEN 0 AND 100),
//    strategic_relevance INTEGER CHECK (strategic_relevance BETWEEN 0 AND 100),
//    source TEXT DEFAULT 'manual',
//    status TEXT DEFAULT 'active',
//    notes TEXT,
//    created_at TIMESTAMPTZ DEFAULT NOW(),
//    updated_at TIMESTAMPTZ DEFAULT NOW()
//  );
//
//  -- Score history (for tracking score changes over time)
//  CREATE TABLE score_history (
//    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//    opportunity_id UUID REFERENCES opportunities(id),
//    score INTEGER NOT NULL,
//    breakdown JSONB,
//    scored_at TIMESTAMPTZ DEFAULT NOW()
//  );
//
//  -- Pipeline ingestion log
//  CREATE TABLE ingestion_log (
//    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//    source TEXT NOT NULL,
//    records_added INTEGER DEFAULT 0,
//    records_updated INTEGER DEFAULT 0,
//    errors JSONB,
//    ingested_at TIMESTAMPTZ DEFAULT NOW()
//  );
//
//  -- Portfolio tracking
//  CREATE TABLE portfolio (
//    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//    deal_name TEXT NOT NULL,
//    sector TEXT NOT NULL,
//    geography TEXT NOT NULL,
//    invested NUMERIC NOT NULL,
//    current_value NUMERIC NOT NULL,
//    status TEXT DEFAULT 'active',
//    entry_date DATE NOT NULL,
//    notes TEXT,
//    created_at TIMESTAMPTZ DEFAULT NOW(),
//    updated_at TIMESTAMPTZ DEFAULT NOW()
//  );
//
//  -- Future: alerts table
//  CREATE TABLE alerts (
//    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//    type TEXT NOT NULL,
//    title TEXT NOT NULL,
//    body TEXT,
//    opportunity_id UUID REFERENCES opportunities(id),
//    read BOOLEAN DEFAULT FALSE,
//    created_at TIMESTAMPTZ DEFAULT NOW()
//  );
//
//  -- Enable RLS
//  ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
//  ALTER TABLE score_history ENABLE ROW LEVEL SECURITY;
//  ALTER TABLE ingestion_log ENABLE ROW LEVEL SECURITY;
//  ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
//  ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
//
// ═══════════════════════════════════════════════════════

const SUPABASE_URL = import.meta.env?.VITE_SUPABASE_URL || "";
const SUPABASE_KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY || "";

const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

async function supabaseFetch(path, options = {}) {
  if (!isSupabaseConfigured) return null;

  const url = `${SUPABASE_URL}/rest/v1/${path}`;
  const headers = {
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    "Prefer": options.prefer || "return=representation",
    ...options.headers,
  };

  const res = await fetch(url, { ...options, headers });
  if (!res.ok) throw new Error(`Supabase error: ${res.status} ${res.statusText}`);
  return res.json();
}

// ─── OPPORTUNITIES ───
export async function fetchOpportunities() {
  if (!isSupabaseConfigured) return null;
  return supabaseFetch("opportunities?status=eq.active&order=created_at.desc");
}

export async function insertOpportunity(opp) {
  return supabaseFetch("opportunities", {
    method: "POST",
    body: JSON.stringify(opp),
  });
}

export async function updateOpportunity(id, updates) {
  return supabaseFetch(`opportunities?id=eq.${id}`, {
    method: "PATCH",
    body: JSON.stringify({ ...updates, updated_at: new Date().toISOString() }),
  });
}

// ─── SCORE HISTORY ───
export async function logScore(opportunityId, score, breakdown) {
  return supabaseFetch("score_history", {
    method: "POST",
    body: JSON.stringify({
      opportunity_id: opportunityId,
      score,
      breakdown,
    }),
  });
}

// ─── INGESTION ───
export async function logIngestion(source, added, updated, errors = null) {
  return supabaseFetch("ingestion_log", {
    method: "POST",
    body: JSON.stringify({
      source,
      records_added: added,
      records_updated: updated,
      errors,
    }),
  });
}

// ─── PORTFOLIO ───
export async function fetchPortfolio() {
  if (!isSupabaseConfigured) return null;
  return supabaseFetch("portfolio?order=entry_date.desc");
}

export async function insertPortfolioEntry(entry) {
  return supabaseFetch("portfolio", {
    method: "POST",
    body: JSON.stringify(entry),
  });
}

// ─── ALERTS ───
export async function fetchAlerts() {
  if (!isSupabaseConfigured) return null;
  return supabaseFetch("alerts?read=eq.false&order=created_at.desc&limit=20");
}

// ─── STATUS ───
export function getConnectionStatus() {
  return isSupabaseConfigured ? "supabase" : "local";
}
