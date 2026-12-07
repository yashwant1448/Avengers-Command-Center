
USE hero_management;

-- 1. Display all superheroes
SELECT * FROM superheroes;

-- 2. Search heroes by alignment
SELECT hero_name, real_identity
FROM superheroes
WHERE alignment = 'Hero';

-- 3. List distinct alignments
SELECT DISTINCT alignment
FROM superheroes;

-- 4. Heroes ordered by power level
SELECT hero_name, power_level
FROM superheroes
ORDER BY power_level DESC;

-- 5. Count registered heroes
SELECT COUNT(*) AS total_heroes
FROM superheroes;

-- 6. Average power level
SELECT ROUND(AVG(power_level), 2) AS average_power
FROM superheroes;

-- 7. Minimum and maximum power levels
SELECT
    MIN(power_level) AS minimum_power,
    MAX(power_level) AS maximum_power
FROM superheroes;

-- 8. Count heroes by home city
SELECT
    c.city_name,
    COUNT(s.hero_id) AS hero_count
FROM cities c
LEFT JOIN superheroes s ON s.city_id = c.city_id
GROUP BY c.city_id, c.city_name;

-- 9. Cities with more than one registered hero
SELECT
    c.city_name,
    COUNT(s.hero_id) AS hero_count
FROM cities c
JOIN superheroes s ON s.city_id = c.city_id
GROUP BY c.city_id, c.city_name
HAVING COUNT(s.hero_id) > 1;

-- 10. INNER JOIN heroes with their home cities
SELECT
    s.hero_name,
    c.city_name,
    c.country
FROM superheroes s
INNER JOIN cities c ON s.city_id = c.city_id;

-- 11. Heroes and their powers (many-to-many)
SELECT
    s.hero_name,
    p.power_name,
    hp.proficiency
FROM superheroes s
JOIN hero_powers hp ON hp.hero_id = s.hero_id
JOIN superpowers p ON p.power_id = hp.power_id
ORDER BY s.hero_name;

-- 12. LEFT JOIN teams and members
SELECT
    t.team_name,
    s.hero_name,
    tm.role_name
FROM teams t
LEFT JOIN team_members tm ON tm.team_id = t.team_id
LEFT JOIN superheroes s ON s.hero_id = tm.hero_id
ORDER BY t.team_name;

-- 13. Find heroes above average power (subquery)
SELECT hero_name, power_level
FROM superheroes
WHERE power_level > (
    SELECT AVG(power_level)
    FROM superheroes
);

-- 14. Missions with their city and villain
SELECT
    m.mission_name,
    c.city_name,
    v.villain_name,
    m.status
FROM missions m
JOIN cities c ON c.city_id = m.city_id
LEFT JOIN villains v ON v.villain_id = m.villain_id;

-- 15. Number of heroes assigned to each mission
SELECT
    m.mission_name,
    COUNT(ma.hero_id) AS assigned_heroes
FROM missions m
LEFT JOIN mission_assignments ma
    ON ma.mission_id = m.mission_id
GROUP BY m.mission_id, m.mission_name;

-- 16. Total reward points per hero
SELECT
    s.hero_name,
    COALESCE(SUM(ma.reward_points), 0) AS total_points
FROM superheroes s
LEFT JOIN mission_assignments ma ON ma.hero_id = s.hero_id
GROUP BY s.hero_id, s.hero_name
ORDER BY total_points DESC;

-- 17. Critical-threat villains
SELECT villain_name, known_objective
FROM villains
WHERE threat_level = 'Critical';

-- 18. Active and planned missions
SELECT mission_name, status, start_date
FROM missions
WHERE status IN ('Active', 'Planned')
ORDER BY start_date;

-- 19. Missions without an assigned hero
SELECT m.mission_name
FROM missions m
LEFT JOIN mission_assignments ma
    ON ma.mission_id = m.mission_id
WHERE ma.hero_id IS NULL;

-- 20. Heroes never assigned to a mission
SELECT s.hero_name
FROM superheroes s
WHERE NOT EXISTS (
    SELECT 1
    FROM mission_assignments ma
    WHERE ma.hero_id = s.hero_id
);

-- 21. UPDATE example: raise Iron Man's power level
UPDATE superheroes
SET power_level = 97
WHERE hero_name = 'Iron Man';

-- 22. DELETE example: remove temporary test villain
DELETE FROM villains
WHERE villain_name = 'Temporary Test Villain';

-- 23. Mission outcomes and injury reports
SELECT
    m.mission_name,
    s.hero_name,
    ma.outcome,
    ma.injury_report,
    ma.reward_points
FROM mission_assignments ma
JOIN missions m ON m.mission_id = ma.mission_id
JOIN superheroes s ON s.hero_id = ma.hero_id;

-- 24. Villain count by threat level
SELECT
    threat_level,
    COUNT(*) AS villain_count
FROM villains
GROUP BY threat_level;

-- 25. Transaction: assign two heroes to an existing mission
START TRANSACTION;

INSERT INTO mission_assignments
(mission_id, hero_id, assigned_role, outcome, reward_points)
SELECT 5, 2, 'Field Captain', 'Pending', 0
WHERE NOT EXISTS (
    SELECT 1 FROM mission_assignments
    WHERE mission_id = 5 AND hero_id = 2
);

INSERT INTO mission_assignments
(mission_id, hero_id, assigned_role, outcome, reward_points)
SELECT 5, 3, 'Heavy Assault', 'Pending', 0
WHERE NOT EXISTS (
    SELECT 1 FROM mission_assignments
    WHERE mission_id = 5 AND hero_id = 3
);

COMMIT;

-- END OF PROJECT 6 SQL QUERIES