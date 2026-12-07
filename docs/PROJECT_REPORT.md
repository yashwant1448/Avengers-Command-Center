# Project 6 – Superhero Management and Mission Tracking System

## 1. Project description
The Superhero Management and Mission Tracking System is a relational database application for maintaining a superhero roster, their abilities, protected cities, villains, teams, missions and mission participation. Marvel characters are used only as illustrative sample records.

## 2. Objectives
- Store superhero identities, aliases, power levels and home cities.
- Maintain a reusable catalogue of superpowers and connect heroes to multiple abilities.
- Record teams and team membership history.
- Track villains and threat levels.
- Create missions with objectives, locations, dates, status and priority.
- Assign multiple heroes to missions and record outcomes, injuries and rewards.
- Retrieve operational reports through SQL joins, grouping, subqueries and transactions.

## 3. Scope and assumptions
1. Each superhero has one registered home city in this simplified model.
2. A city can be the home city of many superheroes and can host many missions.
3. A superhero can have many powers; a power can belong to many superheroes.
4. A superhero can join multiple teams over time; a team can contain multiple superheroes.
5. A mission takes place in one city and may be associated with zero or one primary villain.
6. A mission can include many heroes and a hero can participate in many missions.
7. Injury, outcome and reward details are recorded per hero per mission in `mission_assignments`.

## 4. Entity list and purpose
| Entity | Purpose |
|---|---|
| cities | City/location reference data and threat level |
| superheroes | Hero identity and profile |
| superpowers | Reusable catalogue of abilities |
| hero_powers | Resolves the many-to-many hero/power relationship and stores proficiency |
| villains | Threat intelligence records |
| teams | Superhero team details |
| team_members | Resolves team/hero membership and stores role and dates |
| missions | Mission objective, location, threat, schedule, status and priority |
| mission_assignments | Resolves mission/hero participation and stores outcome, injury and reward |

## 5. Extended ER model and cardinalities
- CITIES 1:M SUPERHEROES. A city can be the home of zero or many heroes; each hero references one city.
- CITIES 1:M MISSIONS. A city can host many missions; each mission occurs in one city.
- CITIES 1:M VILLAINS (optional on villain side). A city can be the last-known location for multiple villains; a villain may have no known city.
- SUPERHEROES M:N SUPERPOWERS through HERO_POWERS. `proficiency` is an attribute of the relationship.
- SUPERHEROES M:N TEAMS through TEAM_MEMBERS. `role_name`, `joined_on`, and `is_active` describe membership.
- SUPERHEROES M:N MISSIONS through MISSION_ASSIGNMENTS. `assigned_role`, `outcome`, `injury_report`, `reward_points`, and `notes` describe participation.
- VILLAINS 1:M MISSIONS, with an optional villain for each mission. A villain can be linked to many missions; a mission may have no identified villain.

### Extended ER considerations
`MISSION_ASSIGNMENTS` is an associative entity with relationship attributes, rather than storing a repeating list of hero IDs in `MISSIONS`. `HERO_POWERS` and `TEAM_MEMBERS` are associative entities that convert M:N relationships into two 1:M relationships each. Optional foreign keys represent not-yet-identified villains or locations. The model uses composite primary keys for pure associative entities to prevent duplicate links.

## 6. Relational schema
- CITIES(**city_id**, city_name, country, threat_level, population)
- SUPERHEROES(**hero_id**, hero_name, alias, real_identity [UNIQUE], origin, power_level, alignment, city_id [FK], image_key, created_at)
- SUPERPOWERS(**power_id**, power_name [UNIQUE], power_category, description)
- HERO_POWERS(**hero_id** [PK, FK], **power_id** [PK, FK], proficiency)
- VILLAINS(**villain_id**, villain_name [UNIQUE], real_identity, threat_level, known_objective, last_known_city_id [FK, nullable])
- TEAMS(**team_id**, team_name [UNIQUE], description, base_location, formed_on)
- TEAM_MEMBERS(**team_id** [PK, FK], **hero_id** [PK, FK], role_name, joined_on, is_active)
- MISSIONS(**mission_id**, mission_name, objective, city_id [FK], villain_id [FK, nullable], start_date, end_date, status, priority)
- MISSION_ASSIGNMENTS(**mission_id** [PK, FK], **hero_id** [PK, FK], assigned_role, outcome, injury_report, reward_points, notes)

## 7. Constraints and integrity
- Primary keys uniquely identify every entity row.
- Foreign keys enforce valid cities, heroes, powers, teams, villains and missions.
- `CHECK` constraints restrict power/proficiency to 1–100 and prevent an end date before a start date.
- `ENUM` columns constrain status, priority, alignment and outcome values.
- Unique constraints prevent duplicate city/country pairs, hero identities, power names, villain names and team names.
- Cascading deletes are used for dependent associative rows; city deletion is restricted when referenced by a hero or mission. Optional villain/location references are set to NULL when the referenced record is removed.

## 8. Normalization up to 3NF
### First Normal Form (1NF)
All attributes contain atomic values. No comma-separated powers, team members or mission hero lists are stored in a single column. Repeating groups are separated into `HERO_POWERS`, `TEAM_MEMBERS` and `MISSION_ASSIGNMENTS`.

### Second Normal Form (2NF)
All non-key attributes in associative relations depend on the whole composite key:
- In `HERO_POWERS`, proficiency depends on both hero_id and power_id.
- In `TEAM_MEMBERS`, role_name, joined_on and is_active depend on both team_id and hero_id.
- In `MISSION_ASSIGNMENTS`, participation details depend on both mission_id and hero_id.
Single-column-key entity tables are automatically free from partial-key dependencies.

### Third Normal Form (3NF)
Non-key attributes depend on the key, the whole key and nothing but the key. City descriptions are kept in `CITIES`, power definitions in `SUPERPOWERS`, villain details in `VILLAINS`, and team details in `TEAMS`, rather than duplicating them in hero or mission records. The schema avoids transitive storage of city names, power names, villain names and team names in transaction tables.

### Representative functional dependencies
- city_id → city_name, country, threat_level, population
- hero_id → hero_name, alias, real_identity, origin, power_level, alignment, city_id, image_key, created_at
- power_id → power_name, power_category, description
- (hero_id, power_id) → proficiency
- villain_id → villain_name, real_identity, threat_level, known_objective, last_known_city_id
- team_id → team_name, description, base_location, formed_on
- (team_id, hero_id) → role_name, joined_on, is_active
- mission_id → mission_name, objective, city_id, villain_id, start_date, end_date, status, priority
- (mission_id, hero_id) → assigned_role, outcome, injury_report, reward_points, notes

## 9. Transaction example
The SQL query file demonstrates assigning two heroes to one mission inside a transaction. Both assignment inserts are committed together. If one insert fails, the transaction should be rolled back so a partial assignment is not retained.

## 10. Application modules
- Overview: counts heroes, missions, teams and villains; shows recent mission activity.
- Superheroes: search, list, add, edit and delete hero records.
- Missions: list, create, update status and delete missions.
- Teams: view teams and active member counts.
- Reports API: summarize mission assignments, injuries and reward points.

## 11. How to run
1. Install Node.js (LTS) and MySQL 8.0+.
2. Open MySQL Workbench and run `sql/schema_and_seed.sql`.
3. Copy `.env.example` to `.env` and enter the local MySQL username/password.
4. Open a terminal in the project folder and run `npm install`.
5. Run `npm start`.
6. Visit `http://localhost:3000`.
7. Test database connectivity at `http://localhost:3000/api/health`.

## 12. Important viva points
- Why are junction tables required for M:N relationships?
- Why does `MISSION_ASSIGNMENTS` have a composite primary key?
- How does a foreign key prevent orphan records?
- Explain 1NF, 2NF and 3NF using the project tables.
- What is the difference between `INNER JOIN` and `LEFT JOIN`?
- Why is a transaction used when assigning a team to a mission?
- Explain `ON DELETE CASCADE`, `RESTRICT` and `SET NULL`.
- Which attributes are functionally dependent on the primary key?
