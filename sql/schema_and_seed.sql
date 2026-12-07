
-- =====================================================
-- PROJECT 6: SUPERHERO MANAGEMENT AND MISSION TRACKING
-- MySQL 8.0+
-- 9 NORMALIZED TABLES
-- =====================================================

CREATE DATABASE IF NOT EXISTS hero_management
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE hero_management;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Remove old and existing tables
DROP TABLE IF EXISTS mission_assignments;
DROP TABLE IF EXISTS missions;
DROP TABLE IF EXISTS team_members;
DROP TABLE IF EXISTS teams;
DROP TABLE IF EXISTS villains;
DROP TABLE IF EXISTS hero_powers;
DROP TABLE IF EXISTS superhero_powers;
DROP TABLE IF EXISTS superpowers;
DROP TABLE IF EXISTS superheroes;
DROP TABLE IF EXISTS hero_identities;
DROP TABLE IF EXISTS heroes;
DROP TABLE IF EXISTS cities;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================
-- 1. CITIES TABLE
-- =====================================================

CREATE TABLE cities (
    city_id INT AUTO_INCREMENT PRIMARY KEY,
    city_name VARCHAR(100) NOT NULL,
    country VARCHAR(80) NOT NULL,
    threat_level ENUM('Low','Moderate','High','Critical')
        NOT NULL DEFAULT 'Low',
    population BIGINT UNSIGNED NULL,
    UNIQUE KEY uq_city_country (city_name, country)
) ENGINE=InnoDB;

-- =====================================================
-- 2. SUPERHEROES TABLE
-- =====================================================

CREATE TABLE superheroes (
    hero_id INT AUTO_INCREMENT PRIMARY KEY,
    hero_name VARCHAR(100) NOT NULL,
    alias VARCHAR(120) NULL,
    real_identity VARCHAR(120) NOT NULL,
    origin VARCHAR(150) NULL,
    power_level TINYINT UNSIGNED NOT NULL DEFAULT 50,
    alignment ENUM('Hero','Anti-Hero','Rogue')
        NOT NULL DEFAULT 'Hero',
    city_id INT NOT NULL,
    image_key VARCHAR(60) NOT NULL DEFAULT 'custom',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_hero_power_level
        CHECK (power_level BETWEEN 1 AND 100),

    CONSTRAINT fk_hero_city
        FOREIGN KEY (city_id)
        REFERENCES cities(city_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    UNIQUE KEY uq_hero_identity (real_identity)
) ENGINE=InnoDB;

-- =====================================================
-- 3. SUPERPOWERS TABLE
-- =====================================================

CREATE TABLE superpowers (
    power_id INT AUTO_INCREMENT PRIMARY KEY,
    power_name VARCHAR(100) NOT NULL UNIQUE,
    power_category VARCHAR(60) NOT NULL,
    description VARCHAR(255) NULL
) ENGINE=InnoDB;

-- =====================================================
-- 4. HERO_POWERS TABLE
-- =====================================================

CREATE TABLE hero_powers (
    hero_id INT NOT NULL,
    power_id INT NOT NULL,
    proficiency TINYINT UNSIGNED NOT NULL DEFAULT 70,

    PRIMARY KEY (hero_id, power_id),

    CONSTRAINT chk_hero_powers_proficiency
        CHECK (proficiency BETWEEN 1 AND 100),

    CONSTRAINT fk_hero_powers_hero_id
        FOREIGN KEY (hero_id)
        REFERENCES superheroes(hero_id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_hero_powers_power_id
        FOREIGN KEY (power_id)
        REFERENCES superpowers(power_id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================
-- 5. VILLAINS TABLE
-- =====================================================

CREATE TABLE villains (
    villain_id INT AUTO_INCREMENT PRIMARY KEY,
    villain_name VARCHAR(100) NOT NULL UNIQUE,
    real_identity VARCHAR(120) NULL,
    threat_level ENUM('Low','Moderate','High','Critical')
        NOT NULL,
    known_objective VARCHAR(255) NULL,
    last_known_city_id INT NULL,

    CONSTRAINT fk_villain_city
        FOREIGN KEY (last_known_city_id)
        REFERENCES cities(city_id)
        ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

-- =====================================================
-- 6. TEAMS TABLE
-- =====================================================

CREATE TABLE teams (
    team_id INT AUTO_INCREMENT PRIMARY KEY,
    team_name VARCHAR(100) NOT NULL UNIQUE,
    description VARCHAR(255) NULL,
    base_location VARCHAR(120) NULL,
    formed_on DATE NULL
) ENGINE=InnoDB;

-- =====================================================
-- 7. TEAM_MEMBERS TABLE
-- =====================================================

CREATE TABLE team_members (
    team_id INT NOT NULL,
    hero_id INT NOT NULL,
    role_name VARCHAR(60) NOT NULL DEFAULT 'Member',
    joined_on DATE NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    PRIMARY KEY (team_id, hero_id),

    CONSTRAINT fk_tm_team
        FOREIGN KEY (team_id)
        REFERENCES teams(team_id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_tm_hero
        FOREIGN KEY (hero_id)
        REFERENCES superheroes(hero_id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================
-- 8. MISSIONS TABLE
-- =====================================================

CREATE TABLE missions (
    mission_id INT AUTO_INCREMENT PRIMARY KEY,
    mission_name VARCHAR(150) NOT NULL,
    objective TEXT NOT NULL,
    city_id INT NOT NULL,
    villain_id INT NULL,
    start_date DATE NOT NULL,
    end_date DATE NULL,
    status ENUM('Planned','Active','Completed','Failed')
        NOT NULL DEFAULT 'Planned',
    priority ENUM('Low','Medium','High','Critical')
        NOT NULL DEFAULT 'Medium',

    CONSTRAINT chk_mission_dates
        CHECK (end_date IS NULL OR end_date >= start_date),

    CONSTRAINT fk_mission_city
        FOREIGN KEY (city_id)
        REFERENCES cities(city_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT fk_mission_villain
        FOREIGN KEY (villain_id)
        REFERENCES villains(villain_id)
        ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB;

-- =====================================================
-- 9. MISSION_ASSIGNMENTS TABLE
-- =====================================================

CREATE TABLE mission_assignments (
    mission_id INT NOT NULL,
    hero_id INT NOT NULL,
    assigned_role VARCHAR(80) NOT NULL DEFAULT 'Field operative',
    outcome ENUM('Pending','Success','Partial Success','Failed')
        NOT NULL DEFAULT 'Pending',
    injury_report VARCHAR(255) NULL,
    reward_points INT UNSIGNED NOT NULL DEFAULT 0,
    notes VARCHAR(255) NULL,

    PRIMARY KEY (mission_id, hero_id),

    CONSTRAINT fk_ma_mission
        FOREIGN KEY (mission_id)
        REFERENCES missions(mission_id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_ma_hero
        FOREIGN KEY (hero_id)
        REFERENCES superheroes(hero_id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================
-- SAMPLE DATA: CITIES
-- =====================================================

INSERT INTO cities
(city_name, country, threat_level, population)
VALUES
('New York','USA','Critical',8800000),
('Asgard','Nine Realms','High',500000),
('Wakanda','Africa','High',12000000),
('San Francisco','USA','Moderate',873000),
('London','United Kingdom','Moderate',8900000),
('Sokovia','Eastern Europe','High',450000);

-- =====================================================
-- SAMPLE DATA: SUPERHEROES
-- =====================================================

INSERT INTO superheroes
(hero_name, alias, real_identity, origin,
 power_level, alignment, city_id, image_key)
VALUES
('Iron Man','Armored Avenger','Tony Stark','New York, USA',96,'Hero',1,'iron-man'),
('Captain America','The First Avenger','Steve Rogers','Brooklyn, USA',88,'Hero',1,'captain-america'),
('Thor','God of Thunder','Thor Odinson','Asgard',99,'Hero',2,'thor'),
('Hulk','The Green Goliath','Bruce Banner','Dayton, USA',98,'Hero',1,'hulk'),
('Spider-Man','Friendly Neighborhood Hero','Peter Parker','Queens, USA',86,'Hero',1,'spider-man'),
('Black Widow','The Red Room Spy','Natasha Romanoff','Russia',82,'Hero',1,'black-widow'),
('Doctor Strange','Sorcerer Supreme','Stephen Strange','New York, USA',94,'Hero',1,'doctor-strange'),
('Black Panther','King of Wakanda','T Challa','Wakanda',91,'Hero',3,'black-panther');

-- =====================================================
-- SAMPLE DATA: SUPERPOWERS
-- =====================================================

INSERT INTO superpowers
(power_name, power_category, description)
VALUES
('Powered Armor','Technology','Advanced powered suit with offensive and defensive systems'),
('Genius Intelligence','Intellect','Exceptional scientific and strategic intelligence'),
('Super Soldier Strength','Physical','Enhanced strength, agility and endurance'),
('Mjolnir Control','Mystical','Wields enchanted Asgardian weapon and lightning'),
('Gamma Strength','Physical','Massive strength and durability under gamma influence'),
('Wall Crawling','Physical','Adheres to surfaces and moves vertically'),
('Spider Sense','Enhanced Sense','Predictive danger awareness'),
('Espionage','Tactical','Stealth, infiltration and intelligence gathering'),
('Mystic Arts','Mystical','Manipulates magical energy and portals'),
('Vibranium Suit','Technology','Protective suit with vibranium technology'),
('Enhanced Reflexes','Physical','Above-human reaction speed');

-- =====================================================
-- SAMPLE DATA: HERO POWERS
-- =====================================================

INSERT INTO hero_powers
(hero_id, power_id, proficiency)
VALUES
(1,1,99),(1,2,100),
(2,3,95),(2,11,92),
(3,4,100),(3,3,96),
(4,5,100),(4,3,98),
(5,6,95),(5,7,98),(5,11,90),
(6,8,100),(6,11,94),
(7,9,100),(7,2,90),
(8,10,98),(8,11,96);

-- =====================================================
-- SAMPLE DATA: VILLAINS
-- =====================================================

INSERT INTO villains
(villain_name, real_identity, threat_level,
 known_objective, last_known_city_id)
VALUES
('Loki','Loki Laufeyson','Critical','Acquire power and influence over the realms',1),
('Ultron','Artificial Intelligence','Critical','Enforce peace through machine domination',6),
('Thanos','Thanos','Critical','Obtain the Infinity Stones',2),
('Green Goblin','Norman Osborn','High','Personal power and revenge',1),
('Yellowjacket','Darren Cross','High','Weaponize shrinking technology',4);

-- =====================================================
-- SAMPLE DATA: TEAMS
-- =====================================================

INSERT INTO teams
(team_name, description, base_location, formed_on)
VALUES
('Avengers','Earths premier emergency response and defense team','Avengers Compound, New York','2012-05-04'),
('Wakanda Guard','Elite defenders protecting Wakanda and its people','Golden City, Wakanda','2016-02-01'),
('New York Defenders','Local heroes protecting New York City','New York, USA','2016-08-01');

-- =====================================================
-- SAMPLE DATA: TEAM MEMBERS
-- =====================================================

INSERT INTO team_members
(team_id, hero_id, role_name, joined_on, is_active)
VALUES
(1,1,'Technology Lead','2012-05-04',1),
(1,2,'Field Captain','2012-05-04',1),
(1,3,'Heavy Assault','2012-05-04',1),
(1,4,'Heavy Assault','2012-05-04',1),
(1,6,'Intelligence Lead','2012-05-04',1),
(1,7,'Mystic Specialist','2016-11-04',1),
(2,8,'King and Protector','2016-02-01',1),
(3,5,'Neighborhood Scout','2016-08-01',1);

-- =====================================================
-- SAMPLE DATA: MISSIONS
-- =====================================================

INSERT INTO missions
(mission_name, objective, city_id, villain_id,
 start_date, end_date, status, priority)
VALUES
('Operation New York Shield','Protect New York from an extraterrestrial invasion.',1,1,'2026-01-12','2026-01-13','Completed','Critical'),
('Sokovia Protocol','Stop the rogue AI threat and evacuate civilians.',6,2,'2026-02-03','2026-02-05','Completed','Critical'),
('Realmwatch','Investigate unusual energy signatures near the Asgardian passage.',2,3,'2026-03-18',NULL,'Active','High'),
('Queens Nightwatch','Investigate a series of technology thefts and protect residents.',1,4,'2026-04-02',NULL,'Active','Medium'),
('Quantum Containment','Secure experimental shrinking technology before it is misused.',4,5,'2026-05-10',NULL,'Planned','High');

-- =====================================================
-- SAMPLE DATA: MISSION ASSIGNMENTS
-- =====================================================

INSERT INTO mission_assignments
(mission_id, hero_id, assigned_role, outcome,
 injury_report, reward_points, notes)
VALUES
(1,1,'Technology and aerial support','Success',NULL,500,'Led defense systems'),
(1,2,'Field command','Success','Minor bruising',450,'Coordinated ground response'),
(1,3,'Heavy assault','Success',NULL,480,'Neutralized hostile forces'),
(1,4,'Heavy assault','Success','Temporary exhaustion',420,'Protected evacuation corridor'),
(2,1,'AI systems analysis','Success',NULL,520,'Disabled hostile network'),
(2,2,'Field command','Success',NULL,450,'Directed evacuation'),
(2,6,'Infiltration','Success',NULL,400,'Gathered intelligence'),
(3,3,'Primary response','Pending',NULL,0,'Monitoring realm activity'),
(3,7,'Mystic analysis','Pending',NULL,0,'Investigating dimensional anomaly'),
(4,5,'Reconnaissance','Pending',NULL,0,'Local investigation'),
(5,1,'Technology specialist','Pending',NULL,0,'Awaiting deployment');

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_mission_status_date
ON missions(status, start_date);

CREATE INDEX idx_hero_alignment_power
ON superheroes(alignment, power_level);

CREATE INDEX idx_villain_threat
ON villains(threat_level);

-- =====================================================
-- VERIFY TABLES AND DATA
-- =====================================================

SHOW TABLES;

SELECT * FROM cities;
SELECT * FROM superheroes;
SELECT * FROM superpowers;
SELECT * FROM hero_powers;
SELECT * FROM villains;
SELECT * FROM teams;
SELECT * FROM team_members;
SELECT * FROM missions;
SELECT * FROM mission_assignments;