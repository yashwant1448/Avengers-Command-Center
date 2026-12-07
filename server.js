const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const dbConfig = {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "hero_management",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

async function query(sql, params = []) {
    const [rows] = await pool.execute(sql, params);
    return rows;
}

function normalizePowerLevel(value) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) return 50;
    return Math.max(1, Math.min(100, Math.round(parsed)));
}

function buildImageKey(heroName) {
    return String(heroName || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

async function testDatabase() {
    const connection = await pool.getConnection();

    try {
        await connection.ping();
        console.log("MySQL database connected successfully.");
    } finally {
        connection.release();
    }
}

// ========================================
// HEALTH CHECK
// ========================================

app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");
        res.json({
            ok: true,
            message: "API and MySQL connection are working."
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Database connection failed.",
            error: error.message
        });
    }
});

// ========================================
// DASHBOARD
// ========================================

app.get("/api/dashboard", async (req, res) => {
    try {
        const [heroCount] = await query(
            "SELECT COUNT(*) AS total FROM superheroes"
        );

        const [missionCount] = await query(
            "SELECT COUNT(*) AS total FROM missions"
        );

        const [teamCount] = await query(
            "SELECT COUNT(*) AS total FROM teams"
        );

        const [villainCount] = await query(
            "SELECT COUNT(*) AS total FROM villains"
        );

        const recent = await query(`
            SELECT
                m.mission_id,
                m.mission_name,
                m.status,
                m.priority,
                c.city_name,
                m.start_date
            FROM missions m
            LEFT JOIN cities c ON m.city_id = c.city_id
            ORDER BY m.start_date DESC, m.mission_id DESC
            LIMIT 5
        `);

        res.json({
            heroes: heroCount.total,
            missions: missionCount.total,
            teams: teamCount.total,
            villains: villainCount.total,
            recent
        });
    } catch (error) {
        console.error("Dashboard error:", error);
        res.status(500).json({
            message: "Unable to load dashboard.",
            error: error.message
        });
    }
});

// ========================================
// HEROES
// ========================================

app.get("/api/heroes", async (req, res) => {
    try {
        const heroes = await query(`
            SELECT
                h.hero_id,
                h.hero_name,
                h.alias,
                h.real_identity,
                h.origin,
                h.power_level,
                h.alignment,
                h.city_id,
                h.image_key,
                h.created_at,
                c.city_name,

                (
                    SELECT GROUP_CONCAT(sp.power_name SEPARATOR ', ')
                    FROM hero_powers hp
                    JOIN superpowers sp
                        ON hp.power_id = sp.power_id
                    WHERE hp.hero_id = h.hero_id
                ) AS powers,

                (
                    SELECT t.team_name
                    FROM team_members tm
                    JOIN teams t
                        ON tm.team_id = t.team_id
                    WHERE tm.hero_id = h.hero_id
                    AND tm.is_active = 1
                    ORDER BY t.team_id
                    LIMIT 1
                ) AS team_name

            FROM superheroes h
            LEFT JOIN cities c
                ON h.city_id = c.city_id
            ORDER BY h.hero_id ASC
        `);

        res.json(heroes);
    } catch (error) {
        console.error("Heroes error:", error);
        res.status(500).json({
            message: "Unable to load heroes.",
            error: error.message
        });
    }
});

app.post("/api/heroes", async (req, res) => {
    const {
        hero_name,
        alias,
        real_identity,
        origin,
        power_level,
        alignment,
        city_id
    } = req.body;

    if (!hero_name || !alias) {
        return res.status(400).json({
            message: "Hero name and alias are required."
        });
    }

    const image_key = buildImageKey(hero_name);

    try {
        const result = await query(
            `INSERT INTO superheroes
            (
                hero_name,
                alias,
                real_identity,
                origin,
                power_level,
                alignment,
                city_id,
                image_key
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                hero_name.trim(),
                alias.trim(),
                real_identity || null,
                origin || null,
                normalizePowerLevel(power_level),
                alignment || "Hero",
                city_id || null,
                image_key
            ]
        );

        res.status(201).json({
            message: "Hero added successfully.",
            hero_id: result.insertId
        });
    } catch (error) {
        console.error("Add hero error:", error);
        res.status(500).json({
            message: "Unable to add hero.",
            error: error.message
        });
    }
});

app.put("/api/heroes/:id", async (req, res) => {
    const { id } = req.params;

    const {
        hero_name,
        alias,
        real_identity,
        origin,
        power_level,
        alignment,
        city_id
    } = req.body;

    if (!hero_name || !alias) {
        return res.status(400).json({
            message: "Hero name and alias are required."
        });
    }

    const image_key = buildImageKey(hero_name);

    try {
        const result = await query(
            `UPDATE superheroes
            SET
                hero_name = ?,
                alias = ?,
                real_identity = ?,
                origin = ?,
                power_level = ?,
                alignment = ?,
                city_id = ?,
                image_key = ?
            WHERE hero_id = ?`,
            [
                hero_name.trim(),
                alias.trim(),
                real_identity || null,
                origin || null,
                normalizePowerLevel(power_level),
                alignment || "Hero",
                city_id || null,
                image_key,
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Hero not found."
            });
        }

        res.json({
            message: "Hero updated successfully."
        });
    } catch (error) {
        console.error("Update hero error:", error);
        res.status(500).json({
            message: "Unable to update hero.",
            error: error.message
        });
    }
});

app.delete("/api/heroes/:id", async (req, res) => {
    try {
        const result = await query(
            "DELETE FROM superheroes WHERE hero_id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Hero not found."
            });
        }

        res.json({
            message: "Hero deleted successfully."
        });
    } catch (error) {
        console.error("Delete hero error:", error);
        res.status(500).json({
            message: "Unable to delete hero.",
            error: error.message
        });
    }
});

// ========================================
// CITIES
// ========================================

app.get("/api/cities", async (req, res) => {
    try {
        const cities = await query(`
            SELECT city_id, city_name
            FROM cities
            ORDER BY city_name
        `);

        res.json(cities);
    } catch (error) {
        console.error("Cities error:", error);
        res.status(500).json({
            message: "Unable to load cities.",
            error: error.message
        });
    }
});

// ========================================
// VILLAINS
// ========================================

app.get("/api/villains", async (req, res) => {
    try {
        const villains = await query(`
            SELECT *
            FROM villains
            ORDER BY villain_name
        `);

        res.json(villains);
    } catch (error) {
        console.error("Villains error:", error);
        res.status(500).json({
            message: "Unable to load villains.",
            error: error.message
        });
    }
});

// ========================================
// MISSIONS
// ========================================

app.get("/api/missions", async (req, res) => {
    try {
        const missions = await query(`
            SELECT
                m.mission_id,
                m.mission_name,
                m.objective,
                m.status,
                m.priority,
                m.start_date,
                m.city_id,
                m.villain_id,
                c.city_name,
                v.villain_name
            FROM missions m
            LEFT JOIN cities c
                ON m.city_id = c.city_id
            LEFT JOIN villains v
                ON m.villain_id = v.villain_id
            ORDER BY m.start_date DESC, m.mission_id DESC
        `);

        res.json(missions);
    } catch (error) {
        console.error("Missions error:", error);
        res.status(500).json({
            message: "Unable to load missions.",
            error: error.message
        });
    }
});

app.post("/api/missions", async (req, res) => {
    const {
        mission_name,
        objective,
        start_date,
        priority,
        city_id,
        villain_id
    } = req.body;

    if (!mission_name) {
        return res.status(400).json({
            message: "Mission name is required."
        });
    }

    try {
        const result = await query(
            `INSERT INTO missions
            (
                mission_name,
                objective,
                status,
                priority,
                start_date,
                city_id,
                villain_id
            )
            VALUES (?, ?, 'Planned', ?, ?, ?, ?)`,
            [
                mission_name.trim(),
                objective || null,
                priority || "Medium",
                start_date || null,
                city_id || null,
                villain_id || null
            ]
        );

        res.status(201).json({
            message: "Mission created successfully.",
            mission_id: result.insertId
        });
    } catch (error) {
        console.error("Add mission error:", error);
        res.status(500).json({
            message: "Unable to create mission.",
            error: error.message
        });
    }
});

app.patch("/api/missions/:id/status", async (req, res) => {
    const { status } = req.body;

    const allowedStatuses = [
        "Planned",
        "Active",
        "Completed",
        "Cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid mission status."
        });
    }

    try {
        const result = await query(
            "UPDATE missions SET status = ? WHERE mission_id = ?",
            [status, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Mission not found."
            });
        }

        res.json({
            message: "Mission status updated."
        });
    } catch (error) {
        console.error("Update mission error:", error);
        res.status(500).json({
            message: "Unable to update mission.",
            error: error.message
        });
    }
});

app.delete("/api/missions/:id", async (req, res) => {
    try {
        const result = await query(
            "DELETE FROM missions WHERE mission_id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Mission not found."
            });
        }

        res.json({
            message: "Mission deleted successfully."
        });
    } catch (error) {
        console.error("Delete mission error:", error);
        res.status(500).json({
            message: "Unable to delete mission.",
            error: error.message
        });
    }
});

// ========================================
// TEAMS
// ========================================

app.get("/api/teams", async (req, res) => {
    try {
        const teams = await query(`
            SELECT
                t.team_id,
                t.team_name,
                t.description,
                t.base_location,
                t.formed_on,
                COUNT(
                    CASE WHEN tm.is_active = 1
                    THEN tm.hero_id END
                ) AS member_count
            FROM teams t
            LEFT JOIN team_members tm
                ON t.team_id = tm.team_id
            GROUP BY
                t.team_id,
                t.team_name,
                t.description,
                t.base_location,
                t.formed_on
            ORDER BY t.team_id
        `);

        res.json(teams);
    } catch (error) {
        console.error("Teams error:", error);
        res.status(500).json({
            message: "Unable to load teams.",
            error: error.message
        });
    }
});

// ========================================
// START SERVER
// ========================================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use((req, res) => {
    res.status(404).json({
        message: "API endpoint not found."
    });
});

async function startServer() {
    try {
        await testDatabase();

        app.listen(PORT, () => {
            console.log("------------------------------------");
            console.log(" HERO MANAGEMENT SYSTEM");
            console.log("------------------------------------");
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Unable to connect to MySQL:", error.message);
        process.exit(1);
    }
}

startServer();