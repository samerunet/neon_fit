
import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync('neonfit.db');

export function initDb() {
  db.execSync(`
    PRAGMA journal_mode = wal;
    CREATE TABLE IF NOT EXISTS weigh_ins (id INTEGER PRIMARY KEY NOT NULL, date TEXT NOT NULL, kg REAL NOT NULL);
    CREATE TABLE IF NOT EXISTS meals (id INTEGER PRIMARY KEY NOT NULL, date TEXT, name TEXT, kcal INTEGER, protein REAL, carbs REAL, fat REAL);
    CREATE TABLE IF NOT EXISTS prefs (k TEXT PRIMARY KEY NOT NULL, v TEXT);
  `);
}

export function setPref(key: string, value: string) {
  db.runSync('INSERT OR REPLACE INTO prefs (k,v) VALUES (?,?)', [key, value]);
}
export function getPref(key: string) {
  const rs = db.getFirstSync('SELECT v FROM prefs WHERE k=?', [key]) as any;
  return rs?.v ?? null;
}
