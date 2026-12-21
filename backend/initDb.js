import { readFile } from 'node:fs/promises';
import pool from './db.js';

export async function initDb() {
  const schema = await readFile(new URL('./database/schema.sql', import.meta.url), 'utf8');
  const tableStatements = schema
    .replace(/^\s*CREATE DATABASE IF NOT EXISTS[\s\S]*?;\s*/i, '')
    .replace(/^\s*USE\s+[^;]+;\s*/i, '')
    .split(';')
    .map((statement) => statement.trim())
    .filter(Boolean);

  for (const statement of tableStatements) {
    await pool.query(statement);
  }
}
