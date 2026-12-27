'use strict';
// Command-line door to transactionService.js
// Usage: node hisab.js <command> '<json>'
const fs = require('fs');
const os = require('os');
const path = require('path');
const Database = require('better-sqlite3');
const service = require('./transactionService');

// Records live in the home folder, so reinstalling the skill does not erase them
const dir = process.env.HISABBOT_DIR || path.join(os.homedir(), '.hisabbot');
fs.mkdirSync(dir, { recursive: true });
const db = new Database(path.join(dir, 'hisab.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    type         TEXT    NOT NULL CHECK(type IN ('Income', 'Expense')),
    amount       INTEGER NOT NULL,
    item         TEXT    NOT NULL,
    payment_mode TEXT    NOT NULL,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
`);

const commands = {
  add: (d) => service.createTransaction(db, d),
  today: () => service.getSummary(db),
  list: (d) => service.getTransactions(db, d),
  range: (d) => service.getSummaryRange(db, d.from, d.to, { item: d.item, type: d.type }),
  update: (d) => service.updateTransaction(db, d.id, d),
  delete: (d) => service.deleteTransaction(db, d.id),
};

const [name, json = '{}'] = process.argv.slice(2);
let result;
try {
  if (!Object.hasOwn(commands, name)) {
    throw new Error(`Unknown command. Use: ${Object.keys(commands).join(', ')}`);
  }
  result = commands[name](JSON.parse(json));
} catch (error) {
  result = { status: 400, body: { error: error.message } };
}
console.log(JSON.stringify(result.body, null, 2));
if (result.status >= 400) process.exitCode = 1;
