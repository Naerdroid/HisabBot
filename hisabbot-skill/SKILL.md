---
name: hisabbot
description: Records income and expenses from everyday sentences in English or Roman Urdu into a local SQLite database, and reports totals. Use when the user says they spent, paid, bought, earned, sold or received money, or asks about today's hisab, totals, profit or past transactions.
---

# HisabBot

## Setup (first time only)
Run `npm install` in this skill's folder. Needs Node.js.

## Commands
Run from this folder as `node scripts/hisab.js <command> '<json>'`.

| Command | JSON |
|---|---|
| add | {"type":"Expense","amount":1500,"item":"clothes","payment_mode":"Cash"} |
| today | none |
| list | {"search":"food","from":"2026-12-01","to":"2026-12-31"} (all optional) |
| range | {"from":"2026-12-01","to":"2026-12-31"} (item and type optional) |
| update | {"id":3,"amount":1200} |
| delete | {"id":3} |

## Rules
- type is "Income" or "Expense". amount is a whole number above 0.
- If the amount, the item or the payment mode is missing, ask. Do not guess.
- Before update or delete, find the record with list and confirm it with the user.
- Report only numbers returned by the script.
- `today` also returns all-time totals. For "today", use the fields starting with today_.

## Examples
- "I spent 1,500 on clothes, cash" -> add Expense, 1500, clothes, Cash
- "Aaj 500 ka khana khaya, easypaisa se" -> add Expense, 500, food, Easypaisa
- "How much did I spend today?" -> today, answer with today_expense
