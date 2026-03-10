# Margaian AI Platform v2.0

Investment intelligence platform with AI-powered deal analysis, portfolio tracking, and automated pipeline ingestion.

## Architecture

```
margaian/
  src/
    api/
      chat.js          # Claude API communication
      ingest.js         # Deal ingestion pipeline + validation
    lib/
      scoring.js        # Scoring engine (weights, breakdown, grades)
      pipeline.js       # Pipeline data constants + seed data
      dataClient.js     # Supabase integration layer (with SQL schema)
    components/         # (Future: break out from single-file artifact)
      PipelineDashboard
      OpportunityTable
      DealAnalyzer
      PortfolioTracker
      AIConsole
      TopBar
    hooks/              # (Future: custom React hooks)
    styles/             # (Future: extracted CSS modules)
  public/
  .env.example
  package.json
  vite.config.js
```

## Modules

### Scoring Engine (`lib/scoring.js`)
Weights: Market Growth 25%, Capital Efficiency 25%, Risk Level 20%, Timing 15%, Strategic 15%.
Functions: `computeScore()`, `breakdownScore()`, `scoreColor()`, `scoreGrade()`

### Data Client (`lib/dataClient.js`)
Supabase REST integration with local fallback. Full SQL schema included as comments.
Tables: `opportunities`, `score_history`, `ingestion_log`, `portfolio`, `alerts`

### Ingestion API (`api/ingest.js`)
Validates and scores incoming deals. Supports manual entry and CSV parsing.
Future sources: Real Estate Scanner, Startup Deal Sourcing, Macro Intelligence, Automated Alerts.

### Chat API (`api/chat.js`)
Margaian Intelligence system prompt with four domains and structured deal analysis format.

## Setup

```bash
npm install
cp .env.example .env.local
# Add Supabase credentials (optional)
npm run dev
```

## Supabase Setup

1. Create a new Supabase project
2. Run the SQL schema from `src/lib/dataClient.js` in the SQL editor
3. Copy your project URL and anon key to `.env.local`
4. The app auto-detects Supabase and switches from local seed data

## Future Expansion

The architecture is designed for:
- **Real Estate Scanner**: MLS/Zillow/Redfin data ingestion
- **Startup Deal Sourcing**: AngelList/Crunchbase feeds
- **Macro Intelligence**: FRED/BLS/Treasury data integration
- **Automated Alerts**: Opportunity scoring threshold notifications
- **Multi-user**: Supabase RLS policies are pre-configured
