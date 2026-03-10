// ═══════════════════════════════════════════════════════
//  MARGAIAN PIPELINE DATA LAYER
//  Supabase-ready with local fallback for development
// ═══════════════════════════════════════════════════════

export const CATEGORIES = ["Real Estate", "Tech", "Energy", "Healthcare", "Finance", "Infrastructure"];
export const LOCATIONS = ["New York", "Austin", "Miami", "Los Angeles", "Chicago", "London", "Dubai"];
export const RISK_LEVELS = ["Low", "Medium", "High"];

// Seed data for development / demo mode
export const SEED_OPPORTUNITIES = [
  { id: 1, name: "Greenfield Solar Array - West TX", category: "Energy", location: "Austin", capitalRequired: 250000, riskLevel: "Medium", marketGrowth: 88, capitalEfficiency: 72, timing: 91, strategicRelevance: 65, source: "manual", created_at: "2026-03-01" },
  { id: 2, name: "Mixed-Use Development - LIC Queens", category: "Real Estate", location: "New York", capitalRequired: 500000, riskLevel: "High", marketGrowth: 76, capitalEfficiency: 81, timing: 68, strategicRelevance: 90, source: "manual", created_at: "2026-03-02" },
  { id: 3, name: "AI Diagnostics Series A", category: "Healthcare", location: "Los Angeles", capitalRequired: 100000, riskLevel: "High", marketGrowth: 95, capitalEfficiency: 60, timing: 85, strategicRelevance: 70, source: "manual", created_at: "2026-03-03" },
  { id: 4, name: "Treasury-Backed Bridge Fund", category: "Finance", location: "New York", capitalRequired: 50000, riskLevel: "Low", marketGrowth: 42, capitalEfficiency: 90, timing: 55, strategicRelevance: 80, source: "manual", created_at: "2026-03-04" },
  { id: 5, name: "EV Charging Network - Southeast", category: "Infrastructure", location: "Miami", capitalRequired: 350000, riskLevel: "Medium", marketGrowth: 82, capitalEfficiency: 68, timing: 78, strategicRelevance: 75, source: "manual", created_at: "2026-03-05" },
  { id: 6, name: "PropTech SaaS Platform", category: "Tech", location: "Chicago", capitalRequired: 150000, riskLevel: "Medium", marketGrowth: 79, capitalEfficiency: 85, timing: 72, strategicRelevance: 60, source: "manual", created_at: "2026-03-06" },
  { id: 7, name: "Medical Office REIT - Sunbelt", category: "Real Estate", location: "Miami", capitalRequired: 200000, riskLevel: "Low", marketGrowth: 58, capitalEfficiency: 78, timing: 62, strategicRelevance: 85, source: "manual", created_at: "2026-03-07" },
  { id: 8, name: "Lithium Extraction JV - Nevada", category: "Energy", location: "Los Angeles", capitalRequired: 750000, riskLevel: "High", marketGrowth: 92, capitalEfficiency: 55, timing: 94, strategicRelevance: 72, source: "manual", created_at: "2026-03-08" },
  { id: 9, name: "Fintech Remittance Corridor", category: "Finance", location: "Dubai", capitalRequired: 120000, riskLevel: "Medium", marketGrowth: 85, capitalEfficiency: 77, timing: 80, strategicRelevance: 88, source: "manual", created_at: "2026-03-09" },
  { id: 10, name: "Modular Housing - London Zone 3", category: "Real Estate", location: "London", capitalRequired: 400000, riskLevel: "Medium", marketGrowth: 70, capitalEfficiency: 74, timing: 66, strategicRelevance: 78, source: "manual", created_at: "2026-03-10" },
];

// Portfolio seed data
export const SEED_PORTFOLIO = [
  { id: 1, dealName: "Treasury-Backed Bridge Fund", sector: "Finance", geography: "New York", invested: 25000, currentValue: 26800, status: "active", date: "2026-01-15" },
  { id: 2, dealName: "Medical Office REIT - Sunbelt", sector: "Real Estate", geography: "Miami", invested: 40000, currentValue: 42500, status: "active", date: "2026-02-01" },
  { id: 3, dealName: "PropTech SaaS Platform", sector: "Tech", geography: "Chicago", invested: 15000, currentValue: 14200, status: "active", date: "2026-02-20" },
];

export function fmt(n) {
  return "$" + n.toLocaleString();
}

export function pctChange(invested, current) {
  if (!invested) return 0;
  return ((current - invested) / invested * 100).toFixed(1);
}
