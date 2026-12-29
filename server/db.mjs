import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { resolve, relative, isAbsolute, sep } from 'node:path';

export function initDb(dataDir, publicDir) {
  const relativePath = relative(publicDir, dataDir);
  if (!relativePath || (!relativePath.startsWith('..'+sep) && relativePath !== '..' && !isAbsolute(relativePath))) {
    throw new Error('DATA_DIR doit être hors de public/.');
  }
  mkdirSync(dataDir, { recursive:true, mode:0o700 });
  const uploads = resolve(dataDir, 'uploads');
  mkdirSync(uploads, { recursive:true, mode:0o700 });
  const db = new DatabaseSync(resolve(dataDir, 'enr2france.sqlite'), { timeout:5000 });
  db.exec(`
    PRAGMA foreign_keys=ON;
    PRAGMA journal_mode=WAL;
    PRAGMA synchronous=FULL;
    CREATE TABLE IF NOT EXISTS audit_requests (
      id TEXT PRIMARY KEY, token_hash TEXT NOT NULL, name TEXT NOT NULL, org TEXT NOT NULL,
      email TEXT NOT NULL, phone TEXT NOT NULL, interest TEXT NOT NULL, message TEXT NOT NULL,
      state TEXT NOT NULL CHECK(state IN ('pending','submitted','deleting')), created INTEGER NOT NULL,
      submitted INTEGER, origin_key TEXT NOT NULL, consent_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS audit_requests_state_time ON audit_requests(state,created);
    CREATE INDEX IF NOT EXISTS audit_requests_submitted ON audit_requests(state,submitted DESC);
    CREATE INDEX IF NOT EXISTS audit_requests_origin_time ON audit_requests(origin_key,created);
    CREATE INDEX IF NOT EXISTS audit_requests_created ON audit_requests(created);
    CREATE TABLE IF NOT EXISTS audit_files (
      id TEXT PRIMARY KEY, request_id TEXT NOT NULL REFERENCES audit_requests(id) ON DELETE CASCADE,
      category TEXT NOT NULL, name TEXT NOT NULL, size INTEGER NOT NULL CHECK(size>0),
      mime TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS audit_files_request ON audit_files(request_id);
    CREATE TABLE IF NOT EXISTS audit_parts (
      file_id TEXT NOT NULL REFERENCES audit_files(id) ON DELETE CASCADE,
      part INTEGER NOT NULL, bytes INTEGER NOT NULL, digest TEXT NOT NULL,
      PRIMARY KEY(file_id,part)
    );
    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash TEXT PRIMARY KEY, admin_fingerprint TEXT NOT NULL, expires INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS admin_sessions_expires ON admin_sessions(expires);
    CREATE TABLE IF NOT EXISTS login_attempts (ip_key TEXT NOT NULL, created INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS login_attempts_ip_time ON login_attempts(ip_key,created);
    CREATE INDEX IF NOT EXISTS login_attempts_time ON login_attempts(created);
  `);
  return {db,uploads};
}

export function transaction(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try {const result=fn(); db.exec('COMMIT'); return result;}
  catch (err) {db.exec('ROLLBACK'); throw err;}
}
