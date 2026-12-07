const $ = (id) => document.getElementById(id);

const STORAGE_KEY = "avengers_hms_data_v1";

const FALLBACK_AVATAR =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
            <rect width="400" height="400" fill="#0d1523"/>
            <circle cx="200" cy="155" r="68" fill="#1a2840"/>
            <path d="M88 365c14-78 64-116 112-116s98 38 112 116" fill="#1a2840"/>
            <text x="200" y="175" text-anchor="middle" font-family="Arial,sans-serif" font-size="54" font-weight="bold" fill="#ff545e">A</text>
        </svg>`
    );

const heroImages = {
    "Iron Man": "assets/iron-man.jpg",
    "Captain America": "assets/captain-america.jpg",
    "Thor": "assets/thor.jpg",
    "Hulk": "assets/hulk.jpg",
    "Spider-Man": "assets/spider-man.jpg",
    "Black Widow": "assets/black-widow.jpg",
    "Doctor Strange": "assets/doctor-strange.jpg",
    "Black Panther": "assets/black-panther.jpg"
};

const DEFAULT_DATA = {
    cities: [
        { city_id: 1, city_name: "New York" },
        { city_id: 2, city_name: "San Francisco" },
        { city_id: 3, city_name: "Asgard" },
        { city_id: 4, city_name: "Wakanda" },
        { city_id: 5, city_name: "Sokovia" },
        { city_id: 6, city_name: "London" }
    ],
    villains: [
        { villain_id: 1, villain_name: "Loki" },
        { villain_id: 2, villain_name: "Ultron" },
        { villain_id: 3, villain_name: "Thanos" },
        { villain_id: 4, villain_name: "Green Goblin" },
        { villain_id: 5, villain_name: "Yellowjacket" }
    ],
    teams: [
        {
            team_id: 1,
            team_name: "Avengers",
            description: "Earth's Mightiest Heroes defending the planet from global and cosmic threats.",
            base_location: "Avengers Compound, New York"
        },
        {
            team_id: 2,
            team_name: "Guardians of the Galaxy",
            description: "Interstellar strike unit safeguarding cosmic sectors and infinity artifacts.",
            base_location: "Knowhere"
        },
        {
            team_id: 3,
            team_name: "Wakanda Royal Guard",
            description: "Elite vibranium defense division protecting Wakanda and global allies.",
            base_location: "Birnin Zana, Wakanda"
        }
    ],
    heroes: [
        {
            hero_id: 1,
            hero_name: "Iron Man",
            alias: "Armored Avenger",
            real_identity: "Tony Stark",
            origin: "New York, USA",
            power_level: 95,
            alignment: "Hero",
            city_id: 1,
            team_name: "Avengers",
            powers: "Repulsor Tech, Flight, Genius Intellect, Nanotech Armor"
        },
        {
            hero_id: 2,
            hero_name: "Captain America",
            alias: "The First Avenger",
            real_identity: "Steve Rogers",
            origin: "Brooklyn, USA",
            power_level: 85,
            alignment: "Hero",
            city_id: 1,
            team_name: "Avengers",
            powers: "Super Soldier Strength, Vibranium Shield, Tactical Leadership"
        },
        {
            hero_id: 3,
            hero_name: "Thor",
            alias: "God of Thunder",
            real_identity: "Thor Odinson",
            origin: "Asgard",
            power_level: 98,
            alignment: "Hero",
            city_id: 3,
            team_name: "Avengers",
            powers: "Lightning Manipulation, Stormbreaker, Asgardian Might"
        },
        {
            hero_id: 4,
            hero_name: "Hulk",
            alias: "The Jade Giant",
            real_identity: "Bruce Banner",
            origin: "Dayton, Ohio",
            power_level: 96,
            alignment: "Hero",
            city_id: 1,
            team_name: "Avengers",
            powers: "Gamma Strength, Regeneration, Seismic Shockwaves"
        },
        {
            hero_id: 5,
            hero_name: "Spider-Man",
            alias: "Friendly Neighborhood",
            real_identity: "Peter Parker",
            origin: "Queens, New York",
            power_level: 84,
            alignment: "Hero",
            city_id: 1,
            team_name: "Avengers",
            powers: "Spider-Sense, Wall-Crawling, Web-Shooters, Agility"
        },
        {
            hero_id: 6,
            hero_name: "Black Widow",
            alias: "Master Spy",
            real_identity: "Natasha Romanoff",
            origin: "Stalingrad",
            power_level: 78,
            alignment: "Hero",
            city_id: 1,
            team_name: "Avengers",
            powers: "Espionage, Martial Arts, Widow's Bite"
        },
        {
            hero_id: 7,
            hero_name: "Doctor Strange",
            alias: "Sorcerer Supreme",
            real_identity: "Stephen Strange",
            origin: "New York, USA",
            power_level: 94,
            alignment: "Hero",
            city_id: 1,
            team_name: "Avengers",
            powers: "Mystic Arts, Sling Ring Portals, Astral Projection"
        },
        {
            hero_id: 8,
            hero_name: "Black Panther",
            alias: "King of Wakanda",
            real_identity: "T'Challa",
            origin: "Wakanda",
            power_level: 89,
            alignment: "Hero",
            city_id: 4,
            team_name: "Wakanda Royal Guard",
            powers: "Vibranium Suit, Heart-Shaped Herb, Master Tactician"
        }
    ],
    missions: [
        {
            mission_id: 1,
            mission_name: "Quantum Containment",
            objective: "Stabilize unstable Pym particle rift inside laboratory sector.",
            status: "Planned",
            priority: "High",
            start_date: "2026-12-10",
            city_id: 2,
            villain_id: 5
        },
        {
            mission_id: 2,
            mission_name: "Queens Nightwatch",
            objective: "Intercept Oscorp glider raids across Queens bridges.",
            status: "Active",
            priority: "Medium",
            start_date: "2026-12-06",
            city_id: 1,
            villain_id: 4
        },
        {
            mission_id: 3,
            mission_name: "Realmwatch",
            objective: "Monitor Bifrost perimeter and cosmic fleet movements.",
            status: "Active",
            priority: "High",
            start_date: "2026-12-04",
            city_id: 3,
            villain_id: 3
        },
        {
            mission_id: 4,
            mission_name: "Sokovia Protocol",
            objective: "Neutralize Ultron core drones and secure orbital thrusters.",
            status: "Completed",
            priority: "Critical",
            start_date: "2026-11-28",
            city_id: 5,
            villain_id: 2
        },
        {
            mission_id: 5,
            mission_name: "Operation New York Shield",
            objective: "Close Chitauri portal above Stark Tower and secure the Tesseract.",
            status: "Completed",
            priority: "Critical",
            start_date: "2026-11-15",
            city_id: 1,
            villain_id: 1
        }
    ]
};

let heroes = [];
let missions = [];
let teams = [];
let cities = [];
let villains = [];
let currentDossierHeroId = null;

// ========================================
// LOCALSTORAGE DATABASE LAYER
// ========================================

function loadStore() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && Array.isArray(parsed.heroes) && Array.isArray(parsed.missions)) {
                return parsed;
            }
        }
    } catch (error) {
        console.warn("Resetting corrupted localStorage store:", error);
    }

    const initial = structuredClone(DEFAULT_DATA);
    saveStore(initial);
    return initial;
}

function saveStore(store) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function getCityName(store, cityId) {
    const city = store.cities.find((c) => Number(c.city_id) === Number(cityId));
    return city ? city.city_name : null;
}

function getVillainName(store, villainId) {
    const villain = store.villains.find((v) => Number(v.villain_id) === Number(villainId));
    return villain ? villain.villain_name : null;
}

async function apiRequest(endpoint, options = {}) {
    const store = loadStore();
    const method = (options.method || "GET").toUpperCase();
    const body = options.body ? JSON.parse(options.body) : {};

    if (endpoint === "/dashboard" && method === "GET") {
        const recent = [...store.missions]
            .sort((a, b) => String(b.start_date || "").localeCompare(String(a.start_date || "")) || b.mission_id - a.mission_id)
            .slice(0, 5)
            .map((m) => ({
                ...m,
                city_name: getCityName(store, m.city_id)
            }));

        return {
            heroes: store.heroes.length,
            missions: store.missions.length,
            teams: store.teams.length,
            villains: store.villains.length,
            recent
        };
    }

    if (endpoint === "/heroes" && method === "GET") {
        return store.heroes.map((h) => ({
            ...h,
            city_name: getCityName(store, h.city_id)
        }));
    }

    if (endpoint === "/heroes" && method === "POST") {
        if (!body.hero_name || !body.alias) {
            throw new Error("Hero name and alias are required.");
        }
        const nextId = store.heroes.reduce((max, h) => Math.max(max, Number(h.hero_id)), 0) + 1;
        store.heroes.push({
            hero_id: nextId,
            hero_name: body.hero_name,
            alias: body.alias,
            real_identity: body.real_identity || null,
            origin: body.origin || null,
            power_level: clampPower(body.power_level) || 50,
            alignment: body.alignment || "Hero",
            city_id: body.city_id ? Number(body.city_id) : null,
            team_name: "Avengers",
            powers: "Special Abilities"
        });
        saveStore(store);
        return { message: "Hero added successfully.", hero_id: nextId };
    }

    if (endpoint.startsWith("/heroes/") && method === "PUT") {
        const id = Number(endpoint.split("/")[2]);
        const idx = store.heroes.findIndex((h) => Number(h.hero_id) === id);
        if (idx === -1) throw new Error("Hero not found.");

        store.heroes[idx] = {
            ...store.heroes[idx],
            hero_name: body.hero_name,
            alias: body.alias,
            real_identity: body.real_identity || null,
            origin: body.origin || null,
            power_level: clampPower(body.power_level) || 50,
            alignment: body.alignment || "Hero",
            city_id: body.city_id ? Number(body.city_id) : null
        };
        saveStore(store);
        return { message: "Hero updated successfully." };
    }

    if (endpoint.startsWith("/heroes/") && method === "DELETE") {
        const id = Number(endpoint.split("/")[2]);
        store.heroes = store.heroes.filter((h) => Number(h.hero_id) !== id);
        saveStore(store);
        return { message: "Hero deleted successfully." };
    }

    if (endpoint === "/missions" && method === "GET") {
        return [...store.missions]
            .sort((a, b) => String(b.start_date || "").localeCompare(String(a.start_date || "")) || b.mission_id - a.mission_id)
            .map((m) => ({
                ...m,
                city_name: getCityName(store, m.city_id),
                villain_name: getVillainName(store, m.villain_id)
            }));
    }

    if (endpoint === "/missions" && method === "POST") {
        if (!body.mission_name) {
            throw new Error("Mission name is required.");
        }
        const nextId = store.missions.reduce((max, m) => Math.max(max, Number(m.mission_id)), 0) + 1;
        store.missions.push({
            mission_id: nextId,
            mission_name: body.mission_name,
            objective: body.objective || null,
            status: "Planned",
            priority: body.priority || "Medium",
            start_date: body.start_date || null,
            city_id: body.city_id ? Number(body.city_id) : null,
            villain_id: body.villain_id ? Number(body.villain_id) : null
        });
        saveStore(store);
        return { message: "Mission created successfully.", mission_id: nextId };
    }

    if (endpoint.endsWith("/status") && method === "PATCH") {
        const id = Number(endpoint.split("/")[2]);
        const mission = store.missions.find((m) => Number(m.mission_id) === id);
        if (!mission) throw new Error("Mission not found.");

        mission.status = body.status;
        saveStore(store);
        return { message: "Mission status updated." };
    }

    if (endpoint.startsWith("/missions/") && method === "DELETE") {
        const id = Number(endpoint.split("/")[2]);
        store.missions = store.missions.filter((m) => Number(m.mission_id) !== id);
        saveStore(store);
        return { message: "Mission deleted successfully." };
    }

    if (endpoint === "/teams" && method === "GET") {
        return store.teams.map((t) => ({
            ...t,
            member_count: store.heroes.filter((h) => h.team_name === t.team_name).length
        }));
    }

    if (endpoint === "/cities" && method === "GET") {
        return [...store.cities].sort((a, b) => a.city_name.localeCompare(b.city_name));
    }

    if (endpoint === "/villains" && method === "GET") {
        return [...store.villains].sort((a, b) => a.villain_name.localeCompare(b.villain_name));
    }

    throw new Error("Unknown endpoint.");
}

// ========================================
// SECURITY & HELPERS
// ========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[character]));
}

function clampPower(value) {
    const num = Number(value);
    if (Number.isNaN(num)) return 0;
    return Math.max(0, Math.min(100, Math.round(num)));
}

function getPowerTier(power) {
    if (power >= 90) return "OMEGA TIER";
    if (power >= 75) return "ALPHA TIER";
    if (power >= 55) return "ENHANCED";
    return "TACTICAL";
}

function getHeroImage(hero) {
    return heroImages[hero.hero_name] || FALLBACK_AVATAR;
}

function slugifyClass(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, "-");
}

// ========================================
// LIVE CLOCK & ANIMATED COUNTERS
// ========================================

function updateCommandClock() {
    const clockEl = $("live-clock");
    if (!clockEl) return;

    clockEl.textContent = new Date().toLocaleTimeString("en-GB", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

function animateCounter(element, targetValue) {
    if (!element) return;

    const target = Number(targetValue) || 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
        element.textContent = target;
        return;
    }

    const start = Number(element.textContent) || 0;
    if (start === target) {
        element.textContent = target;
        return;
    }

    const duration = 450;
    const startTime = performance.now();

    function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(start + (target - start) * eased);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

// ========================================
// TOAST & CUSTOM CONFIRMATION MODAL
// ========================================

function showToast(message, type = "success") {
    const toast = $("toast");
    if (!toast) return;

    const icon = toast.querySelector("i");
    $("toast-message").textContent = message;

    toast.classList.toggle("toast-error", type === "error");

    if (icon) {
        icon.className = type === "error"
            ? "fa-solid fa-circle-exclamation"
            : "fa-solid fa-circle-check";
    }

    toast.classList.add("show");
    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3200);
}

function confirmAction(title, message) {
    const dialog = $("confirm-dialog");
    if (!dialog) {
        return Promise.resolve(window.confirm(message));
    }

    $("confirm-title").textContent = title;
    $("confirm-message").textContent = message;

    return new Promise((resolve) => {
        const okBtn = $("confirm-ok-btn");
        const cancelBtn = $("confirm-cancel-btn");
        const closeX = $("confirm-cancel-x");

        const cleanup = (result) => {
            okBtn.removeEventListener("click", onConfirm);
            cancelBtn.removeEventListener("click", onCancel);
            closeX.removeEventListener("click", onCancel);
            dialog.removeEventListener("cancel", onCancel);
            dialog.close();
            resolve(result);
        };

        const onConfirm = () => cleanup(true);
        const onCancel = () => cleanup(false);

        okBtn.addEventListener("click", onConfirm);
        cancelBtn.addEventListener("click", onCancel);
        closeX.addEventListener("click", onCancel);
        dialog.addEventListener("cancel", onCancel);

        dialog.showModal();
    });
}

// ========================================
// MOBILE SIDEBAR DRAWER
// ========================================

function toggleSidebar(forceState) {
    const sidebar = $("sidebar");
    const backdrop = $("sidebar-backdrop");
    const toggleBtn = $("menu-toggle");
    if (!sidebar || !backdrop) return;

    const isOpen = typeof forceState === "boolean"
        ? forceState
        : !sidebar.classList.contains("open");

    sidebar.classList.toggle("open", isOpen);
    backdrop.classList.toggle("open", isOpen);

    if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    }
}

// ========================================
// LOAD ALL DATA
// ========================================

async function loadAllData() {
    const results = await Promise.allSettled([
        loadDashboard(),
        loadHeroes(),
        loadMissions(),
        loadTeams(),
        loadLookups()
    ]);

    const firstFailure = results.find((result) => result.status === "rejected");
    if (firstFailure) {
        console.error("Partial loading error:", firstFailure.reason);
        showToast(firstFailure.reason?.message || "Some data failed to load", "error");
    }
}

// ========================================
// DASHBOARD
// ========================================

async function loadDashboard() {
    const data = await apiRequest("/dashboard");

    animateCounter($("stat-heroes"), data.heroes ?? 0);
    animateCounter($("stat-missions"), data.missions ?? 0);
    animateCounter($("stat-teams"), data.teams ?? 0);
    animateCounter($("stat-villains"), data.villains ?? 0);

    renderRecentMissions(data.recent || []);
}

// ========================================
// HEROES
// ========================================

async function loadHeroes() {
    heroes = await apiRequest("/heroes");
    renderHeroes();
    renderFeaturedHeroes();
}

function renderHeroes() {
    const grid = $("hero-grid");
    const search = ($("hero-search")?.value || "").toLowerCase().trim();
    const alignmentFilter = $("hero-alignment-filter")?.value || "";
    const sortBy = $("hero-sort")?.value || "default";

    let filteredHeroes = heroes.filter((hero) => {
        const searchable = [
            hero.hero_name,
            hero.alias,
            hero.real_identity,
            hero.team_name,
            hero.city_name,
            hero.powers
        ].join(" ").toLowerCase();

        const matchesSearch = searchable.includes(search);
        const matchesAlignment = !alignmentFilter || hero.alignment === alignmentFilter;
        return matchesSearch && matchesAlignment;
    });

    if (sortBy === "power-desc") {
        filteredHeroes = [...filteredHeroes].sort((a, b) => Number(b.power_level) - Number(a.power_level));
    } else if (sortBy === "power-asc") {
        filteredHeroes = [...filteredHeroes].sort((a, b) => Number(a.power_level) - Number(b.power_level));
    } else if (sortBy === "name-asc") {
        filteredHeroes = [...filteredHeroes].sort((a, b) => String(a.hero_name).localeCompare(String(b.hero_name)));
    }

    const count = filteredHeroes.length;
    $("hero-count").textContent = `${count} ${count === 1 ? "Hero" : "Heroes"}`;

    if (count === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-user-astronaut" aria-hidden="true"></i>
                <h3>No Heroes Found</h3>
                <p>Try clearing your search or filters, or recruit a new hero.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredHeroes.map((hero, index) => {
        const power = clampPower(hero.power_level);
        const alignment = hero.alignment || "Hero";
        const delay = Math.min(index * 40, 320);

        return `
            <article class="hero-card" style="animation-delay: ${delay}ms;">
                <div class="hero-image" data-dossier-id="${escapeHTML(hero.hero_id)}">
                    <img
                        src="${getHeroImage(hero)}"
                        alt="${escapeHTML(hero.hero_name)}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src=FALLBACK_AVATAR;"
                    >
                    <div class="hero-badges-top">
                        <span class="alignment-pill ${slugifyClass(alignment)}">${escapeHTML(alignment)}</span>
                        <span class="power-badge">PWR ${escapeHTML(power)}</span>
                    </div>
                </div>

                <div class="hero-card-content">
                    <div class="hero-meta-row">
                        <span class="hero-alias">${escapeHTML(hero.alias)}</span>
                        <span class="power-tier">${getPowerTier(power)}</span>
                    </div>

                    <h3>${escapeHTML(hero.hero_name)}</h3>
                    <p class="hero-identity">${escapeHTML(hero.real_identity || "Unknown Identity")}</p>

                    <div class="hero-details">
                        <div>
                            <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                            ${escapeHTML(hero.city_name || hero.origin || "Unknown")}
                        </div>

                        <div>
                            <i class="fa-solid fa-users" aria-hidden="true"></i>
                            ${escapeHTML(hero.team_name || "Independent")}
                        </div>
                    </div>

                    <div class="hero-power-header">
                        <span>COMBAT RATING</span>
                        <span>${power}%</span>
                    </div>
                    <div class="hero-power-meter" title="Power Level: ${power}/100">
                        <span style="width: ${power}%;"></span>
                    </div>

                    <div class="hero-powers">
                        ${escapeHTML(hero.powers || "Special Abilities")}
                    </div>

                    <div class="hero-card-actions">
                        <button
                            type="button"
                            class="view-hero-btn"
                            data-id="${escapeHTML(hero.hero_id)}"
                            title="View Dossier"
                        >
                            <i class="fa-solid fa-id-card" aria-hidden="true"></i>
                            DOSSIER
                        </button>

                        <button
                            type="button"
                            class="edit-hero-btn"
                            data-id="${escapeHTML(hero.hero_id)}"
                            title="Edit Hero"
                        >
                            <i class="fa-solid fa-pen" aria-hidden="true"></i>
                            EDIT
                        </button>

                        <button
                            type="button"
                            class="delete-hero-btn"
                            data-id="${escapeHTML(hero.hero_id)}"
                            title="Delete Hero"
                            aria-label="Delete ${escapeHTML(hero.hero_name)}"
                        >
                            <i class="fa-solid fa-trash" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function renderFeaturedHeroes() {
    const container = $("featured-heroes");
    const featured = heroes.slice(0, 4);

    if (featured.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
                <h3>No featured heroes available</h3>
            </div>
        `;
        return;
    }

    container.innerHTML = featured.map((hero, index) => `
        <article class="featured-card" data-dossier-id="${escapeHTML(hero.hero_id)}" style="animation-delay: ${index * 60}ms;">
            <img
                src="${getHeroImage(hero)}"
                alt="${escapeHTML(hero.hero_name)}"
                loading="lazy"
                onerror="this.onerror=null;this.src=FALLBACK_AVATAR;"
            >

            <div class="featured-overlay">
                <span>${escapeHTML(hero.alias)}</span>
                <h3>${escapeHTML(hero.hero_name)}</h3>
                <p>POWER LEVEL: ${escapeHTML(hero.power_level)} &middot; ${getPowerTier(clampPower(hero.power_level))}</p>
            </div>
        </article>
    `).join("");
}

function openHeroDossier(id) {
    const hero = heroes.find((item) => item.hero_id == id);
    if (!hero) return;

    currentDossierHeroId = hero.hero_id;
    const power = clampPower(hero.power_level);
    const alignment = hero.alignment || "Hero";

    $("dossier-hero-name").textContent = hero.hero_name.toUpperCase();
    $("dossier-body").innerHTML = `
        <div class="dossier-portrait">
            <img
                src="${getHeroImage(hero)}"
                alt="${escapeHTML(hero.hero_name)}"
                onerror="this.onerror=null;this.src=FALLBACK_AVATAR;"
            >
        </div>

        <div class="dossier-specs">
            <div class="hero-meta-row">
                <span class="hero-alias">${escapeHTML(hero.alias)}</span>
                <span class="alignment-pill ${slugifyClass(alignment)}">${escapeHTML(alignment)}</span>
            </div>

            <div class="dossier-meta-grid">
                <div class="dossier-stat">
                    <span>Real Identity</span>
                    <strong>${escapeHTML(hero.real_identity || "Classified")}</strong>
                </div>
                <div class="dossier-stat">
                    <span>Classification</span>
                    <strong>${getPowerTier(power)} (${power}/100)</strong>
                </div>
                <div class="dossier-stat">
                    <span>Base / City</span>
                    <strong>${escapeHTML(hero.city_name || hero.origin || "Unknown")}</strong>
                </div>
                <div class="dossier-stat">
                    <span>Affiliation</span>
                    <strong>${escapeHTML(hero.team_name || "Independent")}</strong>
                </div>
            </div>

            <div class="hero-power-header">
                <span>POWER INDEX</span>
                <span>${power}%</span>
            </div>
            <div class="hero-power-meter">
                <span style="width: ${power}%;"></span>
            </div>

            <div class="hero-powers">
                <strong>KNOWN ABILITIES:</strong><br>
                ${escapeHTML(hero.powers || "Special Abilities")}
            </div>
        </div>
    `;

    $("hero-dossier-dialog").showModal();
}

function syncHeroPowerInputs(value) {
    const clamped = clampPower(value) || 1;
    $("hero-power").value = clamped;
    $("hero-power-range").value = clamped;
    $("hero-power-preview").textContent = `${clamped} / 100`;
}

function editHero(id) {
    const hero = heroes.find((item) => item.hero_id == id);
    if (!hero) return;

    $("hero-id").value = hero.hero_id;
    $("hero-name").value = hero.hero_name || "";
    $("hero-alias").value = hero.alias || "";
    $("hero-identity").value = hero.real_identity || "";
    $("hero-origin").value = hero.origin || "";
    $("hero-alignment").value = hero.alignment || "Hero";
    $("hero-city").value = hero.city_id || "";
    syncHeroPowerInputs(hero.power_level || 50);

    $("hero-modal-title").textContent = "EDIT HERO";
    $("hero-dialog").showModal();
}

async function deleteHero(id) {
    const hero = heroes.find((item) => item.hero_id == id);
    if (!hero) return;

    const confirmed = await confirmAction(
        "DELETE HERO",
        `Are you sure you want to remove ${hero.hero_name} from the Avengers database?`
    );

    if (!confirmed) return;

    try {
        await apiRequest(`/heroes/${id}`, { method: "DELETE" });
        showToast("Hero deleted successfully!");
        await refreshAll();
    } catch (error) {
        console.error(error);
        showToast(error.message, "error");
    }
}

// ========================================
// MISSIONS
// ========================================

async function loadMissions() {
    missions = await apiRequest("/missions");
    updateMissionTelemetry();
    renderMissions();
}

function updateMissionTelemetry() {
    const total = missions.length;
    const activeCount = missions.filter((m) => m.status === "Active").length;
    const criticalCount = missions.filter(
        (m) => m.priority === "Critical" && m.status !== "Completed" && m.status !== "Cancelled"
    ).length;
    const completedCount = missions.filter((m) => m.status === "Completed").length;
    const rate = total ? Math.round((completedCount / total) * 100) : 0;

    if ($("mission-active-count")) $("mission-active-count").textContent = `${activeCount} ACTIVE`;
    if ($("mission-critical-count")) $("mission-critical-count").textContent = `${criticalCount} CRITICAL`;
    if ($("mission-completion-rate")) $("mission-completion-rate").textContent = `${rate}%`;
}

function renderRecentMissions(data) {
    const container = $("recent-missions");

    if (!data.length) {
        container.innerHTML = `
            <tr>
                <td colspan="5" class="loading-cell">No recent missions logged.</td>
            </tr>
        `;
        return;
    }

    container.innerHTML = data.map((mission) => `
        <tr>
            <td><strong>${escapeHTML(mission.mission_name)}</strong></td>
            <td>${escapeHTML(mission.city_name || "Unknown")}</td>
            <td>${formatDate(mission.start_date)}</td>
            <td>
                <span class="priority ${slugifyClass(mission.priority)}">
                    ${escapeHTML(mission.priority)}
                </span>
            </td>
            <td>
                <span class="status ${slugifyClass(mission.status)}">
                    ${escapeHTML(mission.status)}
                </span>
            </td>
        </tr>
    `).join("");
}

function renderMissions() {
    const container = $("mission-table");
    const search = ($("mission-search")?.value || "").toLowerCase().trim();
    const statusFilter = $("mission-status-filter")?.value || "";
    const priorityFilter = $("mission-priority-filter")?.value || "";

    const filteredMissions = missions.filter((mission) => {
        const searchable = [
            mission.mission_name,
            mission.objective,
            mission.city_name,
            mission.villain_name
        ].join(" ").toLowerCase();

        const matchesSearch = searchable.includes(search);
        const matchesStatus = !statusFilter || mission.status === statusFilter;
        const matchesPriority = !priorityFilter || mission.priority === priorityFilter;
        return matchesSearch && matchesStatus && matchesPriority;
    });

    if (filteredMissions.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" class="loading-cell">No matching missions found.</td>
            </tr>
        `;
        return;
    }

    container.innerHTML = filteredMissions.map((mission) => `
        <tr>
            <td>
                <strong>${escapeHTML(mission.mission_name)}</strong>
                ${mission.objective ? `<small class="table-subtitle" title="${escapeHTML(mission.objective)}">${escapeHTML(mission.objective)}</small>` : ""}
            </td>

            <td>${escapeHTML(mission.city_name || "Unknown")}</td>
            <td>${escapeHTML(mission.villain_name || "None")}</td>

            <td>
                <span class="priority ${slugifyClass(mission.priority)}">
                    ${escapeHTML(mission.priority)}
                </span>
            </td>

            <td>
                <select
                    class="status-select"
                    data-id="${escapeHTML(mission.mission_id)}"
                    data-prev="${escapeHTML(mission.status)}"
                    aria-label="Change status for ${escapeHTML(mission.mission_name)}"
                >
                    ${["Planned", "Active", "Completed", "Cancelled"].map((status) => `
                        <option value="${status}" ${mission.status === status ? "selected" : ""}>
                            ${status}
                        </option>
                    `).join("")}
                </select>
            </td>

            <td>
                <button
                    type="button"
                    class="delete-mission-btn"
                    data-id="${escapeHTML(mission.mission_id)}"
                    title="Delete Mission"
                    aria-label="Delete ${escapeHTML(mission.mission_name)}"
                >
                    <i class="fa-solid fa-trash" aria-hidden="true"></i>
                </button>
            </td>
        </tr>
    `).join("");
}

function formatDate(date) {
    if (!date) return "Not scheduled";

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) {
        return String(date).slice(0, 10);
    }

    return parsed.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    });
}

async function deleteMission(id) {
    const mission = missions.find((item) => item.mission_id == id);
    const label = mission ? `"${mission.mission_name}"` : "this mission";

    const confirmed = await confirmAction(
        "DELETE MISSION",
        `Are you sure you want to delete ${label}?`
    );

    if (!confirmed) return;

    try {
        await apiRequest(`/missions/${id}`, { method: "DELETE" });
        showToast("Mission deleted successfully!");
        await refreshAll();
    } catch (error) {
        console.error(error);
        showToast(error.message, "error");
    }
}

async function updateMissionStatus(selectEl, id, status) {
    const previousStatus = selectEl.dataset.prev;
    selectEl.disabled = true;

    try {
        await apiRequest(`/missions/${id}/status`, {
            method: "PATCH",
            body: JSON.stringify({ status })
        });

        selectEl.dataset.prev = status;
        showToast("Mission status updated!");
        await refreshAll();
    } catch (error) {
        console.error(error);
        selectEl.value = previousStatus;
        showToast(error.message, "error");
    } finally {
        selectEl.disabled = false;
    }
}

// ========================================
// TEAMS & LOOKUPS
// ========================================

async function loadTeams() {
    teams = await apiRequest("/teams");
    renderTeams();
}

function renderTeams() {
    const container = $("team-grid");

    if (teams.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-users" aria-hidden="true"></i>
                <h3>No teams found</h3>
            </div>
        `;
        return;
    }

    const teamIcons = [
        "fa-shield-halved",
        "fa-earth-americas",
        "fa-crown",
        "fa-star"
    ];

    container.innerHTML = teams.map((team, index) => `
        <article class="team-card" style="animation-delay: ${index * 60}ms;">
            <div class="team-icon">
                <i class="fa-solid ${teamIcons[index % teamIcons.length]}" aria-hidden="true"></i>
            </div>

            <span class="section-kicker">CLASSIFIED DIVISION</span>
            <h2>${escapeHTML(team.team_name)}</h2>
            <p>${escapeHTML(team.description || "Protecting the universe.")}</p>

            <div class="team-info">
                <div>
                    <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                    ${escapeHTML(team.base_location || "Unknown")}
                </div>

                <div>
                    <i class="fa-solid fa-users" aria-hidden="true"></i>
                    ${escapeHTML(team.member_count)} Active Members
                </div>
            </div>
        </article>
    `).join("");
}

async function loadLookups() {
    const [cityData, villainData] = await Promise.all([
        apiRequest("/cities"),
        apiRequest("/villains")
    ]);

    cities = cityData;
    villains = villainData;

    const cityOptions = cities.map((city) => `
        <option value="${escapeHTML(city.city_id)}">${escapeHTML(city.city_name)}</option>
    `).join("");

    $("hero-city").innerHTML = `<option value="">Select a city</option>${cityOptions}`;
    $("mission-city").innerHTML = `<option value="">Select city</option>${cityOptions}`;

    $("mission-villain").innerHTML = `
        <option value="">Select villain</option>
        ${villains.map((villain) => `
            <option value="${escapeHTML(villain.villain_id)}">${escapeHTML(villain.villain_name)}</option>
        `).join("")}
    `;
}

// ========================================
// EVENT BINDINGS & NAVIGATION
// ========================================

$("hero-search")?.addEventListener("input", renderHeroes);
$("hero-alignment-filter")?.addEventListener("change", renderHeroes);
$("hero-sort")?.addEventListener("change", renderHeroes);

$("mission-search")?.addEventListener("input", renderMissions);
$("mission-status-filter")?.addEventListener("change", renderMissions);
$("mission-priority-filter")?.addEventListener("change", renderMissions);

$("hero-power-range")?.addEventListener("input", (e) => syncHeroPowerInputs(e.target.value));
$("hero-power")?.addEventListener("input", (e) => syncHeroPowerInputs(e.target.value));

$("add-hero-btn")?.addEventListener("click", () => {
    $("hero-form").reset();
    $("hero-id").value = "";
    syncHeroPowerInputs(80);
    $("hero-modal-title").textContent = "ADD NEW HERO";
    $("hero-dialog").showModal();
});

$("add-mission-btn")?.addEventListener("click", () => {
    $("mission-form").reset();
    $("mission-dialog").showModal();
});

$("dossier-edit-btn")?.addEventListener("click", () => {
    $("hero-dossier-dialog").close();
    if (currentDossierHeroId) {
        editHero(currentDossierHeroId);
    }
});

$("hero-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = $("hero-id").value;
    const heroData = {
        hero_name: $("hero-name").value.trim(),
        alias: $("hero-alias").value.trim(),
        real_identity: $("hero-identity").value.trim(),
        origin: $("hero-origin").value.trim(),
        power_level: clampPower($("hero-power").value),
        alignment: $("hero-alignment").value,
        city_id: $("hero-city").value || null
    };

    try {
        if (id) {
            await apiRequest(`/heroes/${id}`, {
                method: "PUT",
                body: JSON.stringify(heroData)
            });
            showToast("Hero updated successfully!");
        } else {
            await apiRequest("/heroes", {
                method: "POST",
                body: JSON.stringify(heroData)
            });
            showToast("New hero added successfully!");
        }

        $("hero-dialog").close();
        await refreshAll();
    } catch (error) {
        console.error(error);
        showToast(error.message, "error");
    }
});

$("mission-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const missionData = {
        mission_name: $("mission-name").value.trim(),
        objective: $("mission-objective").value.trim(),
        start_date: $("mission-date").value || null,
        priority: $("mission-priority").value,
        city_id: $("mission-city").value || null,
        villain_id: $("mission-villain").value || null
    };

    try {
        await apiRequest("/missions", {
            method: "POST",
            body: JSON.stringify(missionData)
        });

        $("mission-dialog").close();
        showToast("Mission created successfully!");
        await refreshAll();
    } catch (error) {
        console.error(error);
        showToast(error.message, "error");
    }
});

$("refresh-btn")?.addEventListener("click", async () => {
    const btn = $("refresh-btn");
    btn.classList.add("spinning");
    btn.disabled = true;

    try {
        await refreshAll();
        showToast("Command telemetry synchronized!");
    } finally {
        btn.classList.remove("spinning");
        btn.disabled = false;
    }
});

$("menu-toggle")?.addEventListener("click", () => toggleSidebar());
$("sidebar-close")?.addEventListener("click", () => toggleSidebar(false));
$("sidebar-backdrop")?.addEventListener("click", () => toggleSidebar(false));

window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
    if (event.matches) {
        toggleSidebar(false);
    }
});

document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => {
        const dialog = $(button.dataset.close);
        if (dialog) dialog.close();
    });
});

document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});

document.addEventListener("click", (event) => {
    const dossierTrigger = event.target.closest("[data-dossier-id]");
    if (dossierTrigger) {
        openHeroDossier(dossierTrigger.dataset.dossierId);
        return;
    }

    const viewButton = event.target.closest(".view-hero-btn");
    if (viewButton) {
        openHeroDossier(viewButton.dataset.id);
        return;
    }

    const editButton = event.target.closest(".edit-hero-btn");
    if (editButton) {
        editHero(editButton.dataset.id);
        return;
    }

    const deleteHeroButton = event.target.closest(".delete-hero-btn");
    if (deleteHeroButton) {
        deleteHero(deleteHeroButton.dataset.id);
        return;
    }

    const deleteMissionButton = event.target.closest(".delete-mission-btn");
    if (deleteMissionButton) {
        deleteMission(deleteMissionButton.dataset.id);
    }
});

document.addEventListener("change", (event) => {
    const statusSelect = event.target.closest(".status-select");
    if (statusSelect) {
        updateMissionStatus(statusSelect, statusSelect.dataset.id, statusSelect.value);
    }
});

document.addEventListener("keydown", (event) => {
    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";

    if (event.key === "/" && !isTyping) {
        event.preventDefault();
        $("hero-search")?.focus();
        $("hero-search")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
});

const navLinks = document.querySelectorAll(".nav-link");

function setActiveNav(targetId) {
    navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${targetId}`;
        link.classList.toggle("active", isMatch);

        if (isMatch && $("breadcrumb-current") && link.dataset.section) {
            $("breadcrumb-current").textContent = link.dataset.section;
        }
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const targetId = link.getAttribute("href")?.replace("#", "");
        if (targetId) setActiveNav(targetId);
        toggleSidebar(false);
    });
});

const sectionObserver = new IntersectionObserver(
    (entries) => {
        const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
            setActiveNav(visible.target.id);
        }
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35] }
);

document.querySelectorAll(".page-section").forEach((section) => {
    sectionObserver.observe(section);
});

// ========================================
// REFRESH & INITIALIZE
// ========================================

async function refreshAll() {
    await loadAllData();
}

document.addEventListener("DOMContentLoaded", async () => {
    updateCommandClock();
    setInterval(updateCommandClock, 1000);

    await loadAllData();

    if (window.location.hash) {
        const hashId = window.location.hash.slice(1);
        const target = $(hashId);
        if (target) {
            requestAnimationFrame(() => {
                const top = target.getBoundingClientRect().top + window.scrollY - 104;
                window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
                setActiveNav(hashId);
            });
        }
    }
});