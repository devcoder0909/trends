-- Migration 007: Lead capture & Hair Transplant Turkey assessment inquiries
CREATE TABLE IF NOT EXISTS leads (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  source_page     TEXT    NOT NULL DEFAULT '/hair-transplant-turkey',
  name            TEXT    NOT NULL,
  email           TEXT    NOT NULL,
  whatsapp        TEXT    NOT NULL DEFAULT '',
  hair_loss_stage TEXT    NOT NULL DEFAULT 'Norwood 3-4',
  hair_type       TEXT    NOT NULL DEFAULT 'Straight / Wavy',
  target_area     TEXT    NOT NULL DEFAULT 'Hairline + Crown',
  preferred_tech  TEXT    NOT NULL DEFAULT 'Sapphire FUE',
  travel_window   TEXT    NOT NULL DEFAULT 'Within 1-3 months',
  est_grafts      TEXT    NOT NULL DEFAULT '',
  est_budget      TEXT    NOT NULL DEFAULT '',
  notes           TEXT    NOT NULL DEFAULT '',
  created_at      TEXT    NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);
