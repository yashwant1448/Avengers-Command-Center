# Avengers Command Center – Hero Management System

A complete DBMS project for **Project 6: Superhero Management and Mission Tracking System**. The database is the core of the project; the website reads and writes real MySQL records through a Node.js/Express API.

## Stack
- MySQL 8.0+
- Node.js + Express
- mysql2/promise
- HTML, CSS and vanilla JavaScript

## Project structure
```text
Hero_Management_System/
├── server.js
├── package.json
├── .env.example
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── sql/
│   ├── schema_and_seed.sql
│   └── 20_queries.sql
└── docs/
    ├── PROJECT_REPORT.md
    └── ER_DIAGRAM.mmd
```

## Setup (Windows)
1. Install MySQL Server 8.0+ and Node.js LTS.
2. Open MySQL Workbench, open `sql/schema_and_seed.sql`, and execute the entire script. It creates the `hero_management` database, nine tables, constraints, indexes and sample data.
3. Copy `.env.example` and rename the copy to `.env`.
4. Edit `.env` and enter your MySQL password. Example:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=hero_management
   PORT=3000
   ```
5. Open PowerShell in this folder and run:
   ```powershell
   npm install
   npm start
   ```
6. Open `http://localhost:3000`.
7. Check `http://localhost:3000/api/health` to verify the MySQL connection.

## Features
- Dashboard with live database counts and recent missions.
- Hero roster with search, create, update and delete.
- Mission creation, status updates and deletion.
- Team listing with active membership counts.
- Reports endpoint at `/api/reports/mission-outcomes`.

## Database design
Nine tables:
1. `cities`
2. `superheroes`
3. `superpowers`
4. `hero_powers`
5. `villains`
6. `teams`
7. `team_members`
8. `missions`
9. `mission_assignments`

`hero_powers`, `team_members` and `mission_assignments` resolve many-to-many relationships. Read `docs/PROJECT_REPORT.md` for the extended ER explanation and 3NF discussion. Open `docs/ER_DIAGRAM.mmd` in a Mermaid-compatible Markdown preview, or use the table definitions in `sql/schema_and_seed.sql` to reverse-engineer a full EER diagram in MySQL Workbench.

## SQL demonstration
Run `sql/20_queries.sql` after loading the schema. It contains 25 examples covering SELECT, WHERE, DISTINCT, ORDER BY, aggregates, GROUP BY, HAVING, joins, subqueries, UPDATE, DELETE and a transaction. Run the UPDATE/DELETE/transaction examples on a test copy if you want to preserve the original sample data.

## Character artwork note
The local card art uses original CSS-based superhero-themed symbols and color treatments so the interface works offline and does not depend on unstable image-hosting URLs. The names and records are fictional sample data inspired by Marvel characters; replace the themed symbols with properly licensed image assets if your submission requires photographic character artwork.

## Important
- Do not commit `.env` or share your database password.
- Use your own MySQL credentials.
- This is an academic demonstration dataset, not an official Marvel database.
