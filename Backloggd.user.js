// ==UserScript==
// @name         Backloggd - Ultimate Gaming Hub
// @name:zh-CN   Backloggd - 终极游戏枢纽
// @namespace    https://greasyfork.org/en/users/1410951-nzar-bayezid
// @author       Nzar Bayezid (Unified & Fixed by Assistant)
// @version      2.01
// @description  Adds Steam, Xbox, HowLongToBeat, Metacritic, OpenCritic, IGDB, SteamDB, ProtonDB, App Store, Play Store, Global Consensus, GameStatus, and Quick Search integration widgets directly to Backloggd game pages.
// @description:zh-CN 将 Steam、Xbox、HowLongToBeat、Metacritic、OpenCritic、IGDB、SteamDB、ProtonDB、App Store、Play Store、Global Consensus、GameStatus 和 Quick Search 集成小部件直接添加到 Backloggd 游戏页面。
// @icon         https://www.backloggd.com/favicon.ico
// @require      https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js
// @match        https://backloggd.com/*
// @match        https://www.backloggd.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @connect      metacritic.com
// @connect      howlongtobeat.com
// @connect      api.opencritic.com
// @connect      opencritic.com
// @connect      query.wikidata.org
// @connect      html.duckduckgo.com
// @connect      store.steampowered.com
// @connect      api.steampowered.com
// @connect      igdb.com
// @connect      www.igdb.com
// @connect      api.igdb.com
// @connect      id.twitch.tv
// @connect      steamcharts.com
// @connect      steamcommunity.com
// @connect      www.protondb.com
// @connect      gog.com
// @connect      xbox.com
// @connect      displaycatalog.mp.microsoft.com
// @connect      playstation.com
// @connect      epicgames.com
// @connect      play.google.com
// @connect      itunes.apple.com
// @connect      gamestatus.info
// @license      MIT
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    /* ============================================================================
     * TABLE OF CONTENTS & SECTION INDEX
     * ============================================================================
     * [SEC-01] CONFIGURATION, DEFAULT SETTINGS & EMOJI MAPPINGS
     * [SEC-02] MENU COMMANDS & MAIN EXECUTION LIFECYCLE
     * [SEC-03] CSS DESIGN SYSTEM & UI STYLES
     * [SEC-04] DOM CONTAINER BUILDER & LAYOUT POSITIONS
     * [SEC-05] SETTINGS PANEL UI, TABS & EVENT HANDLERS
     * [SEC-06] SKELETON LOADERS & HELPER UTILITIES
     * [SEC-07] INTEGRATION: HOWLONGTOBEAT (HLTB)
     * [SEC-08] INTEGRATION: OPENCRITIC (OC)
     * [SEC-09] INTEGRATION: METACRITIC (MC)
     * [SEC-10] INTEGRATION: STEAM & STEAMDB
     * [SEC-11] INTEGRATION: IGDB & STORE ICONS
     * [SEC-12] INTEGRATION: PROTONDB & STEAM DECK
     * [SEC-13] DATA PROCESSING PIPELINE & API FETCHERS
     * [SEC-14] INTEGRATION: GOOGLE PLAY STORE (JSON-LD & DOM)
     * ============================================================================
     */

    /* --- [SEC-01] CONFIGURATION, DEFAULT SETTINGS & EMOJI MAPPINGS --- */
    const OBSERVER_CONFIG = { childList: true, subtree: true, attributes: false, characterData: false };

    // Default Settings
    const TAG_EMOJIS = {
        "Atmospheric": "🌫", "Fantasy": "🎭", "Relaxing": "🧘", "Funny": "😃",
        "Horror": "😱", "Sci-fi": "🚀", "Family Friendly": "👪", "Retro": "👾",
        "Dark": "😨", "Mystery": "🤫", "Psychological Horror": "🕴", "Survival": "🌲",
        "Comedy": "🤡", "Magic": "🪄", "Management": "💼", "Old School": "🕹️",
        "Sports": "🏅", "Building": "🏗️", "Tactical": "🤔", "Medieval": "🏰",
        "Emotional": "💔", "Dark Fantasy": "🧝", "Crafting": "🔧", "Romance": "💘",
        "Space": "🌠", "Futuristic": "🌆", "Logic": "🧩", "Racing": "🏁",
        "Survival Horror": "🎒", "Nature": "🌿", "1990's": "📼", "Surreal": "🫠",
        "Education": "🏫", "Post-apocalyptic": "☢️", "1980s": "🎸", "Economy": "🏦",
        "Lore-Rich": "📖", "War": "⚔️", "Historical": "📜", "Psychological": "🫂",
        "Investigation": "🔍", "Stealth": "🥷", "Zombies": "🧟", "Thriller": "🔪",
        "LGBTQ+": "🏳️‍🌈", "Military": "🪖", "Detective": "🕵️", "Dark Humor": "🗿",
        "Supernatural": "🔮", "Cyberpunk": "🔋", "Demons": "👿", "Driving": "🚗",
        "Aliens": "👽", "Robots": "🤖", "Loot": "📦", "Modern": "💻",
        "Comic Book": "💬", "Artificial Intelligence": "🤖", "Dystopian": "⛓", "Cats": "🐱",
        "Cozy": "🛏️", "Psychedelic": "🦄", "Dragons": "🐲", "Automation": "🤖",
        "Flight": "✈️", "Capitalism": "🤑", "Alternate History": "🕰️", "Parkour": "🧗",
        "Crime": "🚨", "Mythology": "👹", "Memes": "🤣", "Game Development": "🛠️",
        "Destruction": "💥", "Cooking": "🍲", "Philosophical": "🧙‍♂", "Dark Comedy": "🧛🏻",
        "Noir": "🕵️", "Lovecraftian": "🐙", "Swordplay": "🤺", "Science": "🔬",
        "Wholesome": "🤗", "Parody": "🥸", "Conspiracy": "👁️", "Gothic": "🦇",
        "Mining": "⛏️", "Agriculture": "🌾", "Satire": "🎭", "Underground": "🕳️",
        "Martial Arts": "🥋", "World War II": "🪂", "Fishing": "🎣", "Mechs": "🤖",
        "Ninja": "🥷", "Transportation": "🚌", "Dogs": "🐕", "Gambling": "🎰",
        "Underwater": "🌊", "Pirates": "🏴‍☠", "Political": "🗳️", "Trains": "🚂",
        "Time Travel": "⏳", "Steampunk": "🧷", "Vampires": "🧛", "Tanks": "🪖",
        "Immersive": "🌎", "Hunting": "🏹", "Hacking": "🔌", "Otome": "💘",
        "Politics": "🗳️", "Faith": "🙏", "Programming": "💻", "Dinosaurs": "🦖",
        "Western": "🤠", "Superhero": "🦸", "Diplomacy": "🤝", "Party": "🥳",
        "Naval": "🚢", "Assassins": "🗡️", "Snow": "❄️", "Sailing": "⛵",
        "Heist": "💸", "Football (Soccer)": "⚽", "Cold War": "☢️", "Horses": "🐎",
        "Animals": "🐾", "Archery": "🎯", "Transhumanism": "🧬", "Offroad": "🛻",
        "Farming": "🌾", "Nostalgia": "🕯️", "Sniper": "🏹", "Golf": "🏌️",
        "Boxing": "🥊", "Baseball": "⚾", "Werewolves": "🐺", "Mars": "🔴",
        "Motorbike": "🏍️", "Basketball": "🏀", "World War I": "🎖️", "Submarine": "🤿",
        "Dwarves": "⛏️", "Bikes": "🚲", "Rome": "🏛️", "Spaceships": "🛰",
        "Skateboarding": "🛹", "Mini Golf": "⛳", "Wrestling": "🤼", "Decorating": "🎨",
        "Football (American)": "🏈", "Billiards": "🎱", "Skating": "🛹", "Organizing": "🗂️",
        "Elves": "🧝", "Wuxia": "🥋", "Tennis": "🎾", "Vikings": "🛶",
        "Cycling": "🚴", "Xianxia": "🐉", "Cleaning": "🧽", "Motocross": "🚵🏿",
        "Birds": "🐦", "Hockey": "🏒", "Bowling": "🎳", "Lemmings": "🐹",
        "Cult": "🕯️", "Skiing": "⛷", "Snowboarding": "🏂", "Foxes": "🦊",
        "Samurai": "🗡️", "ATV": "🛻", "BMX": "🚲", "Capybaras": "🦫",
        "Wolves": "🐺", "Volleyball": "🏐", "Rugby": "🏉", "Zoo": "🦁",
        "Snooker": "🎱", "Indie": "🌱", "Action": "💥", "Casual": "😌",
        "Adventure": "🗺️", "Simulation": "🖥️", "Strategy": "💡", "RPG": "🎲",
        "Action-Adventure": "🌄", "Software": "💾", "Fighting": "🤼", "2D": "🖼️",
        "3D": "🧊", "Colorful": "🎨", "Pixel Graphics": "👾", "Cute": "🧸",
        "First-Person": "🙌", "Anime": "🌸", "Stylized": "🎨", "Third Person": "👤",
        "Top-Down": "🗺️", "Realistic": "📷", "Cartoony": "🖍️", "Hand-drawn": "🎨",
        "Minimalist": "☯", "Cartoon": "🖍️", "VR": "🥽", "Text-Based": "📝",
        "Cinematic": "🍿", "2.5D": "🌓", "Isometric": "🌆", "Abstract": "🤯",
        "Split Screen": "📺", "Voxel": "🧊", "FMV": "📺", "Beautiful": "🦚",
        "360 Video": "🌏", "Story Rich": "📚", "Combat": "⚔️", "Controller": "🎮",
        "Female Protagonist": "👩", "Choices Matter": "🧞", "PvE": "🌲", "PvP": "🥊",
        "Linear": "📏", "Multiple Endings": "🔚", "Open World": "🌍", "Physics": "⚛️",
        "Character Customization": "🦹", "Turn-Based Combat": "🛡️", "Resource Management": "📊", "Turn-Based Tactics": "🎲",
        "Procedural Generation": "🔀", "Tabletop": "🃏", "Hack and Slash": "🛡️", "Base Building": "🏠",
        "Score Attack": "🏅", "Dialogue Heavy": "💬", "Deckbuilding": "🎴", "Tutorial": "🎓",
        "Nonlinear": "〰️", "Inventory Management": "📦", "Perma Death": "☠️", "Team-Based": "👥",
        "Grid-Based Movement": "♟️", "Level Editor": "📖", "Moddable": "🛠️", "Class-Based": "🎭",
        "Trading": "💼", "Vehicular Combat": "🏎️", "Gun Customization": "🔫", "6DOF": "🚀",
        "Quick-Time Events": "⚡", "Bullet Time": "⏸️", "Time Manipulation": "⏳", "Dynamic Narration": "📚",
        "Hex Grid": "🔷", "Naval Combat": "🚢", "Music-Based Procedural Generation": "🤖", "Asymmetric VR": "🥽",
        "Puzzle": "🧩", "Arcade": "🕹", "Shooter": "🔫", "Visual Novel": "📚",
        "Platformer": "🏗️", "Roguelike": "👻", "Sandbox": "🧱", "Turn-Based Strategy": "🎲",
        "Point & Click": "🔎", "Action RPG": "💥", "Action Roguelike": "👻", "Interactive Fiction": "📚",
        "Strategy RPG": "🧠", "Walking Simulator": "🚶", "Dating Sim": "💘", "Card Game": "🃏",
        "Life Sim": "🧫", "JRPG": "🌸", "Party-Based RPG": "👥", "Utilities": "🔧",
        "Design & Illustration": "🎨", "Board Game": "🎲", "Tower Defense": "🏰", "RTS": "🌐",
        "City Builder": "🏙️", "Beat 'em up": "🥊", "2D Fighter": "🤼", "Automobile Sim": "🚗",
        "3D Fighter": "🤼", "Rhythm": "🎶", "Farming Sim": "🌽", "Auto Battler": "⚔️",
        "eSports": "🏆", "Word Game": "📚", "Party Game": "🎉", "Colony Sim": "🛖",
        "Space Sim": "🚀", "Grand Strategy": "🛡️", "Animation & Modeling": "📏", "MMORPG": "🏪",
        "Battle Royale": "🌪️", "God Game": "🌌", "Open World Survival Craft": "🌎", "Audio Production": "🎶",
        "Video Production": "📽", "4X": "🗺️", "MOBA": "💢", "Job Simulator": "🔧",
        "Trivia": "🤓", "Photo Editing": "📷", "Social Deduction": "🠊", "Pinball": "🧲",
        "Musou": "🔱", "Hobby Sim": "🌱", "Immersive Sim": "🌎", "Political Sim": "🏛️",
        "Outbreak Sim": "🦠", "Medical Sim": "🩺", "Exploration": "🗺", "2D Platformer": "📺",
        "Roguelite": "👻", "FPS": "🔫", "3D Platformer": "🦘", "Choose Your Own Adventure": "🧚",
        "Hidden Object": "🔍", "Side Scroller": "📺", "Bullet Hell": "💥", "Incremental": "📈",
        "Puzzle Platformer": "🧩", "Shoot 'Em Up": "🕹", "Dungeon Crawler": "🏰", "Idler": "🕒",
        "Top-Down Shooter": "🌟", "Time Management": "🕒", "Tactical RPG": "🛡️", "Third-Person Shooter": "🔫",
        "Collectathon": "📦", "Precision Platformer": "🕹", "CRPG": "💻", "Real Time Tactics": "▶️",
        "Card Battler": "🃏", "Arena Shooter": "🏟️", "Wargame": "⚔️", "Creature Collector": "🦎",
        "Souls-like": "💥", "Metroidvania": "💨", "Runner": "🏃", "Twin Stick Shooter": "🕹️",
        "Mystery Dungeon": "🏰", "Match 3": "3️⃣", "Looter Shooter": "🎒", "Roguelike Deckbuilder": "🎴",
        "Spectacle fighter": "🤸", "Solitaire": "♠️", "Hero Shooter": "🔫", "Combat Racing": "🏎️",
        "Action RTS": "💥", "Shop Keeper": "🛍️", "Trading Card Game": "🃏", "Boomer Shooter": "👴",
        "Sokoban": "📦", "Typing": "⌨️", "Bullet Heaven": "💥", "Traditional Roguelike": "👻",
        "Escape Room": "🗝️", "On-Rails Shooter": "🛤️", "Spelling": "🔤", "Desktop Companion": "🖥️",
        "Extraction Shooter": "🔫", "Boss Rush": "💥", "Mahjong": "🀄", "Espionage": "🕵️",
        "Poker": "🃏", "Falling Blocks": "🧱", "Language Learning": "🗣️", "Cricket": "🏏",
        "Short": "🤏", "Episodic": "🔢", "Gaming": "🎮", "Profile Features Limited": "🔒",
        "Demo Available": "💿", "Free to Play": "🆓", "AI Content Disclosed": "✨", "Early Access": "🐤",
        "Experimental": "⚗️", "Minigames": "🐜", "Software Training": "📚", "Remake": "🔄",
        "Sequel": "2️⃣"
    };
    const defaultSettings = {
        hltb: true, oc: true, mc: true, steam: true, steamLabels: true, steamFuzzy: false, steamdb: true, protondb: true, googleplay: true, appstore: true, consensus: true, consensusTotalCount: true, googleplayKFormat: true, googleplayForceUS: false, autoHideUnavailable: true, steamTitle: false, showLogos: true, showTitles: true, colorizeScores: true, hltbComplete: false,
        gamestatus: true, gsCrackStatus: true, gsDRM: true, gsGroups: true, gsAAA: true,
        steamPrice: true, steamTags: true, steamController: true, steamEarlyAccess: true,
        steamCountry: '', showSimilarGames: false, showSteamGallery: true,
        igdb: true, igdbClientId: 'uxe82upl38zb139c9nq3mkyrgsp1d6', igdbClientSecret: 'mo8v0ytl9isgf3nauy1f7a3s9xo9ek', igdbThemes: true, igdbPerspectives: true, igdbReleaseAge: true, igdbTrailers: true, igdbTrailerMode: 'overlay',
        xbox: true, xboxReviews: true, xboxGamePass: true, xboxPlayAnywhere: true, xboxOptimized: true, xboxPricing: true, xboxCloud: true,
        fontSize: 15, rowPaddingY: 6, rowPaddingX: 8, widgetGap: 4, steamKFormat: true, steamSectionGap: 9,
        collapsed: false, debug: false,
        layoutMode: 'middle', classicTooltips: false,
        quicksearch: true, quicksearchIcons: true, quicksearchLabels: true,
        quicksearchIconSize: 14, quicksearchPaddingY: 6, quicksearchPaddingX: 10, quicksearchRadius: 5,
        customLinks: [
            { name: "GamesLike", url: "https://gameslike.co/discover?q=WORD", icon: "" },
            { name: "IGG Games", url: "https://igg-games.com/?s=WORD", icon: "" },
            { name: "Skidrow Reloaded", url: "https://www.skidrowreloaded.com/?s=WORD", icon: "" },
            { name: "DODI Repacks", url: "https://dodi-repacks.site/?s=WORD", icon: "" },
            { name: "Online-Fix", url: "https://online-fix.me/index.php?do=search&subaction=search&story=WORD", icon: "" },
            { name: "AnkerGames", url: "https://ankergames.net/search/WORD", icon: "" }
        ],
        order: ['igdb', 'googleplay', 'appstore', 'steam', 'xbox', 'steamdb', 'gamestatus', 'protondb', 'consensus', 'mc', 'oc', 'hltb', 'quicksearch']
    };
    let userSettings = JSON.parse(GM_getValue('bl_integration_settings', JSON.stringify(defaultSettings)));

    // Fallback for older script versions without the new settings
    let migrated = false;
    if (typeof userSettings.consensus === 'undefined') {
        userSettings.consensus = true;
        if (!userSettings.order.includes('consensus')) {
            const mcIdx = userSettings.order.indexOf('mc');
            if (mcIdx !== -1) userSettings.order.splice(mcIdx, 0, 'consensus');
            else userSettings.order.push('consensus');
        }
        migrated = true;
    }
    if (typeof userSettings.consensusTotalCount === 'undefined') {
        userSettings.consensusTotalCount = true;
        migrated = true;
    }
    if (typeof userSettings.oc === 'undefined') {
        userSettings.oc = true;
        migrated = true;
    }
    if (!userSettings.order || !userSettings.order.includes('oc')) {
        userSettings.order = userSettings.order || ['hltb', 'mc', 'steam'];
        if (!userSettings.order.includes('oc')) {
            const hltbIdx = userSettings.order.indexOf('hltb');
            if (hltbIdx !== -1) {
                userSettings.order.splice(hltbIdx + 1, 0, 'oc');
            } else {
                userSettings.order.push('oc');
            }
        }
        migrated = true;
    }
    if (typeof userSettings.appstore === 'undefined') {
        userSettings.appstore = true;
        if (!userSettings.order.includes('appstore')) {
            const idx = userSettings.order.indexOf('googleplay');
            if (idx !== -1) userSettings.order.splice(idx + 1, 0, 'appstore');
            else userSettings.order.unshift('appstore');
        }
        migrated = true;
    }
    if (typeof userSettings.steamdb === 'undefined') {
        userSettings.steamdb = true;
        migrated = true;
    }
    if (!userSettings.order.includes('steamdb')) {
        const steamIdx = userSettings.order.indexOf('steam');
        if (steamIdx !== -1) userSettings.order.splice(steamIdx, 0, 'steamdb');
        else userSettings.order.push('steamdb');
        migrated = true;
    }

    if (typeof userSettings.gamestatus === 'undefined') {
        userSettings.gamestatus = true;
        migrated = true;
    }
    if (!userSettings.order.includes('gamestatus')) {
        const steamIdx = userSettings.order.indexOf('steam');
        if (steamIdx !== -1) userSettings.order.splice(steamIdx + 1, 0, 'gamestatus');
        else userSettings.order.push('gamestatus');
        migrated = true;
    }
    if (typeof userSettings.gsCrackStatus === 'undefined') { userSettings.gsCrackStatus = true; migrated = true; }
    if (typeof userSettings.gsDRM === 'undefined') { userSettings.gsDRM = true; migrated = true; }
    if (typeof userSettings.gsGroups === 'undefined') { userSettings.gsGroups = true; migrated = true; }
    if (typeof userSettings.gsAAA === 'undefined') { userSettings.gsAAA = true; migrated = true; }
    if (typeof userSettings.steamFuzzy === 'undefined') { userSettings.steamFuzzy = false; migrated = true; }
    if (typeof userSettings.steamTitle === 'undefined') { userSettings.steamTitle = false; migrated = true; }
    if (typeof userSettings.steamPrice === 'undefined') { userSettings.steamPrice = true; migrated = true; }
    if (typeof userSettings.steamTags === 'undefined') { userSettings.steamTags = true; migrated = true; }
    if (typeof userSettings.steamController === 'undefined') { userSettings.steamController = true; migrated = true; }
    if (typeof userSettings.steamEarlyAccess === 'undefined') { userSettings.steamEarlyAccess = true; migrated = true; }
    if (typeof userSettings.googleplayForceUS === 'undefined') { userSettings.googleplayForceUS = false; migrated = true; }
    if (typeof userSettings.showSimilarGames === 'undefined') { userSettings.showSimilarGames = false; migrated = true; }
    if (typeof userSettings.showSteamGallery === 'undefined') { userSettings.showSteamGallery = true; migrated = true; }
    if (typeof userSettings.steamSectionGap === 'undefined') { userSettings.steamSectionGap = 9; migrated = true; }
    if (typeof userSettings.steamCountry === 'undefined') { userSettings.steamCountry = ''; migrated = true; }
    if (typeof userSettings.showLogos === 'undefined') { userSettings.showLogos = true; migrated = true; }
    if (typeof userSettings.showTitles === 'undefined') { userSettings.showTitles = true; migrated = true; }
    if (typeof userSettings.colorizeScores === 'undefined') { userSettings.colorizeScores = true; migrated = true; }
    if (typeof userSettings.hltbComplete === 'undefined') { userSettings.hltbComplete = false; migrated = true; }
    if (typeof userSettings.fontSize === 'undefined') { userSettings.fontSize = 15; migrated = true; }
    if (typeof userSettings.rowPaddingY === 'undefined') { userSettings.rowPaddingY = 6; migrated = true; }
    if (typeof userSettings.rowPaddingX === 'undefined') { userSettings.rowPaddingX = 8; migrated = true; }
    if (typeof userSettings.classicTooltips === 'undefined') { userSettings.classicTooltips = false; migrated = true; }
    if (typeof userSettings.xbox === 'undefined') { userSettings.xbox = true; migrated = true; }
    if (typeof userSettings.xboxReviews === 'undefined') { userSettings.xboxReviews = true; migrated = true; }
    if (typeof userSettings.xboxGamePass === 'undefined') { userSettings.xboxGamePass = true; migrated = true; }
    if (typeof userSettings.xboxPlayAnywhere === 'undefined') { userSettings.xboxPlayAnywhere = true; migrated = true; }
    if (typeof userSettings.xboxOptimized === 'undefined') { userSettings.xboxOptimized = true; migrated = true; }
    if (typeof userSettings.xboxTrailers === 'undefined') { userSettings.xboxTrailers = true; migrated = true; }
    if (typeof userSettings.xboxTrailerMode === 'undefined') { userSettings.xboxTrailerMode = 'overlay'; migrated = true; }
    if (typeof userSettings.xboxPricing === 'undefined') { userSettings.xboxPricing = true; migrated = true; }
    if (typeof userSettings.xboxCloud === 'undefined') { userSettings.xboxCloud = true; migrated = true; }
    if (!userSettings.order.includes('xbox')) {
        const steamIdx = userSettings.order.indexOf('steam');
        if (steamIdx !== -1) userSettings.order.splice(steamIdx + 1, 0, 'xbox');
        else userSettings.order.push('xbox');
        migrated = true;
    }

    let pageCache = { title: '' };
    function resetPageCache(title = '') {
        pageCache = {
            title: title,
            hltb: null,
            oc: null,
            mc: null,
            steam: null,
            steamAppId: null,
            steamFallback: false,
            mcFallback: false,
            exactMcUrl: null,
            steamPromise: null,
            steamdb: null,
            protondb: null,
            igdb: null,
            igdbPromise: null,
            googleplay: null,
            googlePlayUrl: null,
            googlePlayAppId: null,
            appstore: null,
            appStoreId: null,
            gamestatus: null,
            gamestatusPromise: null,
            storeUrls: {}
        };
    }
    resetPageCache();
    if (typeof userSettings.widgetGap === 'undefined') { userSettings.widgetGap = 4; migrated = true; }
    if (typeof userSettings.steamKFormat === 'undefined') { userSettings.steamKFormat = true; migrated = true; }
    if (typeof userSettings.collapsed === 'undefined') { userSettings.collapsed = false; migrated = true; }
    if (typeof userSettings.debug === 'undefined') { userSettings.debug = false; migrated = true; }
    if (typeof userSettings.igdb === 'undefined') {
        userSettings.igdb = false;
        if (!userSettings.order.includes('igdb')) {
            userSettings.order.unshift('igdb');
        }
        migrated = true;
    }
    if (typeof userSettings.igdbClientId === 'undefined') { userSettings.igdbClientId = ''; migrated = true; }
    if (typeof userSettings.igdbClientSecret === 'undefined') { userSettings.igdbClientSecret = ''; migrated = true; }
    if (typeof userSettings.igdbThemes === 'undefined') { userSettings.igdbThemes = true; migrated = true; }
    if (typeof userSettings.igdbPerspectives === 'undefined') { userSettings.igdbPerspectives = true; migrated = true; }
    if (typeof userSettings.igdbReleaseAge === 'undefined') { userSettings.igdbReleaseAge = true; migrated = true; }
    if (typeof userSettings.layoutMode === 'undefined') { userSettings.layoutMode = 'middle'; migrated = true; }
    if (typeof userSettings.protondb === 'undefined') {
        userSettings.protondb = true;
        if (!userSettings.order.includes('protondb')) {
            const steamdbIdx = userSettings.order.indexOf('steamdb');
            if (steamdbIdx !== -1) userSettings.order.splice(steamdbIdx + 1, 0, 'protondb');
            else userSettings.order.push('protondb');
        }
        migrated = true;
    }
    if (typeof userSettings.googleplay === 'undefined') {
        userSettings.googleplay = true;
        if (!userSettings.order.includes('googleplay')) {
            const igdbIdx = userSettings.order.indexOf('igdb');
            if (igdbIdx !== -1) userSettings.order.splice(igdbIdx + 1, 0, 'googleplay');
            else userSettings.order.unshift('googleplay');
        }
        migrated = true;
    }
    if (typeof userSettings.googleplayKFormat === 'undefined') { userSettings.googleplayKFormat = true; migrated = true; }
    if (typeof userSettings.autoHideUnavailable === 'undefined') { userSettings.autoHideUnavailable = true; migrated = true; }

    if (typeof userSettings.quicksearch === 'undefined') {
        userSettings.quicksearch = true;
        if (!userSettings.order.includes('quicksearch')) userSettings.order.push('quicksearch');
        userSettings.customLinks = JSON.parse(JSON.stringify(defaultSettings.customLinks));
        migrated = true;
    }
    if (typeof userSettings.quicksearchIcons === 'undefined') { userSettings.quicksearchIcons = true; migrated = true; }
    if (typeof userSettings.quicksearchLabels === 'undefined') { userSettings.quicksearchLabels = true; migrated = true; }
    if (typeof userSettings.quicksearchIconSize === 'undefined') { userSettings.quicksearchIconSize = 14; migrated = true; }
    if (typeof userSettings.quicksearchPaddingY === 'undefined') { userSettings.quicksearchPaddingY = 6; migrated = true; }
    if (typeof userSettings.quicksearchPaddingX === 'undefined') { userSettings.quicksearchPaddingX = 10; migrated = true; }
    if (typeof userSettings.quicksearchRadius === 'undefined') { userSettings.quicksearchRadius = 5; migrated = true; }

    if (migrated) {
        GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
    }

    /* --- [SEC-02] MENU COMMANDS & MAIN EXECUTION LIFECYCLE --- */
    if (typeof GM_registerMenuCommand !== 'undefined') {
        GM_registerMenuCommand("⚙️ Open Integration Settings", () => {
            ensureSettingsPanel();
            $('#ci-settings-panel').slideToggle('fast');
        });

        GM_registerMenuCommand("📐 Layout: 3rd Column (Right)", () => {
            userSettings.layoutMode = 'right';
            GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
            injectCSS();
            buildUIContainer();
            processGameData();
        });

        GM_registerMenuCommand("📐 Layout: Under Game Cover (Left)", () => {
            userSettings.layoutMode = 'left';
            GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
            injectCSS();
            buildUIContainer();
            processGameData();
        });

        GM_registerMenuCommand("📐 Layout: Under Game Stats (Middle)", () => {
            userSettings.layoutMode = 'middle';
            GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
            injectCSS();
            buildUIContainer();
            processGameData();
        });

        GM_registerMenuCommand("📐 Layout: Floating Corner Dock (Backup)", () => {
            userSettings.layoutMode = 'floating';
            GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
            injectCSS();
            buildUIContainer();
            processGameData();
        });

        GM_registerMenuCommand("🔄 Reset Settings to Default", () => {
            if (confirm("Reset all Backloggd Integration settings to defaults?")) {
                userSettings = JSON.parse(JSON.stringify(defaultSettings));
                GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
                injectCSS();
                buildUIContainer();
                processGameData();
                alert("Settings reset to defaults!");
            }
        });
    }

    const Logger = {
        prefix: "UltimateGamingHub",
        _format: function (module, msg) {
            const modStr = module ? ` [${module}]` : '';
            return [`%c[${this.prefix}]%c${modStr}%c ${msg}`, 'color: #888;', 'color: #5bbc6a; font-weight: bold;', 'color: inherit;'];
        },
        debug: function (module, msg, ...args) {
            if (!userSettings.debug) return;
            const [fmt, ...styles] = this._format(module, msg);
            console.log(fmt, ...styles, ...args);
        },
        info: function (module, msg, ...args) {
            const [fmt, ...styles] = this._format(module, msg);
            console.log(fmt, ...styles, ...args);
        },
        success: function (module, msg, ...args) {
            if (!userSettings.debug) return;
            const modStr = module ? ` [${module}]` : '';
            console.log(`%c[${this.prefix}]%c${modStr}%c ✅ ${msg}`, 'color: #888;', 'color: #5bbc6a; font-weight: bold;', 'color: #5bbc6a;', ...args);
        },
        warn: function (module, msg, ...args) {
            const modStr = module ? ` [${module}]` : '';
            console.warn(`%c[${this.prefix}]%c${modStr}%c ⚠️ ${msg}`, 'color: #888;', 'color: #ffcc00; font-weight: bold;', 'color: inherit;', ...args);
        },
        error: function (module, msg, ...args) {
            const modStr = module ? ` [${module}]` : '';
            console.error(`%c[${this.prefix}]%c${modStr}%c 💥 ${msg}`, 'color: #888;', 'color: #ff5555; font-weight: bold;', 'color: inherit;', ...args);
        },
        timing: function (module, msg, ms) {
            if (!userSettings.debug) return;
            const modStr = module ? ` [${module}]` : '';
            console.log(`%c[${this.prefix}]%c${modStr}%c ⏱️ ${msg} (${ms}ms)`, 'color: #888;', 'color: #a0a0ff; font-weight: bold;', 'color: inherit;');
        }
    };

    let processing = false;
    let currentPath = '';

    // --- Main Execution Loop ---
    function mainExecutor() {
        if (document.visibilityState === 'hidden') return;
        if (processing) return;

        const path = window.location.pathname;
        if (!path.startsWith('/games/') || path === '/games/' || path.includes('/search')) {
            if (currentPath !== location.pathname) currentPath = '';
            $('#custom-integrations-sidebar').remove();
            $('#custom-integrations-wrapper').remove();
            return;
        }

        const titleEl = document.querySelector(".game-title-section h1") || document.querySelector("h1");
        const gameBody = document.querySelector('#game-body') || document.querySelector('.game-page') || document.querySelector('main');
        const leftSidebar = $("#interaction-sidebar .sticky-sidebar");

        if (!titleEl || (!gameBody && !leftSidebar.length)) {
            if (currentPath !== location.pathname) currentPath = '';
            return;
        }

        try {
            // Reset failures if selectors are found
            GM_setValue('bl_selector_failures', 0);
            const warningEl = document.querySelector('#ci-breaking-warning');
            if (warningEl) warningEl.remove();

            if (location.pathname === currentPath && document.querySelector('#custom-integrations-wrapper')) return;

            currentPath = location.pathname;
            processing = true;

            const newTitle = getNormalizedGameName();
            if (pageCache.title !== newTitle) {
                resetPageCache(newTitle);
            }

            injectCSS();
            buildUIContainer();
            processGameData();

        } catch (e) {
            Logger.error('Core', 'Error in mainExecutor:', e);
            processing = false;
        }
    }

    function getNormalizedGameName() {
        let titleEl = document.querySelector(".game-title-section h1") || document.querySelector("h1");
        if (titleEl && titleEl.textContent.trim()) return titleEl.textContent.trim();
        const pageTitle = document.title || "";
        return pageTitle.split('(')[0].replace(/- Backloggd/i, '').trim();
    }

    function getSanitizedTitle(name) {
        return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z _0-9`~!@#$%^&*()-=+|\\\]}[{;:'",<.>/?]/gi, '').toLowerCase();
    }

    /* --- [SEC-03] CSS DESIGN SYSTEM & UI STYLES --- */
    function injectCSS() {
        $('#ci-styles').remove();

        const styles = `
            <style id="ci-styles">
                /* SIMILAR GAMES CAROUSEL */
                .ci-similar-wrap {
                    margin-top: 1rem;
                    width: 100%;
                    max-width: 100%;
                    min-width: 0;
                    box-sizing: border-box;
                }
                .ci-similar__head {
                    display: flex;
                    align-items: baseline;
                    justify-content: space-between;
                    gap: 0.75rem;
                    margin-bottom: 0.45rem;
                }
                .ci-similar__title {
                    font-size: 0.78rem;
                    font-weight: 700;
                    letter-spacing: 0.04em;
                    text-transform: uppercase;
                    color: #9aa0a6;
                }
                .ci-similar__link {
                    font-size: 0.78rem;
                    color: #839df9;
                    text-decoration: none;
                }
                .ci-similar__link:hover {
                    color: #badefc;
                    text-decoration: underline;
                }
                .ci-similar__track {
                    display: flex;
                    flex-wrap: nowrap;
                    gap: 0.5rem;
                    max-width: 100%;
                    min-width: 0;
                    overflow-x: auto;
                    overflow-y: hidden;
                    padding-bottom: 0.35rem;
                    scroll-snap-type: x proximity;
                    overscroll-behavior-x: contain;
                    -webkit-overflow-scrolling: touch;
                    touch-action: pan-x;
                    scrollbar-width: thin;
                    scrollbar-color: rgba(255, 255, 255, 0.28) rgba(255, 255, 255, 0.06);
                }
                .ci-similar__track::-webkit-scrollbar {
                    height: 6px;
                }
                .ci-similar__track::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.06);
                    border-radius: 999px;
                }
                .ci-similar__track::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.28);
                    border-radius: 999px;
                }
                .ci-similar__card {
                    flex: 0 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 0.35rem;
                    width: 118px;
                    scroll-snap-align: start;
                }
                .ci-similar__cover {
                    position: relative;
                    border-radius: 8px;
                    overflow: hidden;
                    background: #12151c;
                    aspect-ratio: 600 / 900;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .ci-similar__badge {
                    position: absolute;
                    top: 4px;
                    right: 4px;
                    display: inline-flex;
                    align-items: center;
                    background: rgba(18, 22, 30, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 4px;
                    padding: 2px 4px;
                    font-size: 0.65rem;
                    font-weight: 700;
                    color: #fff;
                    z-index: 2;
                    pointer-events: none;
                }
                .ci-similar__pct {
                    color: #67c1f5;
                    margin-right: 3px;
                }
                .ci-similar__match {
                    color: #9aa0a6;
                    font-weight: 500;
                }
                .ci-similar__hit {
                    display: block;
                    width: 100%;
                    height: 100%;
                    transition: opacity 0.2s;
                }
                .ci-similar__hit:hover {
                    opacity: 0.8;
                }
                .ci-similar__hit img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .ci-similar__meta {
                    text-decoration: none;
                    color: #badefc;
                    line-height: 1.2;
                }
                .ci-similar__meta:hover .ci-similar__name {
                    text-decoration: underline;
                }
                .ci-similar__name {
                    display: block;
                    font-size: 0.75rem;
                    font-weight: 600;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                @media (min-width: 1200px) {
                    #game-body {
                        position: relative !important;
                    }
                    #custom-integrations-sidebar {
                        position: absolute !important;
                        top: 390px !important;
                        left: 100% !important;
                        margin-left: 20px !important;
                        width: 260px !important;
                        padding-left: 0 !important;
                        padding-right: 0 !important;
                        z-index: 99 !important;
                    }
                }
                #custom-integrations-wrapper {
                    --ci-font-size: ${userSettings.fontSize}px;
                    --ci-row-padding-y: ${userSettings.rowPaddingY}px;
                    --ci-row-padding-x: ${userSettings.rowPaddingX}px;
                    --ci-widget-gap: ${userSettings.widgetGap}px;
                    --ci-qs-icon-size: ${userSettings.quicksearchIconSize}px;
                    --ci-qs-padding-y: ${userSettings.quicksearchPaddingY}px;
                    --ci-qs-padding-x: ${userSettings.quicksearchPaddingX}px;
                    --ci-qs-radius: ${userSettings.quicksearchRadius}px;
                }
                .ci-horizontal-layout #ci-content-area {
                    flex-direction: row !important;
                    flex-wrap: wrap !important;
                    align-items: stretch !important;
                    gap: 8px !important;
                }
                .ci-horizontal-layout #ci-content-area > * {
                    flex: 1 1 200px !important;
                    min-width: 180px !important;
                    margin: 0 !important;
                }
                .ci-stats-box {
                    background: linear-gradient(145deg, #1e222b, #252a36);
                    border: 1px solid rgba(59, 65, 78, 0.8);
                    border-radius: 12px;
                    padding: 4px 3px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
                    position: relative;
                    margin-bottom: 12px;
                }
                .ci-stat-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: var(--ci-row-padding-y) var(--ci-row-padding-x);
                    background: rgba(30, 34, 43, 0.6);
                    border: 1px solid rgba(59, 65, 78, 0.4);
                    border-radius: 8px;
                    text-decoration: none !important;
                    transition: all 0.2s ease-in-out;
                    margin: 0;
                    color: inherit;
                    width: 100%;
                    box-sizing: border-box;
                }
                .ci-stat-row.ci-centered {
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 4px;
                }
                .ci-stat-row.ci-centered .ci-label-group { justify-content: center; }
                .ci-stat-row.ci-centered .ci-stat-value { text-align: center; width: 100%; }

                .ci-stat-row:hover:not(.ci-skeleton-row) {
                    background: rgba(186, 222, 252, 0.08);
                    border-color: rgba(186, 222, 252, 0.2);
                    color: #ffffff !important;
                }
                .ci-label-group {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: var(--ci-font-size);
                    font-weight: 500;
                    white-space: nowrap;
                }
                .ci-label-group:empty {
                    display: none !important;
                }
                .ci-logo-container {
                    background: transparent;
                    color: #badefc;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    box-shadow: none;
                    flex-shrink: 0;
                    overflow: hidden;
                }
                .ci-logo-container i {
                    font-size: 12px;
                    color: #badefc;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .ci-logo-container svg, .ci-logo-container img {
                    display: block;
                    width: 14px;
                    height: 14px;
                }
                .ci-logo-container img {
                    object-fit: contain;
                }
                .ci-stat-value { color: #ffffff; font-size: calc(var(--ci-font-size) - 0.5px); letter-spacing: 0.2px; line-height: 1.3; }
                .ci-dim-text { color: #a0a0a0; font-weight: normal; }
                .ci-bold-text { color: #ffffff; font-weight: 700; }
                .ci-stat-row:hover:not(.ci-skeleton-row) .ci-bold-text:not([class*="ci-color-"]) { color: #badefc !important; }

                /* Dynamic Review & Score Colors */
                .ci-color-green { color: #5cda5c !important; }
                .ci-color-pale-green { color: #a2c942 !important; }
                .ci-color-yellow { color: #fbc02d !important; }
                .ci-color-orange { color: #ff9800 !important; }
                .ci-color-red { color: #ff5c5c !important; }

                #ci-settings-toggle {
                    position: absolute; top: 6px; right: 6px; background: transparent;
                    border: 1px solid transparent; border-radius: 6px; color: #6a7380;
                    cursor: pointer; font-size: 13px; width: 24px; height: 24px;
                    display: flex; align-items: center; justify-content: center;
                    z-index: 10; transition: all 0.2s; padding: 0;
                }
                #ci-settings-toggle:hover { color: #ffffff; background: rgba(36, 40, 50, 0.8); border-color: rgba(59, 65, 78, 0.8); }

                #ci-collapse-toggle {
                    position: absolute; top: 6px; right: 32px; background: transparent;
                    border: 1px solid transparent; border-radius: 6px; color: #6a7380;
                    cursor: pointer; font-size: 11px; width: 24px; height: 24px;
                    display: flex; align-items: center; justify-content: center;
                    z-index: 10; transition: all 0.2s; padding: 0;
                }
                #ci-collapse-toggle:hover { color: #ffffff; background: rgba(36, 40, 50, 0.8); border-color: rgba(59, 65, 78, 0.8); }

                /* Premium Settings Panel Layout */
                #ci-settings-panel {
                    display: none;
                    background: #181b22;
                    border: 1px solid rgba(59, 65, 78, 0.8);
                    border-radius: 12px;
                    padding: 12px;
                    margin-bottom: 12px;
                    color: #e0e0e0;
                    box-shadow: 0 8px 24px rgba(0,0,0,0.45);
                    font-family: inherit;
                }
                .ci-settings-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    border-bottom: 1px solid rgba(59, 65, 78, 0.6);
                    padding-bottom: 8px;
                    margin-bottom: 10px;
                }
                .ci-settings-header-title {
                    font-size: 12px;
                    font-weight: 700;
                    color: #badefc;
                    text-transform: uppercase;
                    letter-spacing: 0.8px;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }

                /* Tab Bar Navigation */
                .ci-tabs-nav {
                    display: flex;
                    gap: 4px;
                    background: rgba(26, 30, 38, 0.8);
                    padding: 4px;
                    border-radius: 8px;
                    border: 1px solid rgba(59, 65, 78, 0.5);
                    margin-bottom: 12px;
                }
                .ci-tab-btn {
                    flex: 1;
                    background: transparent;
                    border: none;
                    color: #9da7b3;
                    font-size: 11px;
                    font-weight: 600;
                    padding: 6px 4px;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 4px;
                }
                .ci-tab-btn:hover {
                    color: #ffffff;
                    background: rgba(255, 255, 255, 0.05);
                }
                .ci-tab-btn.active {
                    background: #287FC2;
                    color: #ffffff;
                    box-shadow: 0 2px 6px rgba(40, 127, 194, 0.4);
                }

                /* Tab Content Panels */
                .ci-tab-content {
                    display: none;
                }
                .ci-tab-content.active {
                    display: block;
                }

                /* Setting Item & Toggle Switch */
                .ci-setting-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 8px 10px;
                    background: rgba(30, 34, 43, 0.5);
                    border: 1px solid rgba(59, 65, 78, 0.35);
                    border-radius: 8px;
                    margin-bottom: 6px;
                    transition: border-color 0.2s;
                }
                .ci-setting-row:hover {
                    border-color: rgba(186, 222, 252, 0.25);
                }
                .ci-setting-label-text {
                    font-size: 11.5px;
                    color: #cdd6df;
                    font-weight: 500;
                    user-select: none;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }
                .ci-setting-subtext {
                    font-size: 10px;
                    color: #7e8a97;
                    font-weight: 400;
                }

                /* Custom Toggle Switch */
                .ci-toggle-switch {
                    position: relative;
                    display: inline-block;
                    width: 36px;
                    height: 20px;
                    flex-shrink: 0;
                }
                .ci-toggle-switch input {
                    opacity: 0;
                    width: 0;
                    height: 0;
                }
                .ci-toggle-slider {
                    position: absolute;
                    cursor: pointer;
                    top: 0; left: 0; right: 0; bottom: 0;
                    background-color: #3b414e;
                    transition: .25s ease;
                    border-radius: 20px;
                }
                .ci-toggle-slider:before {
                    position: absolute;
                    content: "";
                    height: 14px;
                    width: 14px;
                    left: 3px;
                    bottom: 3px;
                    background-color: white;
                    transition: .25s ease;
                    border-radius: 50%;
                }
                .ci-toggle-switch input:checked + .ci-toggle-slider {
                    background-color: #287FC2;
                }
                .ci-toggle-switch input:checked + .ci-toggle-slider:before {
                    transform: translateX(16px);
                }

                /* Integrations Reorder Items */
                .ci-setting-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 6px;
                    padding: 8px 10px;
                    background: rgba(30, 34, 43, 0.5);
                    border: 1px solid rgba(59, 65, 78, 0.35);
                    border-radius: 8px;
                    transition: border-color 0.2s;
                }
                .ci-setting-item:hover {
                    border-color: rgba(186, 222, 252, 0.25);
                }
                .ci-setting-left {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .ci-setting-controls {
                    display: flex;
                    gap: 4px;
                }
                .ci-reorder-btn {
                    background: rgba(43, 48, 61, 0.6);
                    border: 1px solid rgba(59, 65, 78, 0.5);
                    color: #a0a0a0;
                    cursor: pointer;
                    padding: 2px 6px;
                    font-size: 11px;
                    border-radius: 4px;
                    transition: all 0.2s;
                }
                .ci-reorder-btn:hover {
                    color: #ffffff;
                    background: rgba(40, 127, 194, 0.4);
                    border-color: #287FC2;
                }

                /* Bulk Action Bar */
                .ci-bulk-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: 6px;
                    margin-bottom: 8px;
                }
                .ci-bulk-btn {
                    background: rgba(43, 48, 61, 0.6);
                    border: 1px solid rgba(59, 65, 78, 0.5);
                    color: #badefc;
                    cursor: pointer;
                    padding: 3px 8px;
                    font-size: 10.5px;
                    border-radius: 4px;
                    transition: all 0.2s;
                }
                .ci-bulk-btn:hover {
                    background: rgba(40, 127, 194, 0.4);
                    border-color: #287FC2;
                    color: #fff;
                }

                /* Footer Action Buttons */
                .ci-settings-save-btn {
                    width: 100%;
                    background: #287FC2;
                    color: white;
                    border: none;
                    padding: 8px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 700;
                    font-size: 12px;
                    transition: background-color 0.2s;
                    margin-top: 10px;
                }
                .ci-settings-save-btn:hover {
                    background: #3598db;
                }

                /* Collapsible Accordions */
                .ci-collapsible {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    cursor: pointer;
                    padding: 8px 10px;
                    margin-top: 8px;
                    margin-bottom: 2px;
                    background: rgba(30, 34, 43, 0.5);
                    border: 1px solid rgba(59, 65, 78, 0.35);
                    border-radius: 8px;
                    transition: border-color 0.2s;
                    user-select: none;
                }
                .ci-collapsible:hover {
                    border-color: rgba(186, 222, 252, 0.25);
                }
                .ci-collapsible-title {
                    font-size: 11px;
                    font-weight: bold;
                    text-transform: uppercase;
                    color: #badefc;
                    letter-spacing: 0.5px;
                }
                .ci-collapsible-icon {
                    font-size: 10px;
                    color: #7e8a97;
                    transition: transform 0.2s;
                }
                .ci-collapsible.active .ci-collapsible-icon {
                    transform: rotate(90deg);
                }
                .ci-collapsible-content {
                    display: none;
                    flex-direction: column;
                    gap: 4px;
                    padding-left: 8px;
                    border-left: 2px solid rgba(40, 127, 194, 0.3);
                    margin-left: 4px;
                    margin-bottom: 8px;
                }
                /* Tooltips */
                .ci-tooltip {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                    margin-left: 6px;
                    cursor: help;
                    font-size: 11px;
                }
                .ci-tooltip:hover {
                    color: #badefc;
                }
                .ci-tooltip::after {
                    content: attr(data-title);
                    position: absolute;
                    bottom: 150%;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(15, 18, 25, 0.95);
                    color: #fff;
                    padding: 5px 8px;
                    border-radius: 4px;
                    font-size: 10px;
                    white-space: nowrap;
                    opacity: 0;
                    visibility: hidden;
                    transition: opacity 0.2s, visibility 0.2s;
                    z-index: 10000;
                    border: 1px solid rgba(59, 65, 78, 0.8);
                    box-shadow: 0 4px 6px rgba(0,0,0,0.3);
                    pointer-events: none;
                    font-weight: normal;
                }
                .ci-tooltip:hover::after {
                    opacity: 1;
                    visibility: visible;
                }

                /* Custom Scrollbar for Floating Dock */
                #ci-content-area::-webkit-scrollbar { width: 6px; }
                #ci-content-area::-webkit-scrollbar-track { background: transparent; }
                #ci-content-area::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
                #ci-content-area::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }

                @keyframes ci-pulse { 0% { opacity: 0.5; } 50% { opacity: 0.2; } 100% { opacity: 0.5; } }
                .ci-skeleton-row { cursor: default; }
                .ci-skeleton-icon { width: 24px; height: 24px; background: #3b414e; border-radius: 6px; animation: ci-pulse 1.5s infinite ease-in-out; }
                .ci-skeleton-text { width: 60px; height: 12px; background: #3b414e; border-radius: 4px; margin-left: 6px; animation: ci-pulse 1.5s infinite ease-in-out; }
                .ci-skeleton-data { width: 100px; height: 12px; background: #3b414e; border-radius: 4px; margin: 4px auto 0 auto; animation: ci-pulse 1.5s infinite ease-in-out; animation-delay: 0.2s;}
                /* QUICK SEARCH WIDGET */
                .ci-quick-search-container { display: flex; flex-wrap: wrap; gap: 6px; padding: 2px 4px; justify-content: center; }
                .ci-quick-chip { background: #1e222d; padding: var(--ci-qs-padding-y) var(--ci-qs-padding-x); border-radius: var(--ci-qs-radius); display: inline-flex; align-items: center; gap: 6px; color: #e5e7eb; font-size: calc(var(--ci-font-size) - 2px); font-weight: 500; text-decoration: none !important; transition: all 0.2s; border: 1px solid rgba(255,255,255,0.05); }
                .ci-quick-chip:hover { background: #3b4152; border-color: rgba(255,255,255,0.15); color: #fff; }
                .ci-quick-chip img { width: var(--ci-qs-icon-size); height: var(--ci-qs-icon-size); border-radius: 3px; object-fit: contain; }
                .ci-quick-chip span { line-height: 1; margin-top: 1px; }

                /* LINK MANAGER SETTINGS UI */
                .ci-link-manager-row { background: #1e222d; border: 1px solid rgba(59,65,78,0.6); border-radius: 6px; padding: 10px; margin-bottom: 10px; display: flex; flex-direction: column; gap: 4px; }
                .ci-link-manager-header { display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
                .ci-link-header-title { font-size: 14px; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; padding-right: 10px; }
                .ci-link-drag-handle { color: #6b7280; font-size: 12px; font-weight: bold; user-select: none; }
                .ci-link-inputs { display: flex; gap: 8px; width: 100%; }
                .ci-input-group { display: flex; flex-direction: column; gap: 4px; flex: 1; }
                .ci-input-group label { font-size: 10.5px; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.5px; font-weight: bold; }
                .ci-input-group input { background: #111827; border: 1px solid #3b4152; color: #fff; padding: 5px 8px; border-radius: 4px; font-size: 12px; width: 100%; box-sizing: border-box; }
                .ci-input-group input:focus { border-color: #3b82f6; outline: none; }
                .ci-btn-delete-link { background: #ef4444; color: white; border: none; padding: 3px 8px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: bold; transition: background 0.15s; }
                .ci-btn-delete-link:hover { background: #dc2626; }
                .ci-btn-add-link { background: #8b5cf6; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: bold; width: 100%; margin-top: 4px; transition: background 0.15s; }
                .ci-btn-add-link:hover { background: #7c3aed; }
                .ci-link-controls { display: flex; gap: 6px; }
                .ci-btn-move { background: #3b414e; color: #fff; border: none; padding: 3px 6px; border-radius: 4px; cursor: pointer; font-size: 11px; }
                .ci-btn-move:hover { background: #4b5563; }
            </style>
        `;
        $('head').append(styles);
    }

    /* --- [SEC-04] DOM CONTAINER BUILDER & LAYOUT POSITIONS --- */
    function buildUIContainer() {
        const sidebar = $('#custom-integrations-sidebar');
        if (sidebar.length) { sidebar.find('*').off(); sidebar.remove(); }

        const wrapper = $('#custom-integrations-wrapper');
        if (wrapper.length) { wrapper.find('*').off(); wrapper.remove(); }

        const collapseText = userSettings.collapsed ? '\u25BC' : '\u25B2';
        const contentDisplay = userSettings.collapsed ? 'display: none;' : '';

        const gameBody = document.querySelector('#game-body');
        const leftSidebar = $("#interaction-sidebar .sticky-sidebar");
        const fuseSlot = document.querySelector('div[data-fuse="incontent_1_game"]') ||
            document.querySelector('.min-fuse-height') ||
            document.querySelector("#game-body > div:nth-child(2) > div.row.d-none.d-sm-flex.mt-3") ||
            document.querySelector('#game-body div.row.d-none.d-sm-flex.mt-3');

        if (userSettings.layoutMode === 'floating') {
            // Target: Explicit Floating Corner Dock
            const wrapperHtml = `
                <div id="custom-integrations-wrapper" style="width: 300px; position: fixed; bottom: 20px; right: 20px; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.5);">
                    <div id="ci-main-box" class="ci-stats-box" style="display:none; position: relative;">
                        <button id="ci-settings-toggle" title="Integration Settings">\u2699\uFE0F</button>
                        <button id="ci-collapse-toggle" title="Collapse/Expand Widget">${collapseText}</button>
                        <div id="ci-content-area" style="display: flex; flex-direction: column; gap: var(--ci-widget-gap); width: 100%; max-height: calc(100vh - 80px); overflow-y: auto; padding-right: 4px; ${contentDisplay}"></div>
                    </div>
                </div>
            `;
            $('body').append(wrapperHtml);
        } else if (userSettings.layoutMode === 'middle' && (fuseSlot || gameBody)) {
            // Target 3: Middle content area (replace empty ad slot directly)
            const wrapperHtml = `
                <div class="row mt-3 mb-3">
                    <div class="col-12">
                        <div id="custom-integrations-wrapper" class="ci-horizontal-layout" style="width: 100%;">
                            <div id="ci-main-box" class="ci-stats-box" style="display:none; position: relative; width: 100%;">
                                <button id="ci-settings-toggle" title="Integration Settings">\u2699\uFE0F</button>
                                <button id="ci-collapse-toggle" title="Collapse/Expand Widget">${collapseText}</button>
                                <div id="ci-content-area" style="display: flex; flex-direction: column; gap: var(--ci-widget-gap); width: 100%; ${contentDisplay}"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            if (fuseSlot) {
                const targetRow = fuseSlot.closest('.row.d-none.d-sm-flex') || fuseSlot;
                targetRow.outerHTML = wrapperHtml;
            } else {
                gameBody.insertAdjacentHTML('beforeend', wrapperHtml);
            }
        } else if (userSettings.layoutMode === 'right' && gameBody) {
            // Target 1: Far-right column
            const wrapperHtml = `
                <div id="custom-integrations-sidebar">
                    <div id="custom-integrations-wrapper" style="width: 100%;">
                        <div id="ci-main-box" class="ci-stats-box" style="display:none; position: relative;">
                            <button id="ci-settings-toggle" title="Integration Settings">\u2699\uFE0F</button>
                            <button id="ci-collapse-toggle" title="Collapse/Expand Widget">${collapseText}</button>
                            <div id="ci-content-area" style="display: flex; flex-direction: column; gap: var(--ci-widget-gap); width: 100%; ${contentDisplay}"></div>
                        </div>
                    </div>
                </div>
            `;
            gameBody.insertAdjacentHTML('beforeend', wrapperHtml);
        } else if (leftSidebar.length) {
            // Target 2: Fallback to left sidebar
            const wrapperHtml = `
                <div id="custom-integrations-wrapper" class="col-12 mt-2" style="width: 100%;">
                    <div id="ci-main-box" class="ci-stats-box" style="display:none; position: relative;">
                        <button id="ci-settings-toggle" title="Integration Settings">\u2699\uFE0F</button>
                        <button id="ci-collapse-toggle" title="Collapse/Expand Widget">${collapseText}</button>
                        <div id="ci-content-area" style="display: flex; flex-direction: column; gap: var(--ci-widget-gap); width: 100%; ${contentDisplay}"></div>
                    </div>
                </div>
            `;
            leftSidebar.append(wrapperHtml);
        } else {
            // Emergency fallback floating dock
            const wrapperHtml = `
                <div id="custom-integrations-wrapper" style="width: 300px; position: fixed; bottom: 20px; right: 20px; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.5);">
                    <div id="ci-main-box" class="ci-stats-box" style="display:none; position: relative;">
                        <button id="ci-settings-toggle" title="Integration Settings">\u2699\uFE0F</button>
                        <button id="ci-collapse-toggle" title="Collapse/Expand Widget">${collapseText}</button>
                        <div id="ci-content-area" style="display: flex; flex-direction: column; gap: var(--ci-widget-gap); width: 100%; max-height: calc(100vh - 80px); overflow-y: auto; padding-right: 4px; ${contentDisplay}"></div>
                    </div>
                </div>
            `;
            $('body').append(wrapperHtml);
        }

        // Bind settings panel trigger (Lazy load)
        $('#ci-settings-toggle').on('click', () => {
            ensureSettingsPanel();
            $('#ci-settings-panel').slideToggle('fast');
        });

        // Bind collapse toggle
        $('#ci-collapse-toggle').on('click', () => {
            userSettings.collapsed = !userSettings.collapsed;
            GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
            if (userSettings.collapsed) {
                $('#ci-content-area').slideUp('fast');
                $('#ci-collapse-toggle').text('\u25BC');
            } else {
                $('#ci-content-area').slideDown('fast');
                $('#ci-collapse-toggle').text('\u25B2');
            }
        });
    }

    /* --- [SEC-05] SETTINGS PANEL UI, TABS & EVENT HANDLERS --- */
    function ensureSettingsPanel() {
        if ($('#ci-settings-panel').length) {
            $('#set-layout-mode').val(userSettings.layoutMode);
            return;
        }

        const widgetLabels = {};
        Object.keys(SCRAPER_REGISTRY).forEach(id => widgetLabels[id] = SCRAPER_REGISTRY[id].name);
        let settingsListHtml = '';

        userSettings.order.forEach(id => {
            settingsListHtml += `
                <li class="ci-setting-item" data-id="${id}">
                    <div class="ci-setting-left">
                        <label class="ci-toggle-switch">
                            <input type="checkbox" id="set-${id}" ${userSettings[id] ? 'checked' : ''}>
                            <span class="ci-toggle-slider"></span>
                        </label>
                        <span class="ci-setting-label-text">${widgetLabels[id]}</span>
                    </div>
                    <div class="ci-setting-controls">
                        <button class="ci-reorder-btn ci-move-up" title="Move Up">\u25B2</button>
                        <button class="ci-reorder-btn ci-move-down" title="Move Down">\u25BC</button>
                    </div>
                </li>
            `;
        });


        const svgInfoIcon = `<svg style="vertical-align: middle; position: relative; top: -1px; color: #7e8a97;" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;

        function rLabel(title, desc) {
            if (userSettings.classicTooltips) {
                return `<span>${title}</span><span class="ci-setting-subtext" style="font-size: 10px; color: #7e8a97; display: block; margin-top: 2px;">${desc}</span>`;
            } else {
                return `<span style="display: inline; line-height: 1.4;">${title} <span class="ci-tooltip" data-title="${desc}" style="display: inline-block; vertical-align: baseline; margin-left: 2px;">${svgInfoIcon}</span></span>`;
            }
        }

        let quickSearchLinksHtml = '';
        (userSettings.customLinks || []).forEach((link, idx) => {
            quickSearchLinksHtml += `
                <div class="ci-link-manager-row">
                    <div class="ci-link-manager-header" title="Click to Edit">
                        <div class="ci-link-header-title"><strong>${link.name}</strong></div>
                        <div class="ci-link-controls">
                            <button class="ci-btn-move" data-dir="up">▲</button>
                            <button class="ci-btn-move" data-dir="down">▼</button>
                            <button class="ci-btn-delete-link">✖</button>
                        </div>
                    </div>
                    <div class="ci-link-edit-panel" style="display: none; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; margin-top: 4px;">
                        <div class="ci-input-group">
                            <label>Name</label>
                            <input type="text" class="ci-link-name" value="${link.name}">
                        </div>
                        <div class="ci-input-group" style="margin-top: 8px;">
                            <label>URL Template</label>
                            <input type="text" class="ci-link-url" value="${link.url}">
                        </div>
                        <div class="ci-input-group" style="margin-top: 8px;">
                            <label>Icon URL (Optional - Overrides Default)</label>
                            <input type="text" class="ci-link-icon" value="${link.icon || ''}" placeholder="https://...">
                        </div>
                    </div>
                </div>
            `;
        });

        const settingsPanelHtml = `
            <div id="ci-settings-panel">
                <div class="ci-settings-header">
                    <div class="ci-settings-header-title">⚙️ Integration Settings</div>
                </div>

                <div class="ci-tabs-nav">
                    <button class="ci-tab-btn active" data-tab="services">Services</button>
                    <button class="ci-tab-btn" data-tab="display">Display</button>
                    <button class="ci-tab-btn" data-tab="visual">Visual</button>
                    <button class="ci-tab-btn" data-tab="apikeys">API Keys</button>
                    <button class="ci-tab-btn" data-tab="quicksearch">Quick Search</button>
                </div>

                <!-- Tab 1: Services -->
                <div id="ci-tab-services" class="ci-tab-content active">
                    <div class="ci-bulk-actions">
                        <button id="ci-enable-all" class="ci-bulk-btn">Enable All</button>
                        <button id="ci-disable-all" class="ci-bulk-btn">Disable All</button>
                    </div>
                    <ul id="ci-sort-list" style="padding:0; margin:0; list-style:none;">
                        ${settingsListHtml}
                    </ul>
                </div>

                <!-- Tab 2: Display -->
                <div id="ci-tab-display" class="ci-tab-content">
                    <div style="display: flex; flex-direction: column; gap: 4px;">
                        
                        <!-- General Display -->
                        <div class="ci-settings-title" style="margin-top: 0; margin-bottom: 6px;">General Settings</div>
                        
                        <div class="ci-setting-row" style="flex-direction: column; align-items: flex-start; gap: 6px; margin-bottom: 8px;">
                            <div class="ci-setting-label-text">
                                ${rLabel("Widget Placement Layout", "Choose where to place the integrations panel")}
                            </div>
                            <select id="set-layout-mode" style="background: #2b303d; border: 1px solid rgba(59, 65, 78, 0.8); border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 11.5px; width: 100%; box-sizing: border-box; outline: none; cursor: pointer;">
                                <option value="right" ${userSettings.layoutMode === 'right' ? 'selected' : ''}>3rd Column (Right Side)</option>
                                <option value="left" ${userSettings.layoutMode === 'left' ? 'selected' : ''}>Under Game Cover (Left Side)</option>
                                <option value="middle" ${userSettings.layoutMode === 'middle' ? 'selected' : ''}>Under Game Stats (Middle Area)</option>
                                <option value="floating" ${userSettings.layoutMode === 'floating' ? 'selected' : ''}>Floating Corner Dock (Backup)</option>
                            </select>
                        </div>
                        <div class="ci-setting-row">
                            <div class="ci-setting-label-text">${rLabel("Show Service Logos", "Display icons next to service names")}</div>
                            <label class="ci-toggle-switch"><input type="checkbox" id="set-show-logos" ${userSettings.showLogos ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                        </div>
                        <div class="ci-setting-row">
                            <div class="ci-setting-label-text">${rLabel("Show Service Titles", "Display text names of services")}</div>
                            <label class="ci-toggle-switch"><input type="checkbox" id="set-show-titles" ${userSettings.showTitles ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                        </div>
                        <div class="ci-setting-row">
                            <div class="ci-setting-label-text">${rLabel("Auto-Hide Unavailable Widgets", "Automatically hide widgets with no data")}</div>
                            <label class="ci-toggle-switch"><input type="checkbox" id="set-auto-hide-unavailable" ${userSettings.autoHideUnavailable ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                        </div>
                        <div class="ci-setting-row">
                            <div class="ci-setting-label-text">${rLabel("Colorize Scores & Reviews", "Apply color highlights to score ratings")}</div>
                            <label class="ci-toggle-switch"><input type="checkbox" id="set-colorize-scores" ${userSettings.colorizeScores ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                        </div>
                        
                        <!-- Classic Setting Descriptions toggle -->
                        <div class="ci-setting-row">
                            <div class="ci-setting-label-text">${rLabel("Classic Setting Descriptions", "Show descriptions as text below titles instead of hover icons")}</div>
                            <label class="ci-toggle-switch"><input type="checkbox" id="set-classic-tooltips" ${userSettings.classicTooltips ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                        </div>

                        <div class="ci-setting-row">
                            <div class="ci-setting-label-text">${rLabel("Enable Debug Mode", "Print detailed logs to browser console")}</div>
                            <label class="ci-toggle-switch"><input type="checkbox" id="set-debug" ${userSettings.debug ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                        </div>

                        <!-- Steam Accordion -->
                        <div class="ci-collapsible">
                            <div class="ci-collapsible-title">Steam</div>
                            <div class="ci-collapsible-icon">▶</div>
                        </div>
                        <div class="ci-collapsible-content">
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Steam Price & Sales Badge", "Show current price and sale percentage")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-price" ${userSettings.steamPrice ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Steam 'Recent / All' Labels", "Prefix Steam review metrics explicitly")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-labels" ${userSettings.steamLabels ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Abbreviate Review Counts", "Format large numbers (e.g. 48k reviews)")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-kformat" ${userSettings.steamKFormat ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Top 6 User-Defined Tags", "Show popular tags with emoji icons")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-tags" ${userSettings.steamTags ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Controller Support Badge", "Indicate controller compatibility")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-controller" ${userSettings.steamController ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Early Access Badge", "Indicate if game is in early access")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-early-access" ${userSettings.steamEarlyAccess ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Fuzzy Title Search Fallback", "Search title if exact Steam ID fails")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-fuzzy" ${userSettings.steamFuzzy ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Verify & Show Scraped Titles", "Show verified title underneath widget")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-steam-title" ${userSettings.steamTitle ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Show Similar Games", "Display Steam similar games recommendations")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-show-similar-games" ${userSettings.showSimilarGames ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row" style="flex-direction: column; align-items: flex-start; gap: 6px;">
                                <div class="ci-setting-label-text">
                                    ${rLabel("Steam Regional Country Code", "Force pricing currency (e.g. US, TR, EG, CA). Blank for auto.")}
                                </div>
                                <input type="text" id="set-steam-country" value="${userSettings.steamCountry || ''}" placeholder="Auto (Geo-IP)" style="background: #2b303d; border: 1px solid rgba(59, 65, 78, 0.8); border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 11.5px; width: 100%; box-sizing: border-box; outline: none;">
                            </div>
                        </div>

                        <!-- IGDB Accordion -->
                        <div class="ci-collapsible">
                            <div class="ci-collapsible-title">IGDB</div>
                            <div class="ci-collapsible-icon">▶</div>
                        </div>
                        <div class="ci-collapsible-content">
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Show IGDB Themes", "Display game themes (e.g. Action, Stealth)")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-igdb-themes" ${userSettings.igdbThemes ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Show IGDB Player Perspectives", "Display view modes (e.g. Third person, Side view)")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-igdb-perspectives" ${userSettings.igdbPerspectives ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Show IGDB Release Age Tag", "Display release date & age (e.g. 14 years ago)")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-igdb-release-age" ${userSettings.igdbReleaseAge ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Show Watch Trailer", "Show a button to watch the IGDB provided YouTube trailer.")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-igdb-trailers" ${userSettings.igdbTrailers ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row" style="flex-direction: column; align-items: flex-start; gap: 6px;">
                                <div class="ci-setting-label-text">${rLabel("Trailer Mode", "Choose how trailers open.")}</div>
                                <select id="set-igdb-trailer-mode" style="background: #2b303d; border: 1px solid rgba(59, 65, 78, 0.8); border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 11.5px; width: 100%; box-sizing: border-box; outline: none; cursor: pointer;">
                                    <option value="overlay" ${userSettings.igdbTrailerMode === 'overlay' ? 'selected' : ''}>Overlay (Floating Video Player)</option>
                                    <option value="newtab" ${userSettings.igdbTrailerMode === 'newtab' ? 'selected' : ''}>New Tab (Native Fullscreen)</option>
                                </select>
                            </div>
                        </div>

                        <!-- Global Consensus Accordion -->
                        <div class="ci-collapsible">
                            <div class="ci-collapsible-title">Global Consensus</div>
                            <div class="ci-collapsible-icon">▶</div>
                        </div>
                        <div class="ci-collapsible-content">
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Show Consensus Total Reviews", "Display combined review count next to Global Consensus score")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-consensus-total-count" ${userSettings.consensusTotalCount ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                        </div>

                        <!-- HLTB Accordion -->
                        <div class="ci-collapsible">
                            <div class="ci-collapsible-title">HLTB</div>
                            <div class="ci-collapsible-icon">▶</div>
                        </div>
                        <div class="ci-collapsible-content">
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("HLTB 'Completionist' Time", "Include 100% completion estimates")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-hltb-complete" ${userSettings.hltbComplete ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                        </div>

                        <!-- GameStatus Accordion -->
                        <div class="ci-collapsible">
                            <div class="ci-collapsible-title">GameStatus</div>
                            <div class="ci-collapsible-icon">▶</div>
                        </div>
                        <div class="ci-collapsible-content">
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Crack Status", "Show crack release status and timeline")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-gs-crack-status" ${userSettings.gsCrackStatus ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("DRM/Protection", "Show protections like Denuvo, Steam, etc.")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-gs-drm" ${userSettings.gsDRM ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Bypass/Hacked Groups", "Show groups that cracked or bypassed the game")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-gs-groups" ${userSettings.gsGroups ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("AAA Badge", "Show the AAA badge if applicable")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-gs-aaa" ${userSettings.gsAAA ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                        </div>
                        <!-- Google Play Accordion -->
                        <div class="ci-collapsible">
                            <div class="ci-collapsible-title">Google Play</div>
                            <div class="ci-collapsible-icon">▶</div>
                        </div>
                        <div class="ci-collapsible-content">
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Abbreviate Play Store Downloads", "Format numbers (e.g. 50M+ vs 50,000,000+)")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-googleplay-kformat" ${userSettings.googleplayKFormat ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Force US Region (USD)", "Grab data and pricing from the US Play Store")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-googleplay-forceus" ${userSettings.googleplayForceUS ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                        </div>
                    </div>

                    <div class="ci-collapsible">
                        <div class="ci-collapsible-title">Xbox</div>
                        <div class="ci-collapsible-icon">▶</div>
                    </div>
                    <div class="ci-collapsible-content">
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Xbox Reviews", "Show Microsoft Store review counts")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-xbox-reviews" ${userSettings.xboxReviews ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Game Pass Availability", "Show if the game is on Game Pass")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-xbox-game-pass" ${userSettings.xboxGamePass ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Play Anywhere", "Show Xbox Play Anywhere support")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-xbox-play-anywhere" ${userSettings.xboxPlayAnywhere ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Series X|S Optimized", "Show if optimized for new consoles")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-xbox-optimized" ${userSettings.xboxOptimized ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>

                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Live Pricing", "Show MSRP and sales")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-xbox-pricing" ${userSettings.xboxPricing ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                            <div class="ci-setting-row">
                                <div class="ci-setting-label-text">${rLabel("Cloud Gaming", "Show xCloud availability")}</div>
                                <label class="ci-toggle-switch"><input type="checkbox" id="set-xbox-cloud" ${userSettings.xboxCloud ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                            </div>
                        </div>
                </div>

                <!-- Tab 3: Visual & Layout -->
                <div id="ci-tab-visual" class="ci-tab-content">
                    <div style="display: flex; flex-direction: column; gap: 8px; padding: 2px 0;">
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px;">
                                <span>Base Font Size</span>
                                <span id="val-font-size" style="font-weight: bold; color: #badefc;">${userSettings.fontSize}px</span>
                            </div>
                            <input type="range" id="set-font-size" min="10" max="18" step="0.5" value="${userSettings.fontSize}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>

                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px;">
                                <span>Box Vertical Padding</span>
                                <span id="val-row-padding-y" style="font-weight: bold; color: #badefc;">${userSettings.rowPaddingY}px</span>
                            </div>
                            <input type="range" id="set-row-padding-y" min="2" max="18" step="1" value="${userSettings.rowPaddingY}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>

                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px;">
                                <span>Box Horizontal Padding</span>
                                <span id="val-row-padding-x" style="font-weight: bold; color: #badefc;">${userSettings.rowPaddingX}px</span>
                            </div>
                            <input type="range" id="set-row-padding-x" min="4" max="24" step="1" value="${userSettings.rowPaddingX}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>

                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px;">
                                <span>Gap Between Boxes</span>
                                <span id="val-widget-gap" style="font-weight: bold; color: #badefc;">${userSettings.widgetGap}px</span>
                            </div>
                            <input type="range" id="set-widget-gap" min="0" max="16" step="1" value="${userSettings.widgetGap}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>

                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px;">
                                <span>Steam Section Gap</span>
                                <span id="val-steam-section-gap" style="font-weight: bold; color: #badefc;">${userSettings.steamSectionGap}px</span>
                            </div>
                            <input type="range" id="set-steam-section-gap" min="0" max="12" step="1" value="${userSettings.steamSectionGap}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>
                    </div>
                </div>
                
                <!-- Tab 4: API Keys -->
                <div id="ci-tab-apikeys" class="ci-tab-content">
                    <div style="margin-top: 4px; padding-top: 4px;">
                        <div class="ci-settings-title" style="margin-bottom: 6px; font-size: 11px; font-weight: bold; text-transform: uppercase; color: #badefc; letter-spacing: 0.5px;">IGDB API Credentials</div>
                        <div style="display: flex; flex-direction: column; gap: 6px;">
                            <div style="display: flex; flex-direction: column; gap: 2px;">
                                <span>Client ID</span>
                                <input type="text" id="set-igdb-client-id" value="${userSettings.igdbClientId || ''}" placeholder="Enter Client ID" style="background: #2b303d; border: 1px solid rgba(59, 65, 78, 0.8); border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 11.5px; width: 100%; box-sizing: border-box; outline: none;">
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 2px;">
                                <span>Client Secret</span>
                                <input type="password" id="set-igdb-client-secret" value="${userSettings.igdbClientSecret || ''}" placeholder="Enter Client Secret" style="background: #2b303d; border: 1px solid rgba(59, 65, 78, 0.8); border-radius: 6px; color: #fff; padding: 5px 8px; font-size: 11.5px; width: 100%; box-sizing: border-box; outline: none;">
                            </div>
                        </div>
                    </div>
                    <div style="margin-top: 12px; border-top: 1px solid rgba(59, 65, 78, 0.4); padding-top: 10px;">
                    </div>
                </div>

                <!-- Tab 5: Quick Search -->
                <div id="ci-tab-quicksearch" class="ci-tab-content">
                    <p style="font-size: 11px; color: #9ca3af; margin-top: 4px; margin-bottom: 12px; line-height: 1.4;">
                        Add custom website searches. Use <strong>WORD</strong> in the URL where the game title should go.<br>
                        <i style="color:#6b7280;">Icons are automatically loaded from the website domain unless you provide a custom Icon URL.</i>
                    </p>
                    <div class="ci-setting-row">
                        <div class="ci-setting-label-text">Show Chip Icons</div>
                        <label class="ci-toggle-switch"><input type="checkbox" id="set-quicksearch-icons" ${userSettings.quicksearchIcons ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                    </div>
                    <div class="ci-setting-row" style="margin-bottom: 8px;">
                        <div class="ci-setting-label-text">Show Chip Titles</div>
                        <label class="ci-toggle-switch"><input type="checkbox" id="set-quicksearch-labels" ${userSettings.quicksearchLabels ? 'checked' : ''}><span class="ci-toggle-slider"></span></label>
                    </div>

                    <!-- Advanced Styling Accordion -->
                    <div class="ci-collapsible" style="margin-bottom: 12px;">
                        <div class="ci-collapsible-title">Advanced Styling</div>
                        <div class="ci-collapsible-icon">▶</div>
                    </div>
                    <div class="ci-collapsible-content">
                        <div class="ci-setting-row" style="flex-direction: column; align-items: flex-start; gap: 6px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px; width: 100%;">
                                <span>Icon Size</span>
                                <span id="val-qs-icon-size" style="font-weight: bold; color: #badefc;">${userSettings.quicksearchIconSize}px</span>
                            </div>
                            <input type="range" id="set-qs-icon-size" min="8" max="24" step="1" value="${userSettings.quicksearchIconSize}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>
                        <div class="ci-setting-row" style="flex-direction: column; align-items: flex-start; gap: 6px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px; width: 100%;">
                                <span>Vertical Padding</span>
                                <span id="val-qs-padding-y" style="font-weight: bold; color: #badefc;">${userSettings.quicksearchPaddingY}px</span>
                            </div>
                            <input type="range" id="set-qs-padding-y" min="0" max="16" step="1" value="${userSettings.quicksearchPaddingY}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>
                        <div class="ci-setting-row" style="flex-direction: column; align-items: flex-start; gap: 6px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px; width: 100%;">
                                <span>Horizontal Padding</span>
                                <span id="val-qs-padding-x" style="font-weight: bold; color: #badefc;">${userSettings.quicksearchPaddingX}px</span>
                            </div>
                            <input type="range" id="set-qs-padding-x" min="0" max="24" step="1" value="${userSettings.quicksearchPaddingX}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>
                        <div class="ci-setting-row" style="flex-direction: column; align-items: flex-start; gap: 6px; margin-bottom: 4px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: #cdd6df; margin-bottom: 3px; width: 100%;">
                                <span>Border Radius</span>
                                <span id="val-qs-radius" style="font-weight: bold; color: #badefc;">${userSettings.quicksearchRadius}px</span>
                            </div>
                            <input type="range" id="set-qs-radius" min="0" max="24" step="1" value="${userSettings.quicksearchRadius}" style="accent-color: #287FC2; cursor: pointer; width: 100%; margin: 0;">
                        </div>
                    </div>

                    <div id="ci-quicksearch-links-container">
                        ${quickSearchLinksHtml}
                    </div>
                    <button id="ci-btn-add-quick-link" class="ci-btn-add-link">+ Add New Link</button>
                </div>

                <button id="ci-settings-save" class="ci-settings-save-btn" style="margin-bottom: 6px; background: #27ae60;">Save & Apply Settings</button>
                <button id="ci-settings-reset" class="ci-settings-save-btn" style="background: #4b5563; margin-top: 0;">Reset to Defaults</button>
                <div style="display: flex; gap: 6px; margin-top: 6px;">
                    <button id="ci-settings-export" class="ci-settings-save-btn" style="margin-top: 0;">Export Settings</button>
                    <button id="ci-settings-import" class="ci-settings-save-btn" style="margin-top: 0; background: #8e44ad;">Import Settings</button>
                </div>
            </div>
        `;

        $('#custom-integrations-wrapper').prepend(settingsPanelHtml);

        // Tab Navigation Handlers
        $('#ci-settings-panel').on('click', '.ci-tab-btn', function () {
            const tabId = $(this).data('tab');
            $('#ci-settings-panel .ci-tab-btn').removeClass('active');
            $(this).addClass('active');
            $('#ci-settings-panel .ci-tab-content').removeClass('active').hide();
            $('#ci-tab-' + tabId).addClass('active').show();
        });

        // Accordion Handlers
        $('#ci-settings-panel').on('click', '.ci-collapsible', function () {
            $(this).toggleClass('active');
            const content = $(this).next('.ci-collapsible-content');
            content.slideToggle(200);
            const icon = $(this).find('.ci-collapsible-icon');
            if ($(this).hasClass('active')) {
                icon.text('▼');
                icon.css('transform', 'rotate(0deg)');
            } else {
                icon.text('▶');
                icon.css('transform', 'rotate(0deg)');
            }
        });

        // Quick Search Handlers
        $('#ci-settings-panel').on('click', '.ci-btn-delete-link', function () {
            if (confirm("Are you sure you want to delete this link?")) {
                $(this).closest('.ci-link-manager-row').remove();
            }
        });

        $('#ci-btn-add-quick-link').on('click', function () {
            const newRowHtml = `
                <div class="ci-link-manager-row">
                    <div class="ci-link-manager-header" title="Click to Edit">
                        <div class="ci-link-header-title"><strong>New Link</strong></div>
                        <div class="ci-link-controls">
                            <button class="ci-btn-move" data-dir="up">▲</button>
                            <button class="ci-btn-move" data-dir="down">▼</button>
                            <button class="ci-btn-delete-link">✖</button>
                        </div>
                    </div>
                    <div class="ci-link-edit-panel" style="display: block; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 10px; margin-top: 4px;">
                        <div class="ci-input-group">
                            <label>Name</label>
                            <input type="text" class="ci-link-name" value="New Link">
                        </div>
                        <div class="ci-input-group" style="margin-top: 8px;">
                            <label>URL Template</label>
                            <input type="text" class="ci-link-url" value="https://example.com/search?q=WORD">
                        </div>
                        <div class="ci-input-group" style="margin-top: 8px;">
                            <label>Icon URL (Optional - Overrides Default)</label>
                            <input type="text" class="ci-link-icon" value="" placeholder="https://...">
                        </div>
                    </div>
                </div>
            `;
            $('#ci-quicksearch-links-container').append(newRowHtml);
        });

        $('#ci-quicksearch-links-container').on('click', '.ci-link-manager-header', function (e) {
            if ($(e.target).closest('button').length) return;
            $(this).siblings('.ci-link-edit-panel').slideToggle(200);
        });

        $('#ci-quicksearch-links-container').on('input', '.ci-link-name', function () {
            const val = $(this).val().trim() || 'Unnamed Link';
            $(this).closest('.ci-link-manager-row').find('.ci-link-header-title strong').text(val);
        });

        $('#ci-quicksearch-links-container').on('click', '.ci-btn-move', function (e) {
            e.preventDefault();
            const row = $(this).closest('.ci-link-manager-row');
            const dir = $(this).data('dir');
            if (dir === 'up' && row.prev('.ci-link-manager-row').length) {
                row.insertBefore(row.prev('.ci-link-manager-row'));
            } else if (dir === 'down' && row.next('.ci-link-manager-row').length) {
                row.insertAfter(row.next('.ci-link-manager-row'));
            }
        });

        // Bulk Actions
        $('#ci-enable-all').on('click', function (e) {
            e.preventDefault();
            $('#ci-sort-list input[type="checkbox"]').prop('checked', true);
        });
        $('#ci-disable-all').on('click', function (e) {
            e.preventDefault();
            $('#ci-sort-list input[type="checkbox"]').prop('checked', false);
        });

        // Slider value live trackers
        $('#set-font-size').on('input', function () { $('#val-font-size').text($(this).val() + 'px'); });
        $('#set-row-padding-y').on('input', function () { $('#val-row-padding-y').text($(this).val() + 'px'); });
        $('#set-row-padding-x').on('input', function () { $('#val-row-padding-x').text($(this).val() + 'px'); });
        $('#set-widget-gap').on('input', function () { $('#val-widget-gap').text($(this).val() + 'px'); });
        $('#set-steam-section-gap').on('input', function () { $('#val-steam-section-gap').text($(this).val() + 'px'); });
        $('#set-qs-icon-size').on('input', function () { $('#val-qs-icon-size').text($(this).val() + 'px'); });
        $('#set-qs-padding-y').on('input', function () { $('#val-qs-padding-y').text($(this).val() + 'px'); });
        $('#set-qs-padding-x').on('input', function () { $('#val-qs-padding-x').text($(this).val() + 'px'); });
        $('#set-qs-radius').on('input', function () { $('#val-qs-radius').text($(this).val() + 'px'); });

        $('#custom-integrations-wrapper').on('click', '.ci-move-up', function (e) {
            e.preventDefault(); const li = $(this).closest('li'); li.prev().before(li);
        });
        $('#custom-integrations-wrapper').on('click', '.ci-move-down', function (e) {
            e.preventDefault(); const li = $(this).closest('li'); li.next().after(li);
        });

        $('#ci-settings-save').on('click', () => {
            let newOrder = [];
            $('#ci-sort-list .ci-setting-item').each(function () { newOrder.push($(this).data('id')); });

            let newCustomLinks = [];
            $('#ci-quicksearch-links-container .ci-link-manager-row').each(function () {
                const name = $(this).find('.ci-link-name').val().trim();
                const url = $(this).find('.ci-link-url').val().trim();
                const icon = $(this).find('.ci-link-icon').val().trim();
                if (name && url) {
                    newCustomLinks.push({ name, url, icon });
                }
            });

            userSettings = {
                gamestatus: $('#set-gamestatus').is(':checked'),
                gsCrackStatus: $('#set-gs-crack-status').is(':checked'),
                gsDRM: $('#set-gs-drm').is(':checked'),
                gsGroups: $('#set-gs-groups').is(':checked'),
                gsAAA: $('#set-gs-aaa').is(':checked'),
                igdb: $('#set-igdb').is(':checked'),
                igdbClientId: $('#set-igdb-client-id').val().trim(),
                igdbClientSecret: $('#set-igdb-client-secret').val().trim(),
                igdbThemes: $('#set-igdb-themes').is(':checked'),
                igdbPerspectives: $('#set-igdb-perspectives').is(':checked'),
                igdbReleaseAge: $('#set-igdb-release-age').is(':checked'),
                igdbTrailers: $('#set-igdb-trailers').is(':checked'),
                igdbTrailerMode: $('#set-igdb-trailer-mode').val(),
                hltb: $('#set-hltb').is(':checked'),
                oc: $('#set-oc').is(':checked'),
                mc: $('#set-mc').is(':checked'),
                steam: $('#set-steam').is(':checked'),
                steamdb: $('#set-steamdb').is(':checked'),
                protondb: $('#set-protondb').is(':checked'),
                xbox: $('#set-xbox').is(':checked'),
                xboxReviews: $('#set-xbox-reviews').is(':checked'),
                xboxGamePass: $('#set-xbox-game-pass').is(':checked'),
                xboxPlayAnywhere: $('#set-xbox-play-anywhere').is(':checked'),
                xboxOptimized: $('#set-xbox-optimized').is(':checked'),
                xboxPricing: $('#set-xbox-pricing').is(':checked'),
                xboxCloud: $('#set-xbox-cloud').is(':checked'),
                googleplay: $('#set-googleplay').is(':checked'),
                appstore: $('#set-appstore').is(':checked'),
                consensus: $('#set-consensus').is(':checked'),
                consensusTotalCount: $('#set-consensus-total-count').is(':checked'),
                showLogos: $('#set-show-logos').is(':checked'),
                showTitles: $('#set-show-titles').is(':checked'),
                colorizeScores: $('#set-colorize-scores').is(':checked'),
                hltbComplete: $('#set-hltb-complete').is(':checked'),
                steamLabels: $('#set-steam-labels').is(':checked'),
                steamFuzzy: $('#set-steam-fuzzy').is(':checked'),
                steamKFormat: $('#set-steam-kformat').is(':checked'),
                googleplayKFormat: $('#set-googleplay-kformat').is(':checked'),
                googleplayForceUS: $('#set-googleplay-forceus').is(':checked'),
                autoHideUnavailable: $('#set-auto-hide-unavailable').is(':checked'),
                steamPrice: $('#set-steam-price').is(':checked'),
                steamTags: $('#set-steam-tags').is(':checked'),
                steamController: $('#set-steam-controller').is(':checked'),
                steamEarlyAccess: $('#set-steam-early-access').is(':checked'),
                steamCountry: $('#set-steam-country').val().trim().toLowerCase(),
                steamTitle: $('#set-steam-title').is(':checked'),
                showSimilarGames: $('#set-show-similar-games').is(':checked'),
                debug: $('#set-debug').is(':checked'),
                fontSize: parseFloat($('#set-font-size').val()),
                rowPaddingY: parseInt($('#set-row-padding-y').val(), 10),
                rowPaddingX: parseInt($('#set-row-padding-x').val(), 10),
                widgetGap: parseInt($('#set-widget-gap').val(), 10),
                steamSectionGap: parseInt($('#set-steam-section-gap').val(), 10),
                collapsed: userSettings.collapsed,
                layoutMode: $('#set-layout-mode').val(),
                classicTooltips: $('#set-classic-tooltips').is(':checked'),
                quicksearch: $('#set-quicksearch').length ? $('#set-quicksearch').is(':checked') : userSettings.quicksearch,
                quicksearchIcons: $('#set-quicksearch-icons').length ? $('#set-quicksearch-icons').is(':checked') : userSettings.quicksearchIcons,
                quicksearchLabels: $('#set-quicksearch-labels').length ? $('#set-quicksearch-labels').is(':checked') : userSettings.quicksearchLabels,
                quicksearchIconSize: $('#set-qs-icon-size').length ? parseInt($('#set-qs-icon-size').val(), 10) : userSettings.quicksearchIconSize,
                quicksearchPaddingY: $('#set-qs-padding-y').length ? parseInt($('#set-qs-padding-y').val(), 10) : userSettings.quicksearchPaddingY,
                quicksearchPaddingX: $('#set-qs-padding-x').length ? parseInt($('#set-qs-padding-x').val(), 10) : userSettings.quicksearchPaddingX,
                quicksearchRadius: $('#set-qs-radius').length ? parseInt($('#set-qs-radius').val(), 10) : userSettings.quicksearchRadius,
                customLinks: newCustomLinks,
                order: newOrder
            };
            GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
            injectCSS();
            buildUIContainer();
            $('#ci-settings-panel').slideUp('fast');
            resetPageCache(pageCache.title);
            processGameData();
        });

        $('#ci-settings-reset').on('click', () => {
            userSettings = JSON.parse(JSON.stringify(defaultSettings));
            GM_setValue('bl_integration_settings', JSON.stringify(userSettings));
            injectCSS();
            buildUIContainer();
            ensureSettingsPanel();
            $('#ci-settings-panel').show();
            resetPageCache(pageCache.title);
            processGameData();
        });

        $('#ci-settings-export').on('click', () => {
            const jsonStr = JSON.stringify(userSettings, null, 2);
            navigator.clipboard.writeText(jsonStr).then(() => {
                const btn = $('#ci-settings-export');
                const oldText = btn.text();
                btn.text('Copied!');
                setTimeout(() => btn.text(oldText), 2000);
            }).catch(err => {
                alert('Failed to copy to clipboard. Ensure you have clipboard permissions.');
                Logger.warn('Settings', 'Export failed:', err);
            });
        });

        $('#ci-settings-import').on('click', () => {
            const input = prompt("Paste your exported JSON settings here:");
            if (!input) return;
            try {
                const parsed = JSON.parse(input);
                if (typeof parsed !== 'object' || parsed === null) throw new Error("Invalid object");

                // Merge with default settings to ensure missing keys are populated
                userSettings = Object.assign({}, defaultSettings, parsed);
                GM_setValue('bl_integration_settings', JSON.stringify(userSettings));

                // Rebuild UI
                injectCSS();
                buildUIContainer();
                ensureSettingsPanel();
                $('#ci-settings-panel').show();
                resetPageCache(pageCache.title);
                processGameData();

                alert('Settings successfully imported!');
            } catch (err) {
                alert('Invalid JSON! Failed to import settings.');
                Logger.warn('Settings', 'Import failed:', err);
            }
        });
    }


    /* --- [SEC-06] SKELETON LOADERS & HELPER UTILITIES --- */
    function renderSkeletons() {
        const box = $('#ci-main-box');
        const area = $('#ci-content-area');
        area.empty();

        if (!userSettings.hltb && !userSettings.mc && !userSettings.steam && !userSettings.igdb && !userSettings.oc && !userSettings.steamdb && !userSettings.protondb) {
            box.hide();
            return;
        } else {
            box.show();
        }

        userSettings.order.forEach(id => {
            if (userSettings[id]) {
                area.append(`
                    <div id="ci-widget-${id}" class="ci-stat-row ci-centered ci-skeleton-row">
                        <div class="ci-label-group">
                            <div class="ci-skeleton-icon"></div>
                            <div class="ci-skeleton-text"></div>
                        </div>
                        <div class="ci-skeleton-data"></div>
                    </div>
                `);
            }
        });
    }

    // --- Scraper Registry & Renderer ---

    const formatReviewCount = (countStr) => {
        if (!userSettings.steamKFormat || !countStr) return countStr;
        const count = parseInt(countStr.replace(/[^0-9]/g, ''), 10);
        if (isNaN(count)) return countStr;
        if (count >= 1000000) return (count / 1000000).toFixed(2) + ' M';
        if (count < 1000) return count.toString();
        return Math.round(count / 1000) + 'k';
    };

    function calculateSteamDBRating(positiveReviews, totalReviews) {
        if (totalReviews === 0) return 50.0;
        const rawScore = positiveReviews / totalReviews;
        const rating = rawScore - (rawScore - 0.5) * Math.pow(2, -Math.log10(totalReviews + 1));
        return Number((rating * 100).toFixed(2));
    }

    function getSteamDBEmoji(rating) {
        if (rating >= 95) return '🤩';
        if (rating >= 80) return '😍';
        if (rating >= 70) return '🙂';
        if (rating >= 40) return '😌';
        if (rating >= 20) return '😕';
        return '😡';
    }

    const getSteamColorClass = (ratingText) => {
        if (!userSettings.colorizeScores) return '';
        const txt = ratingText.toLowerCase();
        if (txt.includes('overwhelmingly positive') || txt.includes('very positive') || txt === 'positive') {
            return 'ci-color-green';
        }
        if (txt.includes('mostly positive')) {
            return 'ci-color-pale-green';
        }
        if (txt.includes('mixed')) {
            return 'ci-color-yellow';
        }
        if (txt.includes('mostly negative')) {
            return 'ci-color-orange';
        }
        if (txt.includes('negative') || txt.includes('very negative') || txt.includes('overwhelmingly negative')) {
            return 'ci-color-red';
        }
        return '';
    };

    const getMetacriticScoreClass = (scoreText) => {
        if (!userSettings.colorizeScores || !scoreText) return '';
        const match = scoreText.toString().match(/\d+/);
        if (!match) return '';
        const score = parseInt(match[0], 10);
        if (score >= 75) return 'ci-color-green';
        if (score >= 50) return 'ci-color-yellow';
        return 'ci-color-red';
    };

    const getMetacriticUserScoreClass = (scoreText) => {
        if (!userSettings.colorizeScores || !scoreText) return '';
        const match = scoreText.toString().match(/\d+(\.\d+)?/);
        if (!match) return '';
        const score = parseFloat(match[0]);
        if (score >= 7.5) return 'ci-color-green';
        if (score >= 5.0) return 'ci-color-yellow';
        return 'ci-color-red';
    };

    /* --- [SEC-07] INTEGRATION: HOWLONGTOBEAT (HLTB) --- */
    function renderHLTBHTML(data, originalTitle) {
        let hltbText = '<span class="ci-dim-text">Unavailable</span>';
        if (data && data !== 'error') {
            let outputParts = [];
            if (data.main !== '--') {
                outputParts.push(`<span class="ci-dim-text">Main:</span> <span class="ci-bold-text">${data.main}</span>`);
            }
            if (data.extra !== '--') {
                outputParts.push(`<span class="ci-dim-text">Extra:</span> <span class="ci-bold-text">${data.extra}</span>`);
            }
            if (userSettings.hltbComplete && data.complete !== '--') {
                outputParts.push(`<span class="ci-dim-text">100%:</span> <span class="ci-bold-text">${data.complete}</span>`);
            }

            if (outputParts.length === 0) {
                hltbText = '<span class="ci-dim-text">No time data</span>';
            } else {
                if (!userSettings.hltbComplete) {
                    hltbText = outputParts.join('<span class="ci-dim-text">, </span>');
                } else {
                    hltbText = outputParts.join('<br>');
                }
            }
        }

        const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" height="24" width="24"><g id="h-mobiledata-badge-fill"><path id="Union" fill="currentColor" d="M21 21H3V3h18zM7.74121 17.0762h2.59859v-4.1563h3.3282v4.1563h2.5918V6.92383H13.668V10.875h-3.3282V6.92383H7.74121z" stroke-width="1"></path></g></svg>
            </span>` : '';

        let titleHtml = '';
        if (userSettings.steamTitle && data && data !== 'error' && data.name) {
            titleHtml = `<div class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 2px); margin-top: 4px; font-style: italic;">"${data.name}"</div>`;
        }

        let fallbackWarning = '';
        if (pageCache.hltbFallback) {
            fallbackWarning = ` <span class="ci-tooltip-container" style="color: #ffcc00; cursor: help; font-size: 13px;" title="Fuzzy title match. Verify exact game.">⚠️</span>`;
        }

        return `
            <a id="ci-widget-hltb" class="ci-stat-row ci-centered" href="https://howlongtobeat.com/?q=${encodeURIComponent(originalTitle)}" target="_blank">
                <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'HLTB' : ''}${fallbackWarning}</div>
                <div class="ci-stat-value">
                    ${hltbText}
                    ${titleHtml}
                </div>
            </a>`;
    }


    /* --- [SEC-08] INTEGRATION: OPENCRITIC (OC) --- */

    async function smartYieldSteamAppId(scraperName) {
        if (pageCache.steamAppId) {
            Logger.debug('Core', `[Smart Yield] ${scraperName} using instantly cached Steam AppID:`, pageCache.steamAppId);
            return pageCache.steamAppId;
        }

        if (userSettings.igdb && pageCache.igdbPromise) {
            Logger.debug('Core', `[Smart Yield] ${scraperName} taking the IGDB fast-lane...`);
            try { await pageCache.igdbPromise; } catch (e) { }
            if (pageCache.steamAppId) return pageCache.steamAppId;
        }

        if (pageCache.steamPromise) {
            Logger.debug('Core', `[Smart Yield] ${scraperName} safely yielding to Steam fallback engine...`);
            try { await pageCache.steamPromise; } catch (e) { }
            if (pageCache.steamAppId) return pageCache.steamAppId;
        }

        Logger.debug('Core', `[Smart Yield] ${scraperName} failed to recover Steam AppID from any source.`);
        return null;
    }

    async function fetchOpenCriticData(gameName) {
        if (!pageCache.ocPromise) {
            pageCache.ocPromise = _fetchOpenCriticData(gameName);
        }
        return pageCache.ocPromise;
    }

    function _fetchOpenCriticData(gameName) {
        return new Promise(async (resolve) => {
            if (pageCache.oc !== null) {
                resolve(pageCache.oc);
                return;
            }

            Logger.debug('Core', "Starting OpenCritic Hybrid resolution for:", gameName);

            // Helper: Title Verification Safeguard
            const verifyTitle = (expected, actual) => {
                if (!expected || !actual) return false;
                const clean = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
                const expClean = clean(expected);
                const actClean = clean(actual);
                if (expClean === actClean) return true;

                const expWords = expClean.split(/\s+/).filter(w => w.length > 1);
                const actWords = actClean.split(/\s+/).filter(w => w.length > 1);
                if (!expWords.length || !actWords.length) return false;

                const matched = expWords.filter(w => actWords.includes(w) || actWords.some(aw => aw.startsWith(w) || w.startsWith(aw)));
                const reverse = actWords.filter(w => expWords.includes(w) || expWords.some(ew => ew.startsWith(w) || w.startsWith(ew)));
                return (matched.length / expWords.length >= 0.75 && reverse.length / actWords.length >= 0.5);
            };

            // Helper: Fetch exact OpenCritic page by ID and extract score via JSON-LD
            const fetchOCPageById = (id, source) => {
                return new Promise((res) => {
                    GM_xmlhttpRequest({
                        method: "GET",
                        url: `https://opencritic.com/game/${id}/-`,
                        headers: { 'User-Agent': navigator.userAgent },
                        timeout: 15000,
                        onload: (response) => {
                            if (response.status !== 200) {
                                Logger.error('OpenCritic', `Failed to load page for ID ${id} (${response.status})`);
                                res(null); return;
                            }
                            try {
                                const html = response.responseText;
                                const doc = new DOMParser().parseFromString(html, 'text/html');
                                const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
                                let ocData = null;

                                ldScripts.forEach(script => {
                                    try {
                                        const json = JSON.parse(script.textContent);
                                        if (json["@type"] === "VideoGame") {
                                            let score = 'TBD';
                                            if (json.aggregateRating && json.aggregateRating.ratingValue) {
                                                score = json.aggregateRating.ratingValue;
                                            }
                                            const name = json.name;

                                            // Safely extract percent recommended from HTML
                                            let percentRec = 'TBD';
                                            const recMatch = html.match(/>(\d+)%<[^>]*>Critics Recommend/i) || html.match(/(\d+)%\s*Critics Recommend/i) || html.match(/"percentRecommended":(\d+)/);
                                            if (recMatch) percentRec = Math.round(parseFloat(recMatch[1]));



                                            ocData = {
                                                score: score === 'TBD' ? 'TBD' : Math.round(score),
                                                recommended: percentRec,
                                                url: `https://opencritic.com/game/${id}/-`,
                                                name: name
                                            };
                                        }
                                    } catch (e) { }
                                });

                                if (ocData) {
                                    // Final verification
                                    if (!verifyTitle(gameName, ocData.name)) {
                                        Logger.warn('OpenCritic Safeguard', `⛔ Blocked mismatched result! Page title "${ocData.name}" doesn't match "${gameName}"`);
                                        res(null); return;
                                    }
                                    Logger.success('OpenCritic Scraper', `Data loaded via ${source}!`, ocData);
                                    res(ocData);
                                } else {
                                    Logger.error('OpenCritic', 'Failed to extract JSON-LD data from page.');
                                    res(null);
                                }
                            } catch (e) {
                                Logger.error('OpenCritic', 'Exception parsing OC page:', e);
                                res(null);
                            }
                        },
                        onerror: () => res(null),
                        ontimeout: () => res(null)
                    });
                });
            };

            // Tier 1: Wikidata SPARQL
            const resolveViaWikidata = async () => {
                const steamId = await smartYieldSteamAppId('OpenCritic');
                const igdbId = pageCache.igdb?.id;
                if (!igdbId && !steamId) return null;

                Logger.debug('OpenCritic', `Tier 1: Searching Wikidata for IGDB ID ${igdbId} / Steam ID ${steamId}`);

                let filters = [];
                if (igdbId) filters.push(`{ ?item wdt:P5794 "${igdbId}". }`);
                if (steamId) filters.push(`{ ?item wdt:P1733 "${steamId}". }`);

                const unionBlock = filters.length > 1 ? `{ ${filters.join(" UNION ")} }` : filters[0];
                const sparql = `SELECT ?ocid WHERE { ${unionBlock} ?item wdt:P2864 ?ocid. } LIMIT 1`;
                const url = `https://query.wikidata.org/sparql?query=${encodeURIComponent(sparql)}&format=json`;

                return new Promise((res) => {
                    GM_xmlhttpRequest({
                        method: "GET", url,
                        headers: { 'Accept': 'application/sparql-results+json' },
                        timeout: 10000,
                        onload: (response) => {
                            try {
                                const data = JSON.parse(response.responseText);
                                const ocid = data.results?.bindings[0]?.ocid?.value;
                                if (ocid) {
                                    Logger.debug('OpenCritic', `Wikidata found OC ID: ${ocid}`);
                                    res(ocid);
                                } else res(null);
                            } catch (e) { res(null); }
                        },
                        onerror: () => res(null), ontimeout: () => res(null)
                    });
                });
            };

            // Tier 2: DuckDuckGo HTML Proxy
            const resolveViaDDG = async () => {
                Logger.debug('OpenCritic', `Tier 2: Searching DuckDuckGo for "${gameName}"`);
                const q = `site:opencritic.com/game/ ${gameName}`;
                return new Promise((res) => {
                    GM_xmlhttpRequest({
                        method: "GET",
                        url: `https://html.duckduckgo.com/html/?q=${encodeURIComponent(q)}`,
                        headers: { 'User-Agent': navigator.userAgent },
                        timeout: 15000,
                        onload: (response) => {
                            if (/ratelimit|anomaly|unusual traffic/i.test(response.responseText)) {
                                Logger.warn('OpenCritic', 'DuckDuckGo rate limited the request.');
                                res(null); return;
                            }
                            const wrapped = [...response.responseText.matchAll(/\/l\/\?uddg=([^&"]+)/g)].map(m => decodeURIComponent(m[1]));
                            const direct = [...response.responseText.matchAll(/https?:\/\/opencritic\.com\/game\/\d+\/[a-z0-9-]+/g)].map(m => m[0]);
                            const links = wrapped.length ? wrapped : direct;

                            for (const link of links) {
                                const m = link.match(/opencritic\.com\/game\/(\d+)/);
                                if (m) {
                                    Logger.debug('OpenCritic', `DDG found OC ID: ${m[1]}`);
                                    res(m[1]); return;
                                }
                            }
                            res(null);
                        },
                        onerror: () => res(null), ontimeout: () => res(null)
                    });
                });
            };

            let ocId = null;
            let source = '';

            // 1. Tier 1 (Wikidata)
            if (!ocId) {
                ocId = await resolveViaWikidata();
                if (ocId) source = 'Wikidata SPARQL';
            }

            // 2. Fallback to Tier 2 (DuckDuckGo Proxy)
            if (!ocId) {
                ocId = await resolveViaDDG();
                if (ocId) source = 'DuckDuckGo Proxy';
            }

            // 4. Fetch Details
            if (ocId) {
                const data = await fetchOCPageById(ocId, source);
                if (data) {
                    pageCache.oc = data;
                    resolve(data);
                } else {
                    pageCache.oc = 'error';
                    resolve('error');
                }
            } else {
                Logger.warn('OpenCritic', 'All resolution tiers failed.');
                pageCache.oc = 'error';
                resolve('error');
            }
        });
    }

    function renderOpenCriticHTML(data, originalTitle) {
        const getOCColor = (type, val) => {
            if (!userSettings.colorizeScores || val === undefined || val === null || val === 'TBD') return '';
            const str = val.toString().trim();
            if (type === 'tier') {
                const t = str.toLowerCase();
                if (t === 'mighty') return 'ci-color-green';
                if (t === 'strong') return 'ci-color-pale-green';
                if (t === 'fair') return 'ci-color-yellow';
                if (t === 'weak') return 'ci-color-red';
            } else if (type === 'score') {
                const match = str.match(/\d+/);
                if (!match) return '';
                const s = parseInt(match[0], 10);
                if (s >= 84) return 'ci-color-green';
                if (s >= 75) return 'ci-color-pale-green';
                if (s >= 66) return 'ci-color-yellow';
                return 'ci-color-red';
            } else if (type === 'rec') {
                const match = str.match(/\d+/);
                if (!match) return '';
                const r = parseInt(match[0], 10);
                if (r >= 90) return 'ci-color-green';
                if (r >= 70) return 'ci-color-pale-green';
                if (r >= 50) return 'ci-color-yellow';
                return 'ci-color-red';
            }
            return '';
        };

        const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path  d="M11.965 0a12 12 0 0 0-4.28.8a12 12 0 0 0-3.663 2.237A12 12 0 0 0 .22 14.29a11.9 11.9 0 0 0 1.93 4.565a12.04 12.04 0 0 0 5.896 4.478a12.04 12.04 0 0 0 8.793-.347a12 12 0 0 0 3.082-1.97q-1.169-1.175-2.34-2.345a8.7 8.7 0 0 1-2.69 1.533a8.73 8.73 0 0 1-4.757.29a8.66 8.66 0 0 1-3.485-1.637a8.7 8.7 0 0 1-2.394-2.9a8.72 8.72 0 0 1-.629-6.31a8.73 8.73 0 0 1 4.447-5.405a8.66 8.66 0 0 1 4.082-.934a8.67 8.67 0 0 1 5.43 2.027c.779-.78 1.562-1.56 2.34-2.344a12 12 0 0 0-3.77-2.25a12 12 0 0 0-4.19-.74zm9.047 4.076L18.67 6.418l.002.002a8.7 8.7 0 0 1 1.72 3.29a8.75 8.75 0 0 1-.046 4.742a8.7 8.7 0 0 1-1.678 3.13l2.342 2.341a12 12 0 0 0 2.347-4.04a12.05 12.05 0 0 0-.35-8.668a12 12 0 0 0-1.995-3.138zm-8.91.21a7.7 7.7 0 0 0-2.965.55v.002q-.002 1.605 0 3.21L12 10.913c.96-.954 1.912-1.91 2.87-2.867V4.838a7.7 7.7 0 0 0-2.768-.553zM8.045 9.13c-1.07.003-2.14-.003-3.209.004a7.77 7.77 0 0 0 .004 5.733l3.203.002q1.439-1.434 2.873-2.872zm7.916 0c-.962.953-1.917 1.91-2.875 2.867V12q1.436 1.435 2.875 2.87h3.203a7.75 7.75 0 0 0 0-5.74c-1.068 0-2.135.004-3.203 0M12 13.084L9.137 15.95v3.211a7.72 7.72 0 0 0 5.734-.002v-3.203c-.957-.957-1.91-1.917-2.87-2.87z"/></svg>
            </span>` : '';

        let titleHtml = '';
        if (userSettings.steamTitle && data && data !== 'error' && data.name) {
            titleHtml = `<div class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 2px); margin-top: 4px; font-style: italic;">"${data.name}"</div>`;
        }

        if (data && data !== 'error') {
            if (data.score === 'TBD' || data.score === -1) {
                return `
                    <a id="ci-widget-oc" class="ci-stat-row ci-centered" href="${data.url}" target="_blank">
                        <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'OpenCritic' : ''}</div>
                        <div class="ci-stat-value">
                            <span class="ci-bold-text" style="color: #fab716;">TBD</span>
                            ${titleHtml}
                        </div>
                    </a>`;
            } const scoreColor = getOCColor('score', data.score);

            return `
                <a id="ci-widget-oc" class="ci-stat-row ci-centered" href="${data.url}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'OpenCritic' : ''}</div>
                    <div class="ci-stat-value">
                        <span class="ci-dim-text">Avg:</span> <span class="ci-bold-text ${scoreColor}">${data.score}</span>
                        ${titleHtml}
                    </div>
                </a>`;
        } else {
            return `
                <a id="ci-widget-oc" class="ci-stat-row ci-centered" href="https://opencritic.com/search?q=${encodeURIComponent(originalTitle)}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'OpenCritic' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </a>`;
        }
    }

    /* --- [SEC-09] INTEGRATION: METACRITIC (MC) --- */
    function renderMetacriticHTML(data, originalTitle) {
        const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" id="Metacritic--Streamline-Simple-Icons" height="24" width="24"><path d="M11.99 0A12 12 0 1 0 24 12v-0.014A12 12 0 0 0 11.99 0Zm-0.055 2.564a9.399 9.399 0 0 1 9.407 9.389v0.01a9.399 9.399 0 1 1 -9.408 -9.399Zm-1.61 17.198 2.046 -2.046 -3.94 -3.94c-0.165 -0.166 -0.345 -0.373 -0.442 -0.608 -0.221 -0.47 -0.318 -1.203 0.221 -1.742 0.664 -0.664 1.548 -0.387 2.406 0.47l3.788 3.788 2.046 -2.046 -3.954 -3.954a2.48 2.48 0 0 1 -0.456 -0.622c-0.263 -0.539 -0.25 -1.216 0.235 -1.7 0.677 -0.678 1.562 -0.429 2.544 0.553l3.677 3.677 2.046 -2.046 -3.982 -3.982c-2.018 -2.018 -3.912 -1.949 -5.212 -0.65 -0.498 0.499 -0.802 1.024 -0.954 1.618a4.026 4.026 0 0 0 -0.055 1.686l-0.027 0.028c-0.996 -0.414 -2.13 -0.166 -3 0.705 -1.162 1.161 -1.12 2.392 -0.982 3.11l-0.042 0.043 -1.009 -0.816 -1.77 1.77a64.1 64.1 0 0 1 2.213 2.1z" fill="currentColor" stroke-width="1"></path></svg>
            </span>` : '';

        let titleHtml = '';
        if (userSettings.steamTitle && data && data !== 'error' && data.name) {
            titleHtml = `<div class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 2px); margin-top: 4px; font-style: italic;">"${data.name}"</div>`;
        }

        if (data && data !== 'error') {
            return `
                <a id="ci-widget-mc" class="ci-stat-row ci-centered" href="${data.url}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'Metacritic' : ''}</div>
                    <div class="ci-stat-value">
                        <span class="ci-dim-text">Critic:</span> <span class="ci-bold-text ${getMetacriticScoreClass(data.critic)}">${data.critic}</span>
                        <span style="color:#4a4a4a; margin: 0 4px; font-weight:normal;">|</span>
                        <span class="ci-dim-text">User:</span> <span class="ci-bold-text ${getMetacriticUserScoreClass(data.user)}">${data.user}</span>
                        ${titleHtml}
                    </div>
                </a>`;
        } else {
            return `
                <div id="ci-widget-mc" class="ci-stat-row ci-centered">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'Metacritic' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </div>`;
        }
    }

    /* --- [SEC-10] INTEGRATION: STEAM & STEAMDB --- */
    function renderSteamHTML(data, originalTitle) {
        try {
            const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="Steam-Logo--Streamline-Logos" height="24" width="24"><path fill="currentColor" fill-rule="evenodd" d="M12 23c6.075 0 11 -4.925 11 -11S18.075 1 12 1C6.248 1 1.527 5.415 1.041 11.042l5.92 2.494a3.235 3.235 0 0 1 1.892 -0.534l2.409 -3.433a4.25 4.25 0 1 1 4.127 3.93l-3.406 2.414a3.25 3.25 0 0 1 -6.447 0.82l-4.123 -1.737C2.718 19.616 6.963 23 12 23Zm-3.25 -4.371a2.38 2.38 0 0 1 -2.198 -1.467l1.36 0.572A1.75 1.75 0 0 0 9.27 14.51l-1.246 -0.525a2.379 2.379 0 1 1 0.726 4.645Zm6.904 -11.127a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0 -3.5Zm-2.75 1.75a2.75 2.75 0 1 1 5.5 0 2.75 2.75 0 0 1 -5.5 0Z" clip-rule="evenodd" stroke-width="1"></path></svg>
            </span>` : '';

            if (data && data !== 'error') {
                const sData = data;
                const recentPrefix = userSettings.steamLabels ? `<span class="ci-dim-text">Recent:</span> ` : '';
                const allPrefix = userSettings.steamLabels ? `<span class="ci-dim-text">All:</span> ` : '';

                let recentHtml = '';
                if (sData.recent?.rating) {
                    const colorClass = getSteamColorClass(sData.recent.rating);
                    const formattedCount = formatReviewCount(sData.recent.count);
                    recentHtml = `<div style="margin-bottom: 2px;">${recentPrefix}<span class="ci-bold-text ${colorClass}">${sData.recent.rating}</span> <span class="ci-bold-text" style="font-size: calc(var(--ci-font-size) - 1.5px);">(${formattedCount})</span></div>`;
                }

                let allHtml = '';
                if (sData.all?.rating) {
                    const allColorClass = getSteamColorClass(sData.all.rating);
                    const formattedAllCount = formatReviewCount(sData.all.count);
                    allHtml = `<div>${allPrefix}<span class="ci-bold-text ${allColorClass}">${sData.all.rating}</span> <span class="ci-bold-text" style="font-size: calc(var(--ci-font-size) - 1.5px);">(${formattedAllCount})</span></div>`;
                }

                let titleHtml = '';
                if (userSettings.steamTitle && sData.name) {
                    titleHtml = `<div class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 2px); margin-top: 4px; font-style: italic;">"${sData.name}"</div>`;
                }

                let globalHtml = '';
                if (sData.global) {
                    const abbreviateGlobalCount = count => {
                        if (!userSettings.steamKFormat) return count.toLocaleString();
                        if (count < 1000) return count.toString();
                        if (count < 1000000) {
                            return Math.round(count / 1000) + 'k';
                        }
                        return (count / 1000000).toFixed(2) + ' M';
                    };

                    const totalCountText = abbreviateGlobalCount(sData.global.total);
                    globalHtml = `<div style="margin-top: 2px;"><span style="font-size: 1.1em; margin-right: 4px;">${sData.global.emoji}</span><span class="ci-bold-text">${sData.global.percentage}%</span> <span class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 1.5px);">(≈ ${totalCountText} reviews)</span></div>`;
                }

                let apiHtml = '';
                if (sData.api) {
                    if (sData.api.total_reviews === 0) {
                        apiHtml = `<div style="margin-top: 4px; display: flex; align-items: center; justify-content: center;"><span class="ci-dim-text">No reviews</span></div>`;
                    } else {
                        apiHtml = `
                            <div style="margin-top: 4px; display: flex; align-items: center; justify-content: center; gap: 5px; flex-wrap: wrap;">
                                <span>${getSteamDBEmoji(calculateSteamDBRating(sData.api.total_positive, sData.api.total_reviews))}</span>
                                <span class="ci-bold-text">${calculateSteamDBRating(sData.api.total_positive, sData.api.total_reviews)}%</span>
                                <span class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 1px);">·</span>
                                <span style="font-size: calc(var(--ci-font-size) - 1.5px);"><span class="ci-bold-text">${formatReviewCount(sData.api.total_reviews.toString())}</span> <span class="ci-dim-text">reviews</span></span>
                            </div>`;
                    }
                }

                let priceHtml = '';
                if (userSettings.steamPrice && sData.price) {
                    if (sData.price.discount_percent > 0) {
                        priceHtml = `<span style="background: #4c6b22; color: #a4d007; padding: 1px 4px; border-radius: 2px; font-weight: bold;">-${sData.price.discount_percent}%</span> <span style="text-decoration: line-through; opacity: 0.5; margin-left: 2px;">${sData.price.initial_formatted}</span> <span style="color: #a4d007; font-weight: bold; margin-left: 2px;">${sData.price.final_formatted}</span>`;
                    } else if (sData.price.final_formatted) {
                        priceHtml = `<span style="color: #a4d007; font-weight: bold;">${sData.price.final_formatted}</span>`;
                    }
                }

                let controllerHtml = '';
                if (userSettings.steamController && sData.controller) {
                    if (sData.controller === 'Full' || sData.controller === true) {
                        controllerHtml = `<span style="font-size: calc(var(--ci-font-size) - 1.5px); color: #fff; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px; display: inline-block;">🎮 Full controller support</span>`;
                    } else if (sData.controller === 'Partial') {
                        controllerHtml = `<span style="font-size: calc(var(--ci-font-size) - 1.5px); color: #fff; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px; display: inline-block;">🎮 Partial controller support</span>`;
                    }
                }

                let earlyAccessHtml = '';
                if (userSettings.steamEarlyAccess && sData.earlyAccess) {
                    earlyAccessHtml = `<span style="font-size: calc(var(--ci-font-size) - 1.5px); color: #fff; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px; display: inline-block;">🚧 Early Access</span>`;
                }

                let tagsHtml = '';
                if (userSettings.steamTags && sData.tags && sData.tags.length > 0) {
                    const badgeStr = sData.tags.map(tag => {
                        const emoji = typeof TAG_EMOJIS !== 'undefined' && TAG_EMOJIS[tag] ? TAG_EMOJIS[tag] : '🏷️';
                        return `<span style="background: rgba(255,255,255,0.08); padding: 2px 6px; border-radius: 3px; font-size: calc(var(--ci-font-size) - 2.5px); display: inline-block; white-space: nowrap;">${emoji} ${tag}</span>`;
                    }).join(' ');
                    tagsHtml = `<div style="display: flex; flex-wrap: wrap; gap: 4px; justify-content: center;">${badgeStr}</div>`;
                }

                const fallbackWarning = pageCache.steamFallback ?
                    `<span title="IGDB exact match failed. Using fuzzy title search." style="cursor:help; margin-left: 4px; font-size: 1.1em;">⚠️</span>` : '';

                // Only show reviews section if we have any review data at all
                const hasReviews = recentHtml || allHtml || apiHtml;
                const sg = userSettings.steamSectionGap + 'px';
                return `
                <a id="ci-widget-steam" class="ci-stat-row ci-centered" href="https://store.steampowered.com/app/${pageCache.steamAppId}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'Steam' : ''}${fallbackWarning}</div>
                    <div class="ci-stat-value">
                        ${hasReviews ? `<div style="margin-bottom: ${sg};">
                            ${recentHtml}
                            ${allHtml}
                            ${apiHtml}
                        </div>` : ''}
                        ${priceHtml ? `<div style="margin-bottom: ${sg};">${priceHtml}</div>` : ''}
                        ${controllerHtml ? `<div style="margin-bottom: ${sg};">${controllerHtml}</div>` : ''}
                        ${earlyAccessHtml ? `<div style="margin-bottom: ${sg};">${earlyAccessHtml}</div>` : ''}
                        ${tagsHtml ? `<div>${tagsHtml}</div>` : ''}
                        ${globalHtml}
                        ${titleHtml}
                    </div>
                </a>`;
            } else {
                return `
                <a id="ci-widget-steam" class="ci-stat-row ci-centered" href="https://store.steampowered.com/search/?term=${encodeURIComponent(originalTitle)}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'Steam' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </a>`;
            }
        } catch (err) {
            Logger.error('Backloggd Integration', "Steam render error:", err);
            const logoHtml = userSettings.showLogos ? `<span class="ci-logo-container"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" height="24" width="24"><path fill="currentColor" fill-rule="evenodd" d="M12 23c6.075 0 11 -4.925 11 -11S18.075 1 12 1C6.248 1 1.527 5.415 1.041 11.042l5.92 2.494a3.235 3.235 0 0 1 1.892 -0.534l2.409 -3.433a4.25 4.25 0 1 1 4.127 3.93l-3.406 2.414a3.25 3.25 0 0 1 -6.447 0.82l-4.123 -1.737C2.718 19.616 6.963 23 12 23Z" clip-rule="evenodd" stroke-width="1"></path></svg></span>` : '';
            return `
                <a id="ci-widget-steam" class="ci-stat-row ci-centered" href="https://store.steampowered.com/search/?term=${encodeURIComponent(originalTitle)}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'Steam' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </a>`;
        }
    }

    // --- SteamDB / SteamCharts Fetch ---
    async function fetchSteamDBData(gameName) {
        return new Promise(async (resolve) => {
            if (pageCache.steamdb !== null) {
                resolve(pageCache.steamdb);
                return;
            }

            const yieldedAppId = await smartYieldSteamAppId('SteamDB');
            if (!yieldedAppId) {
                resolve('error');
                return;
            }
            // Use yieldedAppId instead of pageCache.steamAppId for safety
            pageCache.steamAppId = yieldedAppId;

            const fetchOfficialPlayers = new Promise((resPlayers) => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=${pageCache.steamAppId}`,
                    onload: res => {
                        try {
                            const json = JSON.parse(res.responseText);
                            if (json && json.response && json.response.result === 1) {
                                resPlayers(json.response.player_count);
                            } else {
                                resPlayers(null);
                            }
                        } catch { resPlayers(null); }
                    },
                    timeout: 30000,
                    ontimeout: () => resPlayers(null),
                    onerror: () => resPlayers(null)
                });
            });

            const fetchCharts = new Promise((resCharts) => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: `https://steamcharts.com/app/${pageCache.steamAppId}`,
                    headers: { 'User-Agent': 'Mozilla/5.0' },
                    onload: res => {
                        if (res.status !== 200) {
                            resCharts(null);
                            return;
                        }
                        try {
                            const doc = new DOMParser().parseFromString(res.responseText, 'text/html');
                            const stats = doc.querySelectorAll('.app-stat .num');
                            if (stats.length >= 3) {
                                resCharts({
                                    current: stats[0].textContent,
                                    peak24h: stats[1].textContent,
                                    peakAll: stats[2].textContent
                                });
                            } else {
                                resCharts(null);
                            }
                        } catch (e) {
                            resCharts(null);
                        }
                    },
                    timeout: 30000,
                    ontimeout: () => resCharts(null),
                    onerror: () => resCharts(null)
                });
            });

            const fetchFollowers = new Promise((resFollowers) => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: `https://steamcommunity.com/games/${pageCache.steamAppId}/memberslistxml/?xml=1`,
                    headers: { 'User-Agent': 'Mozilla/5.0' },
                    onload: res => {
                        const match = res.responseText.match(/<memberCount>(\d+)<\/memberCount>/);
                        if (match) {
                            resFollowers(parseInt(match[1], 10));
                        } else {
                            resFollowers(null);
                        }
                    },
                    timeout: 30000,
                    ontimeout: () => resFollowers(null),
                    onerror: () => resFollowers(null)
                });
            });

            const [officialPlayers, chartsData, followersCount] = await Promise.all([fetchOfficialPlayers, fetchCharts, fetchFollowers]);

            if (officialPlayers === null && !chartsData && !followersCount) {
                resolve('error');
                return;
            }

            // Prefer Official API for live count, but fallback to SteamCharts if necessary
            let livePlayers = 'N/A';
            if (officialPlayers !== null) {
                livePlayers = officialPlayers;
            } else if (chartsData && chartsData.current !== 'N/A') {
                livePlayers = chartsData.current;
            }

            resolve({
                current: livePlayers,
                peak24h: chartsData ? chartsData.peak24h : 'N/A',
                peakAll: chartsData ? chartsData.peakAll : 'N/A',
                followers: followersCount
            });
        });
    }

    function renderSteamDBHTML(data, originalTitle) {
        try {
            const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.3 50.3" height="24" width="24" fill="currentColor">
  <path fill="currentColor" d="M25.1,0C12,0,1.2,4.7,0,10.6l14,2.6c1.1-0.4,2.4-0.5,3.8-0.5l6.6-3.9c-0.1-1,0.5-2,1.8-2.8
		C28.1,4.8,31,4.1,34,4.1c2,0,4.1,0.3,5.9,0.9c4.4,1.5,5.4,4.4,2.2,6.4c-2,1.3-5.2,2-8.4,1.9l-8.6,3.1c-0.1,0.6-0.5,1.2-1.3,1.8
		c-2.3,1.5-6.8,1.8-10.1,0.7c-1.4-0.5-2.4-1.2-2.7-1.9L1,15.1c0.9,1.4,2.4,2.7,4.2,3.8C2,20.8,0,23.2,0,25.7c0,2.5,1.9,4.8,5.1,6.7
		C1.9,34.3,0,36.6,0,39.1c0,6.2,11.2,11.2,25.1,11.2c13.9,0,25.1-5,25.1-11.2c0-2.5-1.9-4.8-5.1-6.7c3.2-1.9,5.1-4.2,5.1-6.7
		c0-2.6-2-4.9-5.3-6.8c3.3-2,5.2-4.5,5.2-7.1C50.2,5.3,39,0,25.1,0z M34.1,5.6c-2,0-4,0.5-5.3,1.3c-2.2,1.4-1.5,3.3,1.5,4.4
		s7.1,0.7,9.3-0.7c2.2-1.4,1.5-3.3-1.5-4.3C36.8,5.8,35.4,5.6,34.1,5.6L34.1,5.6z M34.2,6.2c2.9,0,5.2,1.1,5.2,2.4s-2.3,2.4-5.2,2.4
		S29,10,29,8.7S31.3,6.2,34.2,6.2z M17.8,13.5c-0.6,0-1.2,0.1-1.8,0.2l3.6,0.7c2.2,0.4,3.2,1.6,2.4,2.6c-0.9,1-3.4,1.5-5.5,1.1
		l-3.5-0.7c0.4,0.4,0.9,0.7,1.7,0.9c2.5,0.9,6,0.6,7.9-0.6c1.8-1.2,1.3-2.8-1.3-3.7C20.2,13.7,18.9,13.5,17.8,13.5z M42.8,20v3.7
		c0,4.3-7.9,7.8-17.7,7.8c-9.8,0-17.7-3.5-17.7-7.8v-3.6c4.5,2.1,10.8,3.4,17.6,3.4C32,23.5,38.3,22.2,42.8,20L42.8,20z M42.8,33.6
		v3.5c0,4.3-7.9,7.8-17.7,7.8c-9.8,0-17.7-3.5-17.7-7.8v-3.5c4.6,2,10.8,3.2,17.7,3.2S38.3,35.6,42.8,33.6z"/>
</svg>
            </span>` : '';

            if (data && data !== 'error') {
                const formatCommas = (str) => {
                    const num = parseInt((String(str) || '').replace(/[^0-9]/g, ''), 10);
                    return isNaN(num) ? str : num.toLocaleString();
                };

                const current = formatCommas(data.current);
                const peak24h = formatCommas(data.peak24h);
                const peakAll = formatCommas(data.peakAll);

                const hasCharts = data.current !== 'N/A' && data.peakAll !== 'N/A';

                // Helper function to format followers (e.g., 236799 -> 236.7k)
                const formatFollowers = (num) => {
                    if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
                    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
                    return num.toLocaleString();
                };

                const followersFormatted = data.followers ? formatFollowers(data.followers) : 'N/A';

                let statsHtml = '';

                if (hasCharts) {
                    statsHtml += `
                        <div style="font-size: calc(var(--ci-font-size) - 1px); line-height: 1.4;">
                            <span class="ci-dim-text">Live:</span> <span class="ci-bold-text">${current}</span>
                            <span class="ci-dim-text" style="margin: 0 3px;">|</span>
                            <span class="ci-dim-text">24h:</span> <span class="ci-bold-text">${peak24h}</span>
                            <br>
                            <span class="ci-dim-text">All-Time:</span> <span class="ci-bold-text">${peakAll}</span>
                        </div>`;
                }

                if (data.followers) {
                    statsHtml += `
                        <div style="font-size: calc(var(--ci-font-size) - 0.5px); line-height: 1.4; ${hasCharts ? 'margin-top: 4px;' : ''}">
                            <span style="margin-right: 4px;">👥</span><span class="ci-bold-text">${followersFormatted}</span> <span class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 1px);">followers</span>
                        </div>`;
                }

                return `
                <a id="ci-widget-steamdb" class="ci-stat-row ci-centered" href="https://steamdb.info/app/${pageCache.steamAppId}/charts/" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'SteamDB' : ''}</div>
                    <div class="ci-stat-value">
${statsHtml}
                    </div>
                </a>`;
            } else {
                const fallbackLink = pageCache.steamAppId
                    ? `https://steamdb.info/app/${pageCache.steamAppId}/`
                    : `https://steamdb.info/instantsearch/?query=${encodeURIComponent(originalTitle)}`;
                return `
                <a id="ci-widget-steamdb" class="ci-stat-row ci-centered" href="${fallbackLink}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'SteamDB' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </a>`;
            }
        } catch (err) {
            Logger.error('Backloggd Integration', "SteamDB render error:", err);
            const logoHtml = userSettings.showLogos ? `<span class="ci-logo-container"><svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50.3 50.3" height="24" width="24" fill="currentColor"><path fill="currentColor" d="M25.1,0C12,0,1.2,4.7,0,10.6l14,2.6c1.1-0.4,2.4-0.5,3.8-0.5l6.6-3.9c-0.1-1,0.5-2,1.8-2.8 C28.1,4.8,31,4.1,34,4.1c2,0,4.1,0.3,5.9,0.9c4.4,1.5,5.4,4.4,2.2,6.4c-2,1.3-5.2,2-8.4,1.9l-8.6,3.1c-0.1,0.6-0.5,1.2-1.3,1.8 c-2.3,1.5-6.8,1.8-10.1,0.7c-1.4-0.5-2.4-1.2-2.7-1.9L1,15.1c0.9,1.4,2.4,2.7,4.2,3.8C2,20.8,0,23.2,0,25.7c0,2.5,1.9,4.8,5.1,6.7 C1.9,34.3,0,36.6,0,39.1c0,6.2,11.2,11.2,25.1,11.2c13.9,0,25.1-5,25.1-11.2c0-2.5-1.9-4.8-5.1-6.7c3.2-1.9,5.1-4.2,5.1-6.7 c0-2.6-2-4.9-5.3-6.8c3.3-2,5.2-4.5,5.2-7.1C50.2,5.3,39,0,25.1,0z M34.1,5.6c-2,0-4,0.5-5.3,1.3c-2.2,1.4-1.5,3.3,1.5,4.4 s7.1,0.7,9.3-0.7c2.2-1.4,1.5-3.3-1.5-4.3C36.8,5.8,35.4,5.6,34.1,5.6L34.1,5.6z M34.2,6.2c2.9,0,5.2,1.1,5.2,2.4s-2.3,2.4-5.2,2.4 S29,10,29,8.7S31.3,6.2,34.2,6.2z M17.8,13.5c-0.6,0-1.2,0.1-1.8,0.2l3.6,0.7c2.2,0.4,3.2,1.6,2.4,2.6c-0.9,1-3.4,1.5-5.5,1.1 l-3.5-0.7c0.4,0.4,0.9,0.7,1.7,0.9c2.5,0.9,6,0.6,7.9-0.6c1.8-1.2,1.3-2.8-1.3-3.7C20.2,13.7,18.9,13.5,17.8,13.5z M42.8,20v3.7 c0,4.3-7.9,7.8-17.7,7.8c-9.8,0-17.7-3.5-17.7-7.8v-3.6c4.5,2.1,10.8,3.4,17.6,3.4C32,23.5,38.3,22.2,42.8,20L42.8,20z M42.8,33.6 v3.5c0,4.3-7.9,7.8-17.7,7.8c-9.8,0-17.7-3.5-17.7-7.8v-3.5c4.6,2,10.8,3.2,17.7,3.2S38.3,35.6,42.8,33.6z"/></svg></span>` : '';
            const fallbackLink = pageCache.steamAppId ? `https://steamdb.info/app/${pageCache.steamAppId}/` : `https://steamdb.info/instantsearch/?query=${encodeURIComponent(originalTitle)}`;
            return `
                <a id="ci-widget-steamdb" class="ci-stat-row ci-centered" href="${fallbackLink}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'SteamDB' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </a>`;
        }
    }

    /* --- [SEC-11] INTEGRATION: GLOBAL CONSENSUS --- */
    function renderGlobalConsensusHTML(data, originalTitle) {
        try {
            const logoHtml = userSettings.showLogos ? `<span class="ci-logo-container"><svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg></span>` : '';

            if (!data || data === 'error') {
                return `
                <div id="ci-widget-consensus" class="ci-stat-row ci-centered">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'Global Consensus' : 'Consensus'}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </div>`;
            }

            const formatScore = (val) => val ? Number(val).toFixed(1) : '?';

            // --- Aggregated Score Calculation ---
            let totalWeightedScore = 0;
            let totalWeights = 0;
            let totalReviewers = 0;
            const M = 500; // Bayesian minimum vote threshold

            const baseWeights = {
                steam: 1.0,
                metacritic_critic: 1.0,
                opencritic: 1.0,
                backloggd: 0.8,
                playstation: 0.6,
                xbox: 0.6,
                metacritic_user: 0.5,
                gog: 0.4,
                epic: 0.4,
                appstore: 0.3,
                googleplay: 0.3
            };

            for (const [store, info] of Object.entries(data)) {
                if (!info) continue;

                // Helper to add score to aggregate
                const addScore = (rawScore, scale, baseWeightKey, reviewCount) => {
                    if (rawScore === null || rawScore === undefined || rawScore === 'TBD' || isNaN(rawScore)) return;

                    let normalizedScore = 0;
                    if (scale === 5) normalizedScore = rawScore * 20;
                    else if (scale === 10) normalizedScore = rawScore * 10;
                    else if (scale === 100) normalizedScore = parseFloat(rawScore);
                    else return;

                    let finalWeight = baseWeights[baseWeightKey] || 0.5;

                    if (reviewCount !== undefined && reviewCount !== null) {
                        totalReviewers += reviewCount;

                        // Mobile Review Dampening: Cap mobile reviews so they don't overpower PC/Console
                        let effectiveReviewCount = reviewCount;
                        if (baseWeightKey === 'appstore' || baseWeightKey === 'googleplay') {
                            effectiveReviewCount = Math.min(effectiveReviewCount, 50000);
                        }

                        // Apply Bayesian smoothing if vote count is available
                        finalWeight = finalWeight * (effectiveReviewCount / (effectiveReviewCount + M));
                    }

                    if (finalWeight > 0.01) { // Ignore if weight is practically zero
                        totalWeightedScore += (normalizedScore * finalWeight);
                        totalWeights += finalWeight;
                    }
                };

                if (store === 'metacritic') {
                    addScore(info.critic, 100, 'metacritic_critic', null);
                    addScore(info.user, 10, 'metacritic_user', null);
                } else if (store === 'opencritic') {
                    addScore(info.score, 100, 'opencritic', null);
                } else if (store === 'steam') {
                    addScore(info.ratingValue, 100, 'steam', info.reviewCount);
                } else {
                    addScore(info.ratingValue, 5, store, info.reviewCount);
                }
            }

            let aggregatedScoreHtml = '';
            if (totalWeights > 0) {
                const finalScore100 = totalWeightedScore / totalWeights;
                const finalScore10 = (finalScore100 / 10).toFixed(1);

                let emoji = '👎';
                if (finalScore10 >= 9.0) emoji = '🏆';      // Masterpiece
                else if (finalScore10 >= 8.0) emoji = '🌟'; // Excellent
                else if (finalScore10 >= 7.0) emoji = '👍'; // Good
                else if (finalScore10 >= 5.0) emoji = '🆗'; // Mixed

                let countHtml = '';
                if (userSettings.consensusTotalCount && totalReviewers > 0) {
                    let compactCount = totalReviewers;
                    if (totalReviewers >= 1000000) compactCount = (totalReviewers / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
                    else if (totalReviewers >= 1000) compactCount = (totalReviewers / 1000).toFixed(1).replace(/\.0$/, '') + 'K';

                    countHtml = `<span class="ci-dim-text" style="font-size:0.85em; margin-left:6px; padding-left:6px; border-left:1px solid rgba(255,255,255,0.2);">${compactCount}</span>`;
                }

                aggregatedScoreHtml = `
                <div class="ci-aggregated-score" style="display:flex; justify-content:center; align-items:center; background:rgba(0,0,0,0.2); border-radius:6px; padding:6px; margin-bottom:6px; border: 1px solid rgba(255,255,255,0.05);">
                    <span style="margin-right:6px; font-size:1.1em;">${emoji}</span>
                    <span style="font-weight:bold; font-size:1.2em; text-shadow: 0 1px 2px rgba(0,0,0,0.5);">${finalScore10}</span>
                    ${countHtml}
                </div>`;
            }
            // --- End Aggregated Score Calculation ---

            // Build the row blocks for each store
            let storesHtml = '';

            const storeLabels = {
                backloggd: 'Backloggd',
                steam: 'Steam',
                metacritic: 'Metacritic',
                opencritic: 'OpenCritic',
                gog: 'GOG',
                xbox: 'Xbox',
                playstation: 'PlayStation',
                epic: 'Epic Games',
                googleplay: 'Play Store',
                appstore: 'App Store'
            };

            // Fixed display order: home site → professional critics → biggest platform → storefronts
            const displayOrder = ['backloggd', 'steam', 'gog', 'playstation', 'xbox', 'epic', 'googleplay', 'appstore', 'opencritic', 'metacritic'];
            for (const store of displayOrder) {
                const info = data[store];
                if (!info) continue;
                const label = storeLabels[store] || store;
                let scoreHtml;
                if (store === 'metacritic') {
                    const criticPart = `<span style="color:#f1c40f;">★</span> Critic:&nbsp;${info.critic}`;
                    const userPart = info.user !== null ? ` <span class="ci-dim-text">|</span> User:&nbsp;${info.user}` : '';
                    scoreHtml = `${criticPart}${userPart}`;
                } else if (store === 'opencritic') {
                    scoreHtml = `<span style="color:#f1c40f;">★</span> Critic:&nbsp;${info.score}`;
                } else if (store === 'steam') {
                    scoreHtml = `<span style="color:#f1c40f;">★</span> ${info.ratingValue}% <span class="ci-dim-text" style="font-size:0.9em;">(${info.reviewCount.toLocaleString()})</span>`;
                } else {
                    const count = info.reviewCount > 0 ? `<span class="ci-dim-text" style="font-size:0.9em;">(${info.reviewCount.toLocaleString()})</span>` : '';
                    scoreHtml = `<span style="color:#f1c40f;">★</span> ${Number(info.ratingValue).toFixed(1)} ${count}`;
                }
                storesHtml += `
                <a href="${info.url}" target="_blank" class="ci-consensus-store" style="display:flex;justify-content:space-between;align-items:center;width:100%;text-decoration:none;color:inherit;padding:2px 0;">
                    <span class="ci-dim-text">${label}</span>
                    <span style="text-align: right;">${scoreHtml}</span>
                </a>`;
            }

            return `
            <div id="ci-widget-consensus" class="ci-stat-row" style="flex-direction: column; align-items: stretch; gap: 4px;">
                <div class="ci-label-group" style="margin-bottom: 4px; justify-content: center;">${logoHtml}${userSettings.showTitles ? 'Global Consensus' : 'Global Consensus'}</div>
                ${aggregatedScoreHtml}
                <div class="ci-consensus-list" style="display: flex; flex-direction: column; gap: 2px; font-size: calc(var(--ci-font-size) - 1px);">
                    ${storesHtml}
                </div>
            </div>`;
        } catch (err) {
            Logger.error('Backloggd Integration', "Consensus render error:", err);
            return '';
        }
    }

    /* --- [SEC-11] INTEGRATION: IGDB & STORE ICONS --- */
    function formatRelativeReleaseAge(timestamp) {
        if (!timestamp || typeof timestamp !== 'number') return null;

        const releaseDate = new Date(timestamp * 1000);
        const now = new Date();

        const yearStr = releaseDate.getFullYear();

        const diffMs = now - releaseDate;
        const isPast = diffMs >= 0;
        const absMs = Math.abs(diffMs);

        const diffSec = Math.floor(absMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHours = Math.floor(diffMin / 60);
        const diffDays = Math.floor(diffHours / 24);
        const diffMonths = Math.floor(diffDays / 30.4375);
        const diffYears = Math.floor(diffDays / 365.25);

        let ageStr = '';
        if (diffYears >= 1) {
            ageStr = `${diffYears} ${diffYears === 1 ? 'year' : 'years'}`;
        } else if (diffMonths >= 1) {
            ageStr = `${diffMonths} ${diffMonths === 1 ? 'month' : 'months'}`;
        } else {
            ageStr = `${diffDays} ${diffDays === 1 ? 'day' : 'days'}`;
        }

        const tagStr = isPast ? `${ageStr} ago` : `in ${ageStr}`;
        return `${yearStr} (${tagStr})`;
    }

    function renderIGDBHTML(data, originalTitle) {
        const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAAAM1BMVEVHcEz////////////////////////////////////////////////////////////////P0YphAAAAEHRSTlMAz6hOgLeQAxfzJQ08YuJzwlpypgAAA+RJREFUeJztWYuS4ygMNGCe5pH//9qVAGNwzMbJzub2qtSZ1EwBRk0jJOFZFgKBQCAQCAQCgUAgEAgEAuGfwWa+Cf1kXwf5TfhnAurxRVjx7xHYgABT6zfA40wBbhb997F4NlMACHwD1wT0f02AFCAFBgU2Bxjj9eZ8CEEIt+murcFsY3Q3zvWdNwgMCgjJGFPdY0YoFi0gMh6c7ocVSJ58zzgw1vWtvqdwQ4FgH/2GbB6C1xFGuTDdsAamxGFmHSNvXLvdvaHASGALbIzkLJS1hnhqP8yMBIDCepB7VwHd7Nu64iiuCTys2mc4E4BnPlbAF/uRpxBWCT0x1dVkApErpbi0daE9AZlzjyrPq+YhbypgSp5msMGQSUxgbZk6E+AGmjcjZGHgDwIoO2Yfn7t424M3FRBZZ9Z214j2ZyEAE+PittV2dnYC3XQvCMwU2NRpB5cmpW4EOqmifyKwJXtjC2YKONatq+Rz/I4KFIg8NB0ElMP602UnfumEMwU8GrEhm3dChPJxBwHZCDienW3bCTwYR8h46xjOFBC26aoTixWrvlCg7JY0jUB3PvnLQDRTIBNghcDaIp+6JJD7rwlIccTpP1DgBQF1PPYciNKHp6D4AI7XOmE+OhNoPqDN2QdkrYLZeJA+OQVl1pxjVztT4OkUpCq7UUNueU8BzTv6eArDhICexoFFZxmZ+0iBmnPl/vQyI2DmkbDsI9vvg2/mgnK6H1JgvaGhNDj7gMN7tRPcdgJUAkZvCJe34FMFajIo2TApZk8EajYsg66y4apKqvzQB2DRqU4OBVk9h9W9Sj1g6/fxXA/YjNoX9kjwdkVk0qnwiKoLxcNZn1ZEIFrru6uAPGrCmuzrUqTo0+zRzv2sJsz+0PruVMXsVBVvgu9VcVd6dlUx48n1hXlfFWPJ7Lq+T+8FAu8F3gxtR+mvl3643oZ7wXhn+JOb0WjmQ9DdkBQgBf7XCmBFshWML59ro253hrcJzBXQaAzimfcC7gUhpQQZFsG7DwASL/ThWxThPcY/YHXJ5qYCGs2CzZDAHFwvIKbjjaAkWPu4QO7CMRj+JQdWawpI5vT+5oUCYBgXC2bRaLF4Ze4GMp+cjNQKTHYiv1HAQ8YBw4zFK6v7dLg6nlU/kO9gAFY4X1MBIimAjakCkcXnR2NZAYhZttZll9P4UxwO/bL4psm+kp0lFAXj04Q4n335/4JKt9etjpr5uO6G6Dwu/8LtzKJKNugyUQBFLjqh4R9IvO1CfyZypUBiZYfOrxx/EjuPq/8Zwb0rF/43AslP8Ngumr9g+bD1TWMEAoFAIBAIBAKBQCAQCITf4xdiTYJGDDawbAAAAABJRU5ErkJggg==" alt="IGDB" style="width: 18px !important; height: 18px !important; object-fit: contain; filter: brightness(0) saturate(100%) invert(80%) sepia(20%) saturate(600%) hue-rotate(174deg);" />
            </span>` : '';

        if (data === 'no_credentials') {
            return `
                <div id="ci-widget-igdb" class="ci-stat-row ci-centered">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'IGDB' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 1.5px);">Missing Credentials (Settings)</span></div>
                </div>`;
        }

        if (!data || data === 'error') {
            return `
                <div id="ci-widget-igdb" class="ci-stat-row ci-centered">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'IGDB' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </div>`;
        }

        let statusLabel = 'Unknown';
        let statusColor = 'ci-dim-text';

        let rawVal = null;
        if (data.game_status) {
            if (typeof data.game_status === 'object') {
                rawVal = data.game_status.status || data.game_status.name || data.game_status.id;
            } else {
                rawVal = data.game_status;
            }
        }
        if (rawVal === null || rawVal === undefined) {
            rawVal = data.status;
        }

        const strVal = String(rawVal !== null && rawVal !== undefined ? rawVal : '').toLowerCase().trim();

        if (rawVal === null || rawVal === undefined || strVal === '' || strVal === 'null' || strVal === 'undefined' || strVal === '0' || strVal === 'released' || strVal.includes('full release') || strVal.includes('released')) {
            statusLabel = 'Full Release';
            statusColor = 'ci-color-green';
        } else if (strVal === '2' || strVal === 'alpha' || strVal.includes('alpha')) {
            statusLabel = 'Alpha';
            statusColor = 'ci-color-yellow';
        } else if (strVal === '3' || strVal === 'beta' || strVal.includes('beta')) {
            statusLabel = 'Beta';
            statusColor = 'ci-color-yellow';
        } else if (strVal === '4' || strVal === 'early_access' || strVal.includes('early access')) {
            statusLabel = 'Early Access';
            statusColor = 'ci-color-pale-green';
        } else if (strVal === '5' || strVal === 'offline' || strVal.includes('offline')) {
            statusLabel = 'Offline';
            statusColor = 'ci-color-red';
        } else if (strVal === '6' || strVal === 'cancelled' || strVal.includes('cancelled') || strVal.includes('canceled')) {
            statusLabel = 'Cancelled';
            statusColor = 'ci-color-red';
        } else if (strVal === '7' || strVal === 'rumored' || strVal.includes('rumor')) {
            statusLabel = 'Rumored';
            statusColor = 'ci-color-yellow';
        } else if (strVal === '8' || strVal === 'delisted' || strVal.includes('delist')) {
            statusLabel = 'Delisted';
            statusColor = 'ci-color-orange';
        } else if (rawVal !== null && rawVal !== undefined && rawVal !== '') {
            statusLabel = String(rawVal).charAt(0).toUpperCase() + String(rawVal).slice(1);
            statusColor = 'ci-color-green';
        }

        let isFuture = false;
        let releaseDateStr = '';
        if (data.first_release_date) {
            const nowSeconds = Math.floor(Date.now() / 1000);
            if (data.first_release_date > nowSeconds) {
                isFuture = true;
                const d = new Date(data.first_release_date * 1000);
                const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                const m = months[d.getUTCMonth()];
                const day = d.getUTCDate();
                const y = d.getUTCFullYear();
                releaseDateStr = `${m}/${day}/${y}`;
            }
        }

        if (isFuture) {
            if (releaseDateStr) {
                statusLabel = `${releaseDateStr} Upcoming`;
            } else {
                statusLabel = `Upcoming`;
            }
            statusColor = 'ci-color-yellow';
        }

        const statusInfo = { label: statusLabel, color: statusColor };

        const stores = [];
        const seenUrls = new Set();
        const seenStoreNames = new Set();

        const addStore = (name, url) => {
            if (url && !seenUrls.has(url) && !seenStoreNames.has(name)) {
                seenUrls.add(url);
                seenStoreNames.add(name);
                stores.push({ name, url });
            }
        };

        const processStoreItem = (item) => {
            if (!item) return;
            const url = item.url || '';
            const type = item.type;
            const source = item.external_game_source || item.category;

            if (/nintendo\.com/i.test(url) || /nintendo/i.test(url)) {
                addStore('Nintendo', url);
                return;
            }
            if (/playstation\.com/i.test(url) || source === 36) {
                addStore('Playstation', url);
                return;
            }
            if (/xbox\.com/i.test(url) || source === 31 || source === 54) {
                addStore('Xbox', url);
                return;
            }
            if (/steampowered\.com/i.test(url) || source === 1 || type === 13) {
                addStore('Steam', url);
                return;
            }
            if (/epicgames\.com/i.test(url) || source === 26 || type === 16) {
                addStore('Epic', url);
                return;
            }
            if (/gog\.com/i.test(url) || source === 5 || type === 17) {
                addStore('GOG', url);
                return;
            }
            if (type === 10 || /apps\.apple\.com.*iphone|itunes\.apple\.com.*iphone/i.test(url)) {
                addStore('App Store (iPhone)', url);
                return;
            }
            if (type === 11 || /apps\.apple\.com.*ipad|itunes\.apple\.com.*ipad/i.test(url)) {
                addStore('App Store (iPad)', url);
                return;
            }
            if (type === 12 || source === 15 || /play\.google\.com/i.test(url)) {
                addStore('Google Play', url);
                const appIdMatch = url.match(/id=([a-zA-Z0-9._]+)/);
                if (appIdMatch && appIdMatch[1]) {
                    pageCache.googlePlayAppId = appIdMatch[1];
                    pageCache.googlePlayUrl = url;
                }
                return;
            }
            if (source === 13 || /apps\.apple\.com|itunes\.apple\.com/i.test(url)) {
                addStore('App Store', url);
                return;
            }
            if (source === 11 || /microsoft\.com/i.test(url)) {
                addStore('Xbox', url);
                return;
            }
            if (type === 15 || source === 30 || /itch\.io/i.test(url)) {
                addStore('itch.io', url);
                return;
            }

            if (source === 28 || /oculus\.com/i.test(url)) {
                addStore('Meta Store', url);
                return;
            }
            if (source === 32 || /kartridge\.com/i.test(url)) {
                addStore('Kartridge', url);
                return;
            }
            if (source === 55 || /gamejolt\.com/i.test(url)) {
                addStore('GameJolt', url);
                return;
            }
        };

        if (data.external_games && Array.isArray(data.external_games)) {
            data.external_games.forEach(processStoreItem);
        }

        if (data.websites && Array.isArray(data.websites)) {
            data.websites.forEach(processStoreItem);
        }

        const STORE_PRIORITY = [
            'Steam', 'GOG', 'Epic', 'Playstation', 'Xbox', 'Nintendo',
            'Meta Store', 'itch.io', 'App Store', 'App Store (iPhone)',
            'App Store (iPad)', 'Google Play', 'Kartridge', 'GameJolt'
        ];

        stores.sort((a, b) => {
            const idxA = STORE_PRIORITY.indexOf(a.name);
            const idxB = STORE_PRIORITY.indexOf(b.name);
            const posA = idxA !== -1 ? idxA : 999;
            const posB = idxB !== -1 ? idxB : 999;
            if (posA !== posB) return posA - posB;
            return a.name.localeCompare(b.name);
        });

        const STORE_ICONS = {
            'Steam': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><g transform="translate(-6987 -5911)"><rect width="31" height="31" rx="4" transform="translate(6987 5911)" fill="#171a21"/><g transform="translate(6993 5902.5)"><path d="M18.5,21.842A1.851,1.851,0,1,1,16.653,20,1.851,1.851,0,0,1,18.5,21.842Zm-.746,3.116-2.241,1.91a2.952,2.952,0,0,1-5.795,1.117l-5.54-1.873a2.6,2.6,0,1,1,.965-2.653L10.5,25.268a2.95,2.95,0,0,1,2.037-.874l.8-2.428c0-.048-.007-.1-.007-.144a3.335,3.335,0,1,1,4.428,3.136Zm-13.511-1.8a1.82,1.82,0,1,0-1.061,2.621l-.868-.293A1.431,1.431,0,0,1,3.67,22.965Zm9.817-1.325a2.59,2.59,0,1,0,2.59-2.581,2.59,2.59,0,0,0-2.59,2.581Zm.051,5.757a1.968,1.968,0,0,0-1.972-1.964,1.992,1.992,0,0,0-.443.052l1.1.372a1.431,1.431,0,0,1-1.356,2.521l-1.188-.4a1.973,1.973,0,0,0,3.856-.579Z" fill="#fff" transform="translate(0 0)"/></g></g></svg>`,
            'Epic': `<svg width="24" height="24" viewBox="0 0 31 31" version="1.1" id="svg22" xmlns="http://www.w3.org/2000/svg" style="display: block; border-radius: 4px;"><defs id="defs2"><clipPath id="clipPath1"><path d="M0-1054.516H30.754v26.669H0Z" transform="translate(0 1054.516)" fill="#fff" id="path1" /></clipPath><clipPath id="clipPath2"><path d="M0-1054.516H26.561v23.341H0Z" transform="translate(0 1054.516)" id="path2" /></clipPath></defs><g transform="translate(-6880 -5989)" id="g22"><rect width="31" height="31" rx="4" transform="translate(6880 5989)" fill="#2f2d2e" id="rect2" /><g transform="translate(6880.246 5991.713)" id="g12"><g id="g11"><g clip-path="url(#clipPath1)" id="g10"><g transform="translate(7.125 3.843)" id="g3"><path d="M-573.315,0h-13.574c-1.1,0-1.506.4-1.506,1.487V14.6a3.291,3.291,0,0,0,.016.343,1.131,1.131,0,0,0,.253.729c.021.026.25.194.25.194.122.06.206.1.345.158l6.683,2.765A1.541,1.541,0,0,0-580.1,19h0a1.54,1.54,0,0,0,.744-.213l6.683-2.765c.138-.055.222-.1.345-.158,0,0,.228-.168.25-.194a1.131,1.131,0,0,0,.253-.729,3.36,3.36,0,0,0,.016-.343V1.487c0-1.086-.4-1.487-1.5-1.487" transform="translate(588.395 0)" fill="#fff" fill-rule="evenodd" id="path3" /></g><g transform="translate(9.546 15.388)" id="g4"><path d="M-447.036-63.143v.063l-.006.03-.009.03-.006.028-.009.03-.013.028-.012.024-.013.027-.015.024-.015.024-.018.024-.015.024-.018.021-.021.021-.018.018-.024.021-.021.018-.024.018-.024.015-.024.018-.028.015-.028.012-.028.015-.03.012-.03.012-.03.009-.03.009-.028.009-.03.006-.028.006-.028.006-.03.006h-.439l-.03-.006h-.03l-.03-.006-.03-.006-.03-.006-.03-.006-.03-.009-.028-.006-.03-.009-.03-.009-.028-.012-.03-.009-.028-.009-.03-.012-.028-.012-.028-.012-.028-.015-.028-.012-.028-.015-.024-.015-.028-.015-.024-.015-.024-.015-.024-.018-.024-.018-.024-.018-.024-.018-.021-.018-.024-.021.019-.024.021-.021.019-.024.021-.024.019-.021.018-.024.021-.024.018-.021.021-.024.018-.021.021-.024.018-.024.019-.021.021-.024.019-.024.021-.021.019-.024.024.018.028.018.024.018.028.018.024.015.028.018.024.015.028.012.024.015.028.012.028.012.028.012.028.009.028.012.03.009.03.009.028.009.03.006.03.006.03.006h.034l.03.006h.165l.03-.006.028-.006.028-.006.024-.009.021-.012.024-.018.018-.021.013-.024.009-.027V-63.2l-.013-.03-.015-.021-.021-.018-.024-.018-.024-.012-.028-.012-.03-.012-.037-.015-.021-.006-.024-.006-.028-.009-.028-.006-.03-.009-.03-.006-.034-.009-.03-.006-.034-.009-.03-.006-.03-.009-.03-.006-.03-.009-.028-.009-.03-.006-.028-.009-.028-.009-.028-.009-.034-.012-.03-.012-.03-.012-.03-.012-.028-.015-.03-.015-.024-.015-.028-.015-.024-.018-.024-.015-.021-.018-.021-.021-.021-.021-.019-.021-.018-.021-.015-.021-.015-.024-.015-.027-.013-.021-.009-.024-.009-.028-.009-.024-.006-.03-.006-.028v-.252l.006-.027.006-.028.009-.028.006-.027.013-.028.013-.027.013-.027.015-.028.015-.027.018-.024.019-.024.021-.024.021-.021.021-.024.024-.021.021-.015.024-.018.024-.018.024-.015.028-.015.028-.012.028-.015.028-.012.03-.009.03-.012.028-.009.024-.006.028-.006.028-.006.03-.006.028-.006h.384l.03.006h.034l.03.006.028.006.03.006.03.006.028.006.03.009.028.009.028.006.03.012.028.009.028.012.028.012.03.012.028.015.024.012.028.015.028.015.024.015.028.018.024.015.024.018.024.018.024.018-.018.024-.015.024-.019.024-.019.024-.018.027-.015.024-.019.024-.019.024-.015.024-.019.024-.019.024-.015.024-.018.028-.019.024-.018.024-.015.024-.018.024-.024-.018-.028-.015-.024-.015-.025-.018-.028-.012-.025-.015-.028-.012-.024-.012-.028-.012-.024-.012-.028-.009-.024-.012-.034-.009-.03-.009-.03-.009-.03-.006-.03-.006-.03-.006h-.155l-.034.006-.03.006-.028.006-.024.012-.021.012-.028.024-.019.028-.013.028v.076l.015.033.013.018.021.021.028.015.024.015.03.012.034.012.036.012.024.006.024.009.028.006.028.009.03.006.034.009.034.009.034.009.034.006.03.009.034.009.03.006.03.009.03.009.028.009.03.009.028.009.028.009.034.012.03.015.03.012.03.015.028.015.028.015.024.015.024.018.024.015.024.021.024.021.021.024.021.021.018.024.019.027.015.024.015.028.012.024.009.027.009.028.006.028.006.03.006.03v.136Zm-2.141.6h-1.747v-2.2h1.763v.5h-1.18v.357h1.061v.468h-1.061v.375h1.2v.5Zm-2.23,0h-.558v-1.3l-.015.024-.018.028-.015.024-.018.024-.015.027-.019.024-.015.024-.015.028-.018.024-.015.024-.019.024-.015.028-.019.024-.015.024-.015.028-.019.024-.015.024-.019.027-.015.024-.019.024-.015.028-.015.024-.019.024-.015.028-.019.024-.015.024-.019.024-.015.027-.015.024-.019.024-.015.028-.019.024-.015.024-.018.028-.015.024h-.013l-.019-.028-.015-.024-.018-.028-.015-.024-.018-.027-.015-.024-.018-.028-.015-.024-.019-.027-.015-.024-.019-.028-.015-.024-.019-.028-.015-.024-.018-.028-.015-.024-.018-.028-.019-.024-.015-.028-.018-.024-.015-.028-.018-.024-.015-.028-.018-.024-.015-.028-.019-.024-.015-.028-.019-.024-.015-.027-.019-.024-.015-.028-.018-.024-.015-.028-.018-.024v1.3h-.58v-2.2h.624l.015.024.015.027.018.024.015.028.015.024.015.028.015.024.018.028.015.024.015.024.015.027.015.024.018.027.015.024.015.027.015.024.019.024.015.027.015.024.015.028.015.024.019.027.015.024.015.027.015.024.015.024.019.028.015.024.015.028.015.024.015.028.019.024.015.027.015.024.015-.024.015-.027.018-.024.015-.028.015-.024.015-.028.019-.024.015-.028.015-.024.015-.024.019-.027.015-.024.015-.027.015-.024.019-.028.015-.024.015-.027.015-.024.015-.024.018-.027.015-.024.015-.027.015-.024.019-.027.015-.024.015-.024.015-.028.018-.024.015-.028.015-.024.015-.028.019-.024.015-.027.015-.024h.624v2.2Zm-3.538-.907-.009-.028-.012-.03-.013-.028-.009-.028-.013-.028-.012-.03-.009-.028-.012-.028-.012-.027-.009-.028-.012-.03-.009-.028-.013-.028-.013-.028-.009-.028-.013-.03-.013-.028-.009-.027-.013-.028-.012-.03-.009-.028-.013-.028-.012.028-.009.028-.012.03-.013.028-.009.027-.013.028-.013.03-.012.028-.009.028-.012.028-.013.028-.009.03-.013.028-.013.027-.009.028-.013.028-.012.03-.013.028-.009.028-.013.028-.013.03-.009.028-.012.028h.516Zm.958.907h-.6l-.012-.028-.009-.028-.013-.028-.012-.03-.009-.027-.012-.027-.013-.028-.009-.028-.013-.028-.013-.028-.009-.028-.012-.03-.013-.028-.009-.028-.013-.028h-.875l-.012.028-.009.028-.013.028-.012.03-.009.028-.012.028-.013.028-.009.028-.013.028-.013.027-.009.027-.012.03-.013.028-.009.028-.013.028h-.616l.013-.028.013-.028.012-.028.013-.03.009-.027.013-.027.013-.028.012-.028.013-.028.013-.03.012-.028.012-.027.009-.028.012-.028.012-.028.013-.03.013-.028.013-.028.012-.027.013-.028.009-.028.012-.03.013-.027.013-.028.012-.028.013-.028.013-.028.012-.03.009-.027.012-.028.013-.028.013-.028.013-.028.012-.03.013-.028.013-.028.009-.028.013-.027.012-.028.013-.03.013-.028.012-.028.013-.028.013-.027.009-.028.013-.027.013-.03.012-.027.013-.028.013-.027.012-.027.013-.028.009-.03.013-.027.013-.028.012-.028.013-.028.013-.028.013-.03.012-.027.009-.028.013-.028.013-.028.013-.028.012-.03.012-.028.013-.028.013-.028.009-.027.013-.028.012-.03.013-.027.013-.028.012-.028.013-.028.013-.027.009-.03.013-.028.013-.028.012-.028h.565l.013.028.012.028.013.028.013.03.009.027.013.028.012.028.013.028.013.027.013.03.012.028.013.027.009.028.013.028.013.028.012.03.012.028.013.028.013.028.012.028.009.027.013.03.012.028.013.028.013.028.012.028.013.027.013.03.009.028.012.027.013.027.013.028.012.027.013.03.013.027.012.028.009.027.012.028.013.028.013.028.012.03.013.028.013.027.012.028.009.028.013.028.013.03.012.028.013.028.013.028.012.028.013.027.009.03.012.028.013.028.013.028.012.028.012.027.013.03.013.028.009.028.013.027.012.028.013.028.013.03.013.028.012.028.013.028.009.027.013.028.012.03.013.028.012.028.013.028.013.027.012.027.009.03.012.028.012.028.013.028Zm-2.676-.281-.024.018-.021.015-.025.018-.024.015-.024.018-.025.015-.024.015-.028.015-.028.015-.028.015-.028.012-.028.015-.03.012-.028.012-.03.012-.028.012-.028.009-.028.009-.028.009-.03.009-.028.009-.03.006-.028.006-.03.006-.03.006h-.479l-.03-.006-.03-.006-.028-.006-.03-.006-.028-.009-.03-.006-.028-.009-.028-.012-.028-.009-.03-.012-.028-.012-.028-.012-.028-.012-.028-.015-.024-.015-.028-.015-.024-.015-.024-.015-.025-.018-.024-.018-.024-.018-.021-.018-.021-.018-.021-.021-.021-.018-.021-.021-.021-.021-.019-.021-.018-.024-.019-.021-.015-.024-.018-.024-.015-.024-.015-.024-.015-.028-.015-.024-.012-.028-.013-.028-.012-.028-.013-.027-.009-.024-.013-.028-.006-.028-.009-.027-.006-.03-.009-.028-.006-.03v-.028l-.006-.03V-63.8l.006-.03v-.03l.006-.028.009-.03.006-.03.009-.028.009-.03.009-.028.012-.03.013-.027.013-.028.012-.028.012-.028.015-.028.015-.024.015-.024.015-.024.015-.024.018-.024.019-.024.018-.024.019-.021.021-.021.019-.021.021-.021.021-.021.021-.018.024-.021.021-.018.024-.018.024-.015.024-.018.024-.015.024-.015.028-.015.028-.015.028-.015.028-.012.028-.012.03-.015.024-.009.03-.009.028-.012.028-.006.028-.009.03-.006.028-.009.03-.006h.03l.03-.006h.381l.034.006h.028l.03.006.03.006.028.006.028.006.028.006.028.009.028.006.024.009.028.009.028.012.028.012.028.012.028.015.028.012.024.015.028.015.024.015.028.015.024.018.024.015.024.018.024.018.024.021.024.018-.019.024-.021.021-.019.024-.021.024-.019.024-.018.021-.021.024-.018.024-.019.021-.021.024-.019.024-.021.024-.019.021-.018.024-.021.024-.018.024-.021.021-.018.024-.024-.018-.024-.021-.024-.015-.024-.018-.024-.015-.024-.015-.024-.015-.028-.015-.025-.012-.024-.012-.024-.009-.028-.009-.028-.009-.028-.006-.03-.006-.03-.006h-.22l-.03.006-.028.006-.028.009-.028.009-.028.012-.028.012-.024.015-.024.015-.025.015-.021.018-.021.018-.021.018-.019.021-.021.021-.019.024-.015.021-.015.024-.015.028-.015.024-.013.028-.009.028-.013.028-.009.03-.006.03-.006.027-.006.033v.219l.006.027.006.028.006.027.009.028.009.024.013.03.013.028.015.028.015.024.015.024.018.024.019.021.021.021.019.021.021.018.025.018.024.018.024.015.025.015.028.012.028.012.028.012.03.009.03.009.03.006.03.006h.233l.03-.006.03-.006.03-.009.028-.006.028-.012.024-.012.028-.012.021-.012.036-.016v-.275h-.446v-.439h1.006v.981Z" transform="translate(458.787 64.777)" fill="#fff" id="path4"/></g><g transform="translate(9.572 6.366)"><path d="M-42.676-157.161h1.322v-1.011h-1.322v-2.06H-41.3v-1.009h-2.5v7.283h2.518v-1.009h-1.394Z" transform="translate(43.8 161.241)" fill="#fff"/></g><g transform="translate(17.97 6.296)"><path d="M-82.966-167.993v1.644c0,.292-.136.426-.419.426h-.21a.373.373,0,0,1-.43-.426v-4.6c0-.292.136-.426.43-.426h.189a.37.37,0,0,1,.42.426v1.427h1.1v-1.488a1.183,1.183,0,0,0-.339-1.01,1.183,1.183,0,0,0-1.014-.328h-.546a1.2,1.2,0,0,0-1.021.334,1.2,1.2,0,0,0-.343,1.018v4.7a1.2,1.2,0,0,0,.343,1.018,1.2,1.2,0,0,0,1.021.334h.556a1.2,1.2,0,0,0,1.021-.334,1.2,1.2,0,0,0,.343-1.018v-1.695Z" transform="translate(85.158 172.361)" fill="#fff"/></g><path d="M634.658-795.5h1.123v-7.283h-1.123Z" transform="translate(-618.393 809.152)" fill="#fff"/><g transform="translate(12.633 6.351)"><path d="M-76.18-124.694c0,.292-.136.426-.419.426h-.462v-2.684h.462c.284,0,.419.136.419.426Zm-.242-3.236h-1.762v7.283h1.123v-2.643h.64a1.2,1.2,0,0,0,1.021-.334,1.2,1.2,0,0,0,.343-1.018v-1.936A1.2,1.2,0,0,0-75.4-127.6a1.2,1.2,0,0,0-1.021-.334" transform="translate(78.184 127.943)" fill="#fff"/></g><g transform="translate(12.221 20.235)"><path d="M0,0H6.422L3.146,1.07Z" fill="#fff" fill-rule="evenodd"/></g></g></g></g><g transform="translate(6882.349 5993.462)" id="g21"><g id="g20"><g clip-path="url(#clipPath2)" id="g19"><g transform="translate(6.154 3.363)" id="g13"><path d="M-575.371,0h-11.723c-.95,0-1.3.351-1.3,1.3v11.47a2.978,2.978,0,0,0,.014.3,1,1,0,0,0,.219.638c.019.022.216.169.216.169.106.052.178.089.3.138l5.773,2.418a1.317,1.317,0,0,0,.643.186h0a1.317,1.317,0,0,0,.643-.186l5.773-2.418c.12-.048.192-.089.3-.138,0,0,.2-.146.216-.169a1,1,0,0,0,.219-.638,2.96,2.96,0,0,0,.014-.3V1.3c0-.951-.351-1.3-1.3-1.3" transform="translate(588.394 0)" fill="#2f2d2e" fill-rule="evenodd" id="path12" /></g><g transform="translate(8.241 13.452)" id="g14"><path d="M-448.639-63.35v.056l-.005.027-.008.027-.005.024-.008.027-.011.024-.011.021-.011.024-.013.021-.013.021-.016.021-.013.021-.016.019-.019.019-.016.016-.021.019-.019.016-.021.016-.021.013-.021.016-.024.013-.024.011-.023.013-.027.011-.026.011-.027.008-.026.008-.024.008-.026.005-.024.005-.023.005-.027.005h-.379l-.027-.005h-.026l-.027-.005-.026-.005-.026-.005-.026-.005-.027-.008-.024-.005-.026-.008-.027-.008-.024-.011-.026-.008-.024-.008-.027-.011-.024-.011-.023-.011-.024-.013-.024-.011-.024-.013-.021-.013-.024-.013-.021-.013-.021-.013-.021-.016-.021-.016-.021-.016-.021-.016-.019-.016-.021-.019.016-.021.019-.019.016-.021.019-.021.016-.019.016-.021.019-.021.016-.019.019-.021.016-.019.019-.021.016-.021.016-.019.019-.021.016-.021.019-.019.016-.021.021.016.024.016.021.016.024.016.021.013.024.016.021.013.024.011.021.013.024.011.024.011.023.011.024.008.024.011.026.008.027.008.023.008.027.005.026.005.026.005h.029l.027.005h.142l.027-.005.023-.005.024-.005.021-.008.019-.011.021-.016.016-.019.011-.021.008-.024V-63.4l-.011-.027-.013-.019-.019-.016-.021-.016-.021-.011-.023-.011-.027-.011-.031-.013-.019-.005-.021-.005-.024-.008-.024-.005-.026-.008-.027-.005-.029-.008-.027-.005-.029-.008-.026-.005-.027-.008-.026-.005-.027-.008-.024-.008-.026-.005-.024-.008-.023-.008-.024-.008-.029-.011-.026-.011-.027-.011-.027-.011-.023-.013-.027-.013-.021-.013-.024-.013-.021-.016-.021-.013-.019-.016-.019-.019-.019-.019-.016-.019-.016-.019-.013-.019-.013-.021-.013-.024-.011-.019-.008-.021-.008-.024-.008-.021-.005-.027-.005-.024v-.221l.005-.024.005-.024.008-.024.005-.024.011-.024.011-.024.011-.024.013-.024.013-.024.016-.021.016-.021.019-.021.019-.019.019-.021.021-.019.019-.013.021-.016.021-.016.021-.013.024-.013.024-.011.023-.013.024-.011.026-.008.026-.011.024-.008.021-.005.024-.005.024-.005.026-.005.024-.005h.33l.027.005h.029l.027.005.024.005.026.005.026.005.024.005.027.008.023.008.024.005.027.011.024.008.023.011.024.011.027.011.023.013.021.011.024.013.024.013.021.013.024.016.021.013.021.016.021.016.021.016-.016.021-.013.021-.016.021-.016.021-.016.024-.013.021-.016.021-.016.021-.013.021-.016.021-.016.021-.013.021-.016.024-.016.021-.016.021-.013.021-.016.021-.021-.016-.023-.013-.021-.013-.021-.016-.024-.011-.021-.013-.023-.011-.021-.011-.024-.011-.021-.011-.023-.008-.021-.011-.029-.008-.026-.008-.026-.008-.027-.005-.026-.005-.026-.005h-.134l-.029.005-.027.005-.023.005-.021.011-.019.011-.024.021-.016.024-.011.024v.067l.013.029.011.016.019.019.024.013.021.013.026.011.029.011.031.011.021.005.021.008.024.005.023.008.027.005.029.008.029.008.029.008.029.005.027.008.029.008.027.005.026.008.026.008.023.008.027.008.024.008.023.008.029.011.026.013.026.011.027.013.024.013.024.013.021.013.021.016.021.013.021.019.021.019.019.021.019.019.016.021.016.024.013.021.013.024.011.021.008.024.008.024.005.024.005.027.005.027v.12Zm-1.847.529H-452v-1.926h1.523v.437h-1.02v.315h.917v.41h-.917v.328h1.033v.436Zm-1.925,0h-.482V-63.96l-.013.021-.016.024-.013.021-.016.021-.013.024-.016.021-.013.021-.013.024-.016.021-.013.021-.016.021-.013.024-.016.021-.013.021-.013.024-.016.021-.013.021-.016.024-.013.021-.016.021-.013.024-.013.021-.016.021-.013.024-.016.021-.013.021-.016.021-.013.024-.013.021-.016.021-.013.024-.016.021-.013.021-.016.024-.013.021h-.011l-.016-.024-.013-.021-.016-.024-.013-.021-.016-.024-.013-.021-.016-.024-.013-.021-.016-.024-.013-.021-.016-.024-.013-.021-.016-.024-.013-.021-.016-.024-.013-.021-.016-.024-.016-.021-.013-.024-.016-.021-.013-.024-.016-.021-.013-.024-.016-.021-.013-.024-.016-.021-.013-.024-.016-.021-.013-.024-.016-.021-.013-.024-.016-.021-.013-.024-.016-.021v1.134h-.5v-1.926h.54l.013.021.013.024.016.021.013.024.013.021.013.024.013.021.016.024.013.021.013.021.013.024.013.021.016.024.013.021.013.024.013.021.016.021.013.024.013.021.013.024.013.021.016.024.013.021.013.024.013.021.013.021.016.024.013.021.013.024.013.021.013.024.016.021.013.023.013.021.013-.021.013-.023.016-.021.013-.024.013-.021.013-.024.016-.021.013-.024.013-.021.013-.021.016-.024.013-.021.013-.024.013-.021.016-.024.013-.021.013-.024.013-.021.013-.021.016-.024.013-.021.013-.024.013-.021.016-.024.013-.021.013-.021.013-.024.016-.021.013-.024.013-.021.013-.024.016-.021.013-.024.013-.021h.54v1.926Zm-3.057-.794-.008-.024-.011-.027-.011-.024-.008-.024-.011-.024-.011-.027-.008-.024-.011-.024-.011-.024-.008-.024-.011-.027-.008-.024-.011-.024-.011-.024-.008-.024-.011-.027-.011-.024-.008-.024-.011-.024-.011-.027-.008-.024-.011-.024-.011.024-.008.024-.011.027-.011.024-.008.024-.011.024-.011.027-.011.024-.008.024-.011.024-.011.024-.008.027-.011.024-.011.024-.008.024-.011.024-.011.027-.011.024-.008.024-.011.024-.011.027-.008.024-.011.024h.446Zm.827.794h-.516l-.011-.024-.008-.024-.011-.024-.011-.027-.008-.024-.011-.024-.011-.024-.008-.024-.011-.024-.011-.024-.008-.024-.011-.027-.011-.024-.008-.024-.011-.024h-.756l-.011.024-.008.024-.011.024-.011.027-.008.024-.011.024-.011.024-.008.024-.011.024-.011.024-.008.024-.011.027-.011.024-.008.024-.011.024h-.535l.011-.024.011-.024.011-.024.011-.027.008-.024.011-.024.011-.024.011-.024.011-.024.011-.027.011-.024.011-.024.008-.024.011-.024.011-.024.011-.027.011-.024.011-.024.011-.024.011-.024.008-.024.011-.027.011-.024.011-.024.011-.024.011-.024.011-.024.011-.027.008-.024.011-.024.011-.024.011-.024.011-.024.011-.027.011-.024.011-.024.008-.024.011-.024.011-.024.011-.027.011-.024.011-.024.011-.024.011-.024.008-.024.011-.023.011-.027.011-.024.011-.024.011-.024.011-.024.011-.024.008-.027.011-.024.011-.024.011-.024.011-.024.011-.024.011-.027.011-.024.008-.024.011-.024.011-.024.011-.024.011-.027.011-.024.011-.024.011-.024.008-.024.011-.024.011-.027.011-.024.011-.024.011-.024.011-.024.011-.024.008-.027.011-.024.011-.024.011-.024h.487l.011.024.011.024.011.024.011.027.008.024.011.024.011.024.011.024.011.024.011.027.011.024.011.024.008.024.011.024.011.024.011.027.011.024.011.024.011.024.011.024.008.024.011.027.011.024.011.024.011.024.011.024.011.024.011.027.008.024.011.024.011.024.011.024.011.024.011.027.011.023.011.024.008.024.011.024.011.024.011.024.011.027.011.024.011.024.011.024.008.024.011.024.011.027.011.024.011.024.011.024.011.024.011.024.008-.027.011-.024.011-.024.011-.024.011-.024.011-.024.011-.027.011-.024.008-.024.011-.024.011-.024.011-.024.011-.027.011-.024.011-.024.011-.024.008-.024.011-.024.011-.027.011-.024.011-.024.011-.024.011-.024.011-.024.008-.027.011-.024.011-.024.011-.024Zm-2.307-.246-.021.016-.019.013-.021.016-.021.013-.021.016-.021.013-.021.013-.024.013-.024.013-.023.013-.024.011-.023.013-.026.011-.023.011-.027.011-.023.011-.024.008-.024.008-.024.008-.026.008-.023.008-.027.005-.024.005-.026.005-.027.005h-.413l-.027-.005-.026-.005-.024-.005-.027-.005-.024-.008-.026-.005-.024-.008-.024-.011-.024-.008-.026-.011-.024-.011-.024-.011-.023-.011-.024-.013-.021-.013-.024-.013-.021-.013-.021-.013-.021-.016-.021-.016-.021-.016-.019-.016-.019-.016-.019-.019-.019-.016-.019-.019-.019-.019-.016-.019-.016-.021-.016-.019-.013-.021-.016-.021-.013-.021-.013-.021-.013-.024-.013-.021-.011-.024-.011-.024-.011-.024-.011-.024-.008-.021-.011-.024-.005-.024-.008-.024-.005-.027-.008-.024-.005-.027V-63.6l-.005-.027v-.306l.005-.026v-.027l.005-.024.008-.027.005-.027.008-.024.008-.027.008-.024.011-.027.011-.024.011-.024.011-.024.011-.024.013-.024.013-.021.013-.021.013-.021.013-.021.016-.021.016-.021.016-.021.016-.019.019-.019.016-.019.019-.019.019-.019.019-.016.021-.019.019-.016.021-.016.021-.013.021-.016.021-.013.021-.013.024-.013.024-.013.024-.013.023-.011.024-.011.027-.013.021-.008.026-.008.024-.011.023-.005.023-.008.027-.005.024-.008.026-.005h.026l.027-.005h.329l.029.005h.024l.026.005.027.005.024.005.024.005.024.005.024.008.023.005.021.008.024.008.024.011.024.011.024.011.024.013.023.011.021.013.023.013.021.013.024.013.021.016.021.013.021.016.021.016.021.019.021.016-.016.021-.019.019-.016.021-.019.021-.016.021-.016.019-.019.021-.016.021-.016.019-.019.021-.016.021-.019.021-.016.019-.016.021-.019.021-.016.021-.019.019-.016.021-.021-.016-.021-.019-.021-.013-.021-.016-.021-.013-.021-.013-.021-.013-.024-.013-.021-.011-.021-.011-.021-.008-.024-.008-.023-.008-.024-.005-.026-.005-.027-.005h-.189l-.026.005-.024.005-.024.008-.023.008-.024.011-.024.011-.021.013-.021.013-.021.013-.019.016-.019.016-.016.019-.019.019-.016.021-.013.019-.013.021-.013.024-.013.021-.011.024-.008.024-.011.024-.008.027-.005.027-.005.024-.005.029v.192l.005.024.005.024.005.024.008.024.008.021.011.027.011.024.013.024.013.021.013.021.016.021.016.019.019.019.016.019.019.016.021.016.021.016.021.013.021.013.024.011.023.011.024.011.027.008.026.008.027.005.026.005h.2l.027-.005.027-.005.026-.008.023-.005.024-.011.021-.011.023-.011.019-.011.021-.013v-.241h-.384v-.386h.87v.86Z" transform="translate(458.787 64.777)" fill="#fff" id="path13" /></g><g transform="translate(8.267 5.573)" id="g15"><path d="M-42.83-157.67h1.142v-.883H-42.83v-1.8h1.187v-.883H-43.8v6.373h2.175v-.883H-42.83Z" transform="translate(43.8 161.239)" fill="#fff" id="path14" /></g><g transform="translate(15.522 5.508)" id="g16"><path d="M-83.262-168.537v1.439c0,.255-.118.373-.362.373H-83.8a.325.325,0,0,1-.281-.091.325.325,0,0,1-.091-.282v-4.024a.325.325,0,0,1,.091-.282.325.325,0,0,1,.281-.091h.163c.244,0,.362.119.362.373v1.249h.952v-1.3a1.028,1.028,0,0,0-.287-.883,1.028,1.028,0,0,0-.881-.292h-.471a1.041,1.041,0,0,0-.886.3,1.041,1.041,0,0,0-.292.888v4.115a1.041,1.041,0,0,0,.292.888,1.041,1.041,0,0,0,.886.3h.48a1.041,1.041,0,0,0,.886-.3,1.041,1.041,0,0,0,.292-.888v-1.484Z" transform="translate(85.155 172.363)" fill="#fff" id="path15" /></g><path d="M634.658-796.411h.97v-6.373h-.97Z" transform="translate(-620.611 808.357)" fill="#fff" id="path16" /><g transform="translate(10.909 5.56)" id="g17"><path d="M-76.454-125.095c0,.255-.118.374-.362.374h-.4v-2.349h.4c.244,0,.362.119.362.373Zm-.209-2.832h-1.523v6.373h.968v-2.313h.553a1.041,1.041,0,0,0,.886-.3,1.041,1.041,0,0,0,.292-.888v-1.695a1.041,1.041,0,0,0-.292-.888,1.041,1.041,0,0,0-.886-.3" transform="translate(78.185 127.939)" fill="#fff" id="path17" /></g><g transform="translate(10.555 17.708)" id="g18"><path d="M0,0H5.55L2.717.934Z" fill="#fff" fill-rule="evenodd" id="path18" /></g></g></g></g></svg>`,
            'GOG': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 32 32" style="display: block; border-radius: 4px;"><rect width="32" height="32" rx="4" fill="#702583"/><path d="M9.531 20.317h-3.719c-0.291 0-0.531 0.24-0.531 0.537v2.667c0 0.281 0.24 0.531 0.531 0.531h3.735v1.76h-4.667c-0.744 0-1.359-0.615-1.359-1.375v-4.516c0-0.749 0.615-1.359 1.375-1.359h4.635zM10.88 15.385c0 0.776-0.625 1.401-1.401 1.401h-5.973v-1.803h5.041c0.297 0 0.532-0.235 0.532-0.531v-5.932c0-0.297-0.235-0.537-0.532-0.537h-2.692c-0.303-0.005-0.548 0.235-0.548 0.537v2.692c0 0.308 0.24 0.532 0.532 0.532h2.161v1.801h-3.093c-0.771 0-1.401-0.615-1.401-1.385v-4.588c0-0.761 0.631-1.385 1.401-1.385h4.563c0.771 0 1.395 0.624 1.395 1.385v7.812zM28.479 25.812h-1.76v-5.495h-1.24c-0.291 0-0.531 0.24-0.531 0.537v4.957h-1.776v-5.495h-1.24c-0.292 0-0.531 0.24-0.531 0.537v4.957h-1.776v-5.891c0-0.749 0.615-1.359 1.375-1.359h7.479zM28.495 15.385c0 0.776-0.631 1.401-1.401 1.401h-5.973v-1.803h5.041c0.292 0 0.532-0.235 0.532-0.531v-5.932c0-0.297-0.24-0.537-0.532-0.537h-2.708c-0.297 0-0.532 0.24-0.532 0.537v2.692c0 0.308 0.24 0.532 0.532 0.532h2.161v1.801h-3.084c-0.771 0-1.395-0.615-1.395-1.385v-4.588c0-0.761 0.624-1.385 1.395-1.385h4.573c0.776 0 1.401 0.624 1.401 1.385v7.812zM18.292 6.188h-4.584c-0.776 0-1.391 0.624-1.391 1.385v4.588c0 0.771 0.615 1.385 1.391 1.385h4.584c0.76 0 1.391-0.615 1.391-1.385v-4.588c0-0.761-0.631-1.385-1.391-1.385zM17.896 8.521v2.692c0 0.297-0.24 0.532-0.536 0.532h-2.709c-0.291 0-0.531-0.235-0.531-0.532v-2.683c0-0.291 0.229-0.531 0.531-0.531h2.683c0.307 0 0.531 0.24 0.531 0.531zM16.839 18.563h-4.521c-0.755 0-1.369 0.609-1.369 1.359v4.516c0 0.76 0.615 1.375 1.369 1.375h4.521c0.76 0 1.375-0.615 1.375-1.375v-4.516c0-0.749-0.615-1.359-1.375-1.359zM16.437 20.855v2.667c0 0.291-0.235 0.531-0.531 0.531v-0.011h-2.652c-0.296 0-0.536-0.239-0.536-0.536v-2.651c0-0.292 0.229-0.537 0.536-0.537h2.667c0.292 0 0.532 0.245 0.532 0.537zM31.317 1.469c-0.432-0.448-1.031-0.693-1.651-0.699h-27.333c-1.292-0.005-2.339 1.041-2.333 2.333v25.792c-0.005 1.292 1.041 2.339 2.333 2.333h27.333c1.292 0.005 2.339-1.041 2.333-2.333v-25.792c0-0.635-0.265-1.224-0.683-1.651zM31.317 28.896c0.011 0.911-0.733 1.656-1.651 1.651h-27.333c-0.921 0.016-1.672-0.735-1.667-1.651v-25.792c-0.005-0.911 0.74-1.656 1.651-1.651h27.333c0.917 0 1.656 0.74 1.656 1.651v25.792z" fill="#ffffff"/></svg>`,
            'Xbox': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#107c10"/><path d="M3.418,17.528a10,10,0,0,0,13.167,0c1.564-1.593-3.6-7.257-6.585-9.514C7.015,10.27,1.851,15.934,3.418,17.528Zm9.3-12C14.8,8,18.955,14.122,17.781,16.288a9.994,9.994,0,0,0-.756-13.4.254.254,0,0,0-.068-.035.686.686,0,0,0-.234-.038c-.493,0-1.654.362-4,2.7ZM3.045,2.855a.334.334,0,0,0-.072.035,9.995,9.995,0,0,0-.756,13.391C1.05,14.11,5.2,7.988,7.284,5.522c-2.35-2.344-3.513-2.7-4.005-2.7a.6.6,0,0,0-.234.038h0Zm6.955.1a11.735,11.735,0,0,0-4.371-1.5,2.29,2.29,0,0,0-1.267.283A9.925,9.925,0,0,1,9.987,0H10a9.979,9.979,0,0,1,5.638,1.738,2.267,2.267,0,0,0-1.267-.283A11.771,11.771,0,0,0,10,2.954Z" fill="#fff" transform="translate(6 6)"/></svg>`,
            'Playstation': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#003791"/><path d="M7.487,2.6V17.219L10.75,18.27V6.006c0-.575.253-.959.662-.826.53.151.633.678.633,1.254v4.9c2.034.994,3.635,0,3.635-2.627,0-2.7-.938-3.9-3.7-4.856A39.031,39.031,0,0,0,7.489,2.6h0Zm3.88,13.535,5.247-1.9c.6-.215.688-.521.2-.682a3.528,3.528,0,0,0-1.964.1L11.35,14.9V12.917l.2-.071a12.333,12.333,0,0,1,2.427-.512,10.4,10.4,0,0,1,4.531.551c1.54.5,1.7,1.227,1.313,1.727a3.763,3.763,0,0,1-1.352.863l-7.12,2.589V16.15l.017-.019Zm-9.861-.2C-.077,15.478-.338,14.542.38,14a8.315,8.315,0,0,1,1.8-.876l4.68-1.677v1.927L3.505,14.6c-.587.226-.687.527-.2.688a3.4,3.4,0,0,0,1.952-.1L6.873,14.6v1.728c-.1.024-.213.037-.326.061a10.393,10.393,0,0,1-5.031-.4l-.01-.057Z" fill="#fff" transform="translate(6 6.404)"/></svg>`,
            'Nintendo': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#e60012"/><path d="M11.813,20h3.062A5.147,5.147,0,0,0,20,14.875V5.125A5.148,5.148,0,0,0,14.875,0H11.75a.134.134,0,0,0-.125.125v19.75C11.625,19.938,11.688,20,11.813,20ZM15.625,9a2,2,0,0,1,0,4,1.974,1.974,0,0,1-2-2,1.936,1.936,0,0,1,2-2ZM9.5,0H5.125A5.148,5.148,0,0,0,0,5.125v9.75A5.148,5.148,0,0,0,5.125,20H9.5a.134.134,0,0,0,.125-.124V.125A.133.133,0,0,0,9.5,0ZM8.063,18.376H5.125a3.5,3.5,0,0,1-3.5-3.5V5.125a3.5,3.5,0,0,1,3.5-3.5H8l.063,16.752ZM3.125,6A1.842,1.842,0,0,0,5,7.874,1.842,1.842,0,0,0,6.875,6,1.843,1.843,0,0,0,5,4.124,1.843,1.843,0,0,0,3.125,6Z" fill="#fff" transform="translate(6 6)"/></svg>`,
            'App Store (iPhone)': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#d1d1d1"/><g transform="translate(0.125 6)"><path d="M28.719,74.889c-1.691,2.888-.616,7.272,1.254,9.93.933,1.329,1.878,2.522,3.172,2.522h.074a3.966,3.966,0,0,0,1.472-.386,4.083,4.083,0,0,1,1.744-.407,3.84,3.84,0,0,1,1.66.394,3.562,3.562,0,0,0,1.59.375c1.458-.027,2.353-1.314,3.143-2.449a10.783,10.783,0,0,0,1.377-2.776l.006-.017a.161.161,0,0,0-.087-.2 l-.012,0A4.122,4.122,0,0,1,41.58,78.1a4.228,4.228,0,0,1,2.033-3.54l.016-.01a.161.161,0,0,0,.072-.1.159.159,0,0,0-.025-.123,4.755,4.755,0,0,0-3.721-1.989c-.106-.01-.215-.016-.325-.016A6.568,6.568,0,0,0,37.3,72.9a3.8,3.8,0,0,1-1.119.329,3.7,3.7,0,0,1-1.157-.333,5.678,5.678,0,0,0-2.039-.51h-.052a5.012,5.012,0,0,0-4.209,2.507Z" transform="translate(-20.875 -67.34)" fill="#fff"/><path d="M153.54,0a4.8,4.8,0,0,0-3.165,1.624,4.492,4.492,0,0,0-1.137,3.331.172.172,0,0,0,.157.149c.073.006.148.009.223.009a4.056,4.056,0,0,0,2.988-1.532A4.736,4.736,0,0,0,153.718.153.173.173,0,0,0,153.54,0Z" transform="translate(-134.396)" fill="#fff"/></g></svg>`,
            'App Store (iPad)': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#d1d1d1"/><g transform="translate(0.125 6)"><path d="M28.719,74.889c-1.691,2.888-.616,7.272,1.254,9.93.933,1.329,1.878,2.522,3.172,2.522h.074a3.966,3.966,0,0,0,1.472-.386,4.083,4.083,0,0,1,1.744-.407,3.84,3.84,0,0,1,1.66.394,3.562,3.562,0,0,0,1.59.375c1.458-.027,2.353-1.314,3.143-2.449a10.783,10.783,0,0,0,1.377-2.776l.006-.017a.161.161,0,0,0-.087-.2 l-.012,0A4.122,4.122,0,0,1,41.58,78.1a4.228,4.228,0,0,1,2.033-3.54l.016-.01a.161.161,0,0,0,.072-.1.159.159,0,0,0-.025-.123,4.755,4.755,0,0,0-3.721-1.989c-.106-.01-.215-.016-.325-.016A6.568,6.568,0,0,0,37.3,72.9a3.8,3.8,0,0,1-1.119.329,3.7,3.7,0,0,1-1.157-.333,5.678,5.678,0,0,0-2.039-.51h-.052a5.012,5.012,0,0,0-4.209,2.507Z" transform="translate(-20.875 -67.34)" fill="#fff"/><path d="M153.54,0a4.8,4.8,0,0,0-3.165,1.624,4.492,4.492,0,0,0-1.137,3.331.172.172,0,0,0,.157.149c.073.006.148.009.223.009a4.056,4.056,0,0,0,2.988-1.532A4.736,4.736,0,0,0,153.718.153.173.173,0,0,0,153.54,0Z" transform="translate(-134.396)" fill="#fff"/></g></svg>`,
            'App Store': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#d1d1d1"/><g transform="translate(0.125 6)"><path d="M28.719,74.889c-1.691,2.888-.616,7.272,1.254,9.93.933,1.329,1.878,2.522,3.172,2.522h.074a3.966,3.966,0,0,0,1.472-.386,4.083,4.083,0,0,1,1.744-.407,3.84,3.84,0,0,1,1.66.394,3.562,3.562,0,0,0,1.59.375c1.458-.027,2.353-1.314,3.143-2.449a10.783,10.783,0,0,0,1.377-2.776l.006-.017a.161.161,0,0,0-.087-.2 l-.012,0A4.122,4.122,0,0,1,41.58,78.1a4.228,4.228,0,0,1,2.033-3.54l.016-.01a.161.161,0,0,0,.072-.1.159.159,0,0,0-.025-.123,4.755,4.755,0,0,0-3.721-1.989c-.106-.01-.215-.016-.325-.016A6.568,6.568,0,0,0,37.3,72.9a3.8,3.8,0,0,1-1.119.329,3.7,3.7,0,0,1-1.157-.333,5.678,5.678,0,0,0-2.039-.51h-.052a5.012,5.012,0,0,0-4.209,2.507Z" transform="translate(-20.875 -67.34)" fill="#fff"/><path d="M153.54,0a4.8,4.8,0,0,0-3.165,1.624,4.492,4.492,0,0,0-1.137,3.331.172.172,0,0,0,.157.149c.073.006.148.009.223.009a4.056,4.056,0,0,0,2.988-1.532A4.736,4.736,0,0,0,153.718.153.173.173,0,0,0,153.54,0Z" transform="translate(-134.396)" fill="#fff"/></g></svg>`,
            'Google Play': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#000000"/><g transform="translate(7.605 5.338)"><defs><linearGradient id="lg1" y1="0.5" x2="1" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#63be6b"/><stop offset="0.506" stop-color="#5bbc6a"/><stop offset="1" stop-color="#4ab96a"/></linearGradient><linearGradient id="lg2" y1="0.5" x2="0.999" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#3ec6f2"/><stop offset="1" stop-color="#45afe3"/></linearGradient><linearGradient id="lg3" y1="0.5" x2="1" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#faa51a"/><stop offset="0.387" stop-color="#fab716"/><stop offset="0.741" stop-color="#fac412"/><stop offset="1" stop-color="#fac80f"/></linearGradient><linearGradient id="lg4" y1="0.5" x2="1" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#ec3b50"/><stop offset="1" stop-color="#e7515b"/></linearGradient></defs><path d="M11.03,6,.632.054a.419.419,0,0,0-.421,0A.416.416,0,0,0,0,.42S0,.968.008,1.87L7.582,9.444Z" fill="url(#lg1)"/><path d="M.2,44.4c.013,3.254.051,11.152.067,15.085l7.511-7.511Z" transform="translate(-0.192 -42.53)" fill="url(#lg2)"/><path d="M189.2,145.7l-5.951-3.4-3.452,3.448,3.894,3.894,5.513-3.212a.421.421,0,0,0,.211-.362A.427.427,0,0,0,189.2,145.7Z" transform="translate(-172.222 -136.303)" fill="url(#lg3)"/><path d="M1.7,231.707c.008,1.4.013,2.3.013,2.3a.411.411,0,0,0,.211.362.419.419,0,0,0,.421,0l10.76-6.276L9.211,224.2Z" transform="translate(-1.628 -214.751)" fill="url(#lg4)"/></g></svg>`,
            'itch.io': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#f95e5f"/><g transform="translate(6 7.005)"><path d="M0,3.9V2.912A.6.6,0,0,0,.074,2.84Q1.258,1.454,2.435.066A.16.16,0,0,1,2.6,0a.175.175,0,0,0,.033,0H17.39a.566.566,0,0,0,.059,0,.123.123,0,0,1,.118.053q1.19,1.4,2.383,2.8A.185.185,0,0,1,20,2.98q0,.389,0,.774a1.665,1.665,0,0,1-.009.234A1.588,1.588,0,0,1,19.2,5.167a2.5,2.5,0,0,1-2.256.1,1.62,1.62,0,0,1-.97-1.2l-.026-.152a1.184,1.184,0,0,0-.031.148,1.562,1.562,0,0,1-.826,1.154,2.238,2.238,0,0,1-1.908.131A1.615,1.615,0,0,1,12.07,4.081c-.011-.057-.02-.115-.028-.172-.017.066-.026.131-.039.2a1.59,1.59,0,0,1-.944,1.152,2.434,2.434,0,0,1-1.99.039A1.621,1.621,0,0,1,8,4.064c-.011-.051-.017-.1-.026-.154a1.359,1.359,0,0,0-.031.148,1.557,1.557,0,0,1-.752,1.107,2.207,2.207,0,0,1-1.827.226A1.642,1.642,0,0,1,4.09,3.984l-.007-.039A.237.237,0,0,0,4.07,3.9v.027a1.549,1.549,0,0,1-.822,1.248,2.409,2.409,0,0,1-2.225.092,1.578,1.578,0,0,1-1-1.283A.533.533,0,0,0,0,3.9Z" fill="#fff"/><path d="M89.506,262.394H72.5V251.805a.193.193,0,0,1,.009-.049c.064.008.124.021.181.025a3.718,3.718,0,0,0,.623-.012,2.326,2.326,0,0,0,1.616-.817.556.556,0,0,1,.049-.051l.027.016c.022.023.044.047.064.072a2.131,2.131,0,0,0,.871.649,2.893,2.893,0,0,0,2.014.023,2.012,2.012,0,0,0,.975-.68.5.5,0,0,1,.04-.043c.027.031.051.057.073.084a2.1,2.1,0,0,0,.8.591,2.968,2.968,0,0,0,1.541.191,2.49,2.49,0,0,0,1.647-.852c.013-.016.029-.029.046-.047l.111.123a2.048,2.048,0,0,0,.8.573,2.9,2.9,0,0,0,1.8.094,2.125,2.125,0,0,0,1.2-.749.5.5,0,0,1,.04-.041l.064.072a2.16,2.16,0,0,0,.621.509,3,3,0,0,0,1.627.3.994.994,0,0,0,.164-.025V262.3a.469.469,0,0,0,0,.094Zm-6.639-8.735h-3.65a.119.119,0,0,1-.122-.072,3.008,3.008,0,0,0-.363-.544,1.347,1.347,0,0,0-.67-.454,2.674,2.674,0,0,0-.4-.08,2.4,2.4,0,0,0-.82.031,3.758,3.758,0,0,0-1.521.727,2.451,2.451,0,0,0-.9,1.324c-.391,1.466-.8,2.93-1.209,4.392a1.965,1.965,0,0,0-.055.9A1.423,1.423,0,0,0,74.114,261a2.289,2.289,0,0,0,1.468.033,2.91,2.91,0,0,0,1.212-.712,4.153,4.153,0,0,0,.834-1.142.122.122,0,0,1,.128-.074H84.3a.122.122,0,0,1,.128.074,4.247,4.247,0,0,0,.57.848,3.356,3.356,0,0,0,1.079.848,2.4,2.4,0,0,0,1.623.2,1.471,1.471,0,0,0,1.165-1.051,1.723,1.723,0,0,0,0-.953c-.25-.92-.506-1.838-.761-2.755-.164-.591-.332-1.181-.486-1.772a2.148,2.148,0,0,0-.473-.889,3.511,3.511,0,0,0-1.17-.854,3.09,3.09,0,0,0-.9-.283,3.687,3.687,0,0,0-1.247.051,1.052,1.052,0,0,0-.825.667,3.019,3.019,0,0,0-.1.314.724.724,0,0,0-.032.107Z" transform="translate(-71.011 -244.674)" fill="#fff"/><path d="M322.762,410.492v-1.464H321.6a1.619,1.619,0,0,1,.152-.17c.051-.055.1-.111.156-.164l.15-.16c.051-.055.1-.111.156-.164l.15-.16c.051-.055.1-.109.156-.164l.15-.16c.051-.055.1-.109.156-.164l.15-.16c.051-.055.1-.109.156-.164s.1-.107.15-.158l.15-.16c.051-.055.1-.109.156-.164l.15-.16c.051-.055.1-.109.156-.164l.15-.16c.051-.055.1-.109.156-.164l.15-.16c.051-.055.1-.111.156-.164s.1-.1.158-.164l2.8,2.957c-.088.01-.162,0-.236.006h-.928v1.421c-.006.008-.006.01-.008.01h-.006c-.018,0-.037.006-.053.006H322.79l-.028-.012Z" transform="translate(-314.391 -397.03)" fill="#fff"/></g></svg>`,
            'Meta Store': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><defs><linearGradient id="meta-gradient" x1="62.34" y1="101.45" x2="260.34" y2="91.45" gradientTransform="matrix(1, 0, 0, -1, 0, 192)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0064e1"/><stop offset="0.4" stop-color="#0064e1"/><stop offset="0.83" stop-color="#0073ee"/><stop offset="1" stop-color="#0082fb"/></linearGradient><linearGradient id="meta-gradient-2" x1="41.42" y1="53" x2="41.42" y2="126" gradientTransform="matrix(1, 0, 0, -1, 0, 192)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0082fb"/><stop offset="1" stop-color="#0064e0"/></linearGradient></defs><rect width="31" height="31" rx="4" fill="#f5f5f5"/><g transform="scale(0.0945) translate(10,68)"><path fill="#0081fb" d="M31.06,126c0,11,2.41,19.41,5.56,24.51A19,19,0,0,0,53.19,160c8.1,0,15.51-2,29.79-21.76,11.44-15.83,24.92-38,34-52l15.36-23.6c10.67-16.39,23-34.61,37.18-47C181.07,5.6,193.54,0,206.09,0c21.07,0,41.14,12.21,56.5,35.11,16.81,25.08,25,56.67,25,89.27,0,19.38-3.82,33.62-10.32,44.87C271,180.13,258.72,191,238.13,191V160c17.63,0,22-16.2,22-34.74,0-26.42-6.16-55.74-19.73-76.69-9.63-14.86-22.11-23.94-35.84-23.94-14.85,0-26.8,11.2-40.23,31.17-7.14,10.61-14.47,23.54-22.7,38.13l-9.06,16c-18.2,32.27-22.81,39.62-31.91,51.75C84.74,183,71.12,191,53.19,191c-21.27,0-34.72-9.21-43-23.09C3.34,156.6,0,141.76,0,124.85Z"/><path fill="url(#meta-gradient)" d="M24.49,37.3C38.73,15.35,59.28,0,82.85,0c13.65,0,27.22,4,41.39,15.61,15.5,12.65,32,33.48,52.63,67.81l7.39,12.32c17.84,29.72,28,45,33.93,52.22,7.64,9.26,13,12,19.94,12,17.63,0,22-16.2,22-34.74l27.4-.86c0,19.38-3.82,33.62-10.32,44.87C271,180.13,258.72,191,238.13,191c-12.8,0-24.14-2.78-36.68-14.61-9.64-9.08-20.91-25.21-29.58-39.71L146.08,93.6c-12.94-21.62-24.81-37.74-31.68-45C107,40.71,97.51,31.23,82.35,31.23c-12.27,0-22.69,8.61-31.41,21.78Z"/><path fill="url(#meta-gradient-2)" d="M82.35,31.23c-12.27,0-22.69,8.61-31.41,21.78C38.61,71.62,31.06,99.34,31.06,126c0,11,2.41,19.41,5.56,24.51L10.14,167.91C3.34,156.6,0,141.76,0,124.85,0,94.1,8.44,62.05,24.49,37.3,38.73,15.35,59.28,0,82.85,0Z"/></g></svg>`,
            'Kartridge': null,
            'GameJolt': null
        };

        let storesHtml = '';
        if (stores.length > 0) {
            const listStr = stores.map(st => {
                const iconSvg = STORE_ICONS[st.name];
                if (iconSvg) {
                    return `<a href="${st.url}" target="_blank" title="${st.name}" style="display: inline-flex; align-items: center; justify-content: center; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.15)';" onmouseout="this.style.transform='scale(1.0)';">${iconSvg}</a>`;
                } else {
                    return `<a href="${st.url}" target="_blank" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(59,65,78,0.4); padding: 2px 8px; border-radius: 4px; font-size: calc(var(--ci-font-size) - 2px); color: #fff !important; text-decoration: none; display: inline-flex; align-items: center; transition: all 0.2s;" onmouseover="this.style.background='rgba(40,127,194,0.4)';this.style.borderColor='#287fc2';" onmouseout="this.style.background='rgba(255,255,255,0.08)';this.style.borderColor='rgba(59,65,78,0.4)';">${st.name}</a>`;
                }
            }).join('');
            storesHtml = `
                <div style="margin-top: 6px; display: flex; flex-direction: column; align-items: center; width: 100%;">
                    <div class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 2px); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Available On</div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; width: 100%;">${listStr}</div>
                </div>`;
        } else {
            storesHtml = `<div class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 2px); margin-top: 4px;">No store links available</div>`;
        }

        const igdbUrl = getIGDBLink() || `https://www.igdb.com/search?q=${encodeURIComponent(originalTitle)}`;

        let releaseAgeHtml = '';
        if (userSettings.igdbReleaseAge && data.first_release_date) {
            const formattedAge = formatRelativeReleaseAge(data.first_release_date);
            if (formattedAge) {
                releaseAgeHtml = `<div style="margin-top: 4px; font-size: calc(var(--ci-font-size) - 2px); text-align: center;"><span class="ci-bold-text">${formattedAge}</span></div>`;
            }
        }

        let perspectivesHtml = '';
        if (userSettings.igdbPerspectives && data.player_perspectives && Array.isArray(data.player_perspectives) && data.player_perspectives.length > 0) {
            const list = data.player_perspectives.map(p => p.name || p).filter(Boolean);
            if (list.length > 0) {
                const inner = list.map(item => `<span class="ci-bold-text">${item}</span>`).join('<span style="opacity: 0.4; margin: 0 5px;">|</span>');
                perspectivesHtml = `<div style="margin-top: 4px; font-size: calc(var(--ci-font-size) - 2px); text-align: center; line-height: 1.3; word-break: break-word; word-wrap: break-word;">${inner}</div>`;
            }
        }

        let themesHtml = '';
        if (userSettings.igdbThemes && data.themes && Array.isArray(data.themes) && data.themes.length > 0) {
            const themeNames = data.themes.map(t => t.name || t).filter(Boolean).join(', ');
            if (themeNames) {
                themesHtml = `<div style="margin-top: 4px; font-size: calc(var(--ci-font-size) - 2px); text-align: center; line-height: 1.3; word-break: break-word; word-wrap: break-word;"><span class="ci-bold-text">${themeNames}</span></div>`;
            }
        }

        let trailerHtml = '';
        if (userSettings.igdbTrailers && data.videos && data.videos.length > 0) {
            let sortedVideos = [...data.videos].sort((a, b) => {
                const aName = (a.name || '').toLowerCase();
                const bName = (b.name || '').toLowerCase();
                const getScore = (n) => {
                    if (n.includes('launch trailer')) return 10;
                    if (n.includes('official trailer')) return 9;
                    if (n === 'trailer' || n.includes(' trailer')) return 8;
                    if (n.includes('teaser')) return 2;
                    if (n.includes('dev diary') || n.includes('developer diary')) return 1;
                    return 5;
                };
                return getScore(bName) - getScore(aName);
            });
            const firstVideoId = sortedVideos[0].video_id;
            const videosJson = encodeURIComponent(JSON.stringify(sortedVideos));

            if (firstVideoId) {
                const trailerAction = userSettings.igdbTrailerMode === 'overlay'
                    ? `onclick="event.preventDefault(); event.stopPropagation(); window.playIGDBTrailerOverlay('${videosJson}')"`
                    : `onclick="event.preventDefault(); event.stopPropagation(); window.open('https://www.youtube.com/watch?v=${firstVideoId}', '_blank')"`;

                trailerHtml = `
                    <div ${trailerAction} style="cursor: pointer; display: inline-flex; align-items: center; justify-content: center; background: #2b303d; color: white; padding: 4px 10px; border-radius: 4px; font-size: calc(var(--ci-font-size) - 1.5px); font-weight: normal; margin-top: 8px; border: 1px solid rgba(255,255,255,0.15); transition: background 0.2s;" onmouseover="this.style.background='rgba(255, 255, 255, 0.15)';" onmouseout="this.style.background='#2b303d';">
                        ▶ Watch Trailer
                    </div>
                `;
            }
        }

        return `
            <div id="ci-widget-igdb" class="ci-stat-row ci-centered">
                <div class="ci-label-group">
                    <a href="${igdbUrl}" target="_blank" style="text-decoration: none !important; color: inherit; display: inline-flex; align-items: center; gap: 6px;">
                        ${logoHtml}${userSettings.showTitles ? 'IGDB' : ''}
                    </a>
                </div>
                <div class="ci-stat-value" style="display: flex; flex-direction: column; align-items: center; width: 100%;">
                    <a href="${igdbUrl}" target="_blank" style="text-decoration: none !important; color: inherit; cursor: pointer;">
                        <span class="ci-dim-text">Status:</span> 
                        <span class="ci-bold-text ${statusInfo.color}">${statusInfo.label}</span>
                    </a>
                    ${releaseAgeHtml}
                    ${perspectivesHtml}
                    ${themesHtml}
                    ${storesHtml}
                    ${trailerHtml}
                </div>
            </div>`;
    }

    // Global overlay function for IGDB Trailers (YouTube) - Injected to bypass sandbox
    const script = document.createElement('script');
    script.textContent = `
        window.playIGDBTrailerOverlay = function(videosJsonOrId) {
            let videos = [];
            let currentIndex = 0;
            try {
                videos = JSON.parse(decodeURIComponent(videosJsonOrId));
            } catch(e) {
                videos = [{ name: 'Trailer', video_id: videosJsonOrId }];
            }
            if(!Array.isArray(videos) || videos.length === 0) return;

            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100vw';
            overlay.style.height = '100vh';
            overlay.style.backgroundColor = 'rgba(0,0,0,0.85)';
            overlay.style.zIndex = '999999';
            overlay.style.display = 'flex';
            overlay.style.alignItems = 'center';
            overlay.style.justifyContent = 'center';
            overlay.style.cursor = 'pointer';

            const iframe = document.createElement('iframe');
            iframe.src = 'https://www.youtube.com/embed/' + videos[0].video_id + '?autoplay=1';
            iframe.frameBorder = '0';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            iframe.style.width = '80vw';
            iframe.style.height = '80vh';
            iframe.style.maxWidth = '1200px';
            iframe.style.maxHeight = '675px';
            iframe.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
            iframe.style.borderRadius = '8px';
            iframe.style.cursor = 'default';

            overlay.onclick = () => overlay.remove();
            iframe.onclick = (e) => e.stopPropagation();

            const closeBtn = document.createElement('div');
            closeBtn.innerHTML = '✕';
            closeBtn.style.position = 'absolute';
            closeBtn.style.top = '20px';
            closeBtn.style.right = '30px';
            closeBtn.style.color = 'white';
            closeBtn.style.fontSize = '30px';
            closeBtn.style.cursor = 'pointer';
            overlay.appendChild(closeBtn);

            const titleEl = document.createElement('div');
            titleEl.style.position = 'absolute';
            titleEl.style.top = '25px';
            titleEl.style.color = 'white';
            titleEl.style.fontSize = '18px';
            titleEl.style.fontWeight = 'bold';
            titleEl.style.textShadow = '0 2px 4px rgba(0,0,0,0.8)';
            titleEl.style.pointerEvents = 'none';
            overlay.appendChild(titleEl);

            function updateUI() {
                iframe.src = 'https://www.youtube.com/embed/' + videos[currentIndex].video_id + '?autoplay=1';
                if(videos.length > 1) {
                    titleEl.innerText = (videos[currentIndex].name || 'Video') + ' (' + (currentIndex + 1) + ' of ' + videos.length + ')';
                } else {
                    titleEl.innerText = videos[currentIndex].name || '';
                }
            }
            if(videos.length > 0) updateUI();

            if (videos.length > 1) {
                const leftArrow = document.createElement('div');
                leftArrow.innerHTML = '‹';
                leftArrow.style.position = 'absolute';
                leftArrow.style.left = '20px';
                leftArrow.style.color = 'white';
                leftArrow.style.fontSize = '60px';
                leftArrow.style.padding = '20px';
                leftArrow.style.cursor = 'pointer';
                leftArrow.style.userSelect = 'none';
                leftArrow.onclick = (e) => { e.stopPropagation(); currentIndex = (currentIndex - 1 + videos.length) % videos.length; updateUI(); };
                
                const rightArrow = document.createElement('div');
                rightArrow.innerHTML = '›';
                rightArrow.style.position = 'absolute';
                rightArrow.style.right = '20px';
                rightArrow.style.color = 'white';
                rightArrow.style.fontSize = '60px';
                rightArrow.style.padding = '20px';
                rightArrow.style.cursor = 'pointer';
                rightArrow.style.userSelect = 'none';
                rightArrow.onclick = (e) => { e.stopPropagation(); currentIndex = (currentIndex + 1) % videos.length; updateUI(); };
                
                overlay.appendChild(leftArrow);
                overlay.appendChild(rightArrow);
            }

            overlay.appendChild(iframe);
            document.body.appendChild(overlay);
        };
    `;
    document.head.appendChild(script);

    /* --- [SEC-12] INTEGRATION: PROTONDB & STEAM DECK --- */
    async function fetchProtonDBData(gameName) {
        return new Promise(async (resolve) => {
            if (pageCache.protondb !== null) {
                resolve(pageCache.protondb);
                return;
            }

            const appId = await smartYieldSteamAppId('ProtonDB');
            if (!appId) {
                Logger.debug('ProtonDB', 'No Steam AppID available.');
                resolve('error');
                return;
            }

            // Fetch ProtonDB tier and Steam Deck status in parallel
            const fetchProtonTier = new Promise(resTier => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: `https://www.protondb.com/api/v1/reports/summaries/${appId}.json`,
                    onload: res => {
                        try {
                            if (res.status === 200) {
                                const json = JSON.parse(res.responseText);
                                resTier(json);
                            } else {
                                Logger.debug('ProtonDB', 'API returned status:', res.status);
                                resTier(null);
                            }
                        } catch (e) {
                            Logger.debug('ProtonDB', 'Parse error:', e);
                            resTier(null);
                        }
                    },
                    timeout: 15000,
                    ontimeout: () => resTier(null),
                    onerror: () => resTier(null)
                });
            });

            const fetchDeckStatus = new Promise(resDeck => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: `https://store.steampowered.com/saleaction/ajaxgetdeckappcompatibilityreport?nAppID=${appId}`,
                    onload: res => {
                        try {
                            if (res.status === 200) {
                                const json = JSON.parse(res.responseText);
                                if (json && json.success === 1 && json.results) {
                                    resDeck(json.results.resolved_category);
                                } else {
                                    resDeck(null);
                                }
                            } else {
                                resDeck(null);
                            }
                        } catch {
                            resDeck(null);
                        }
                    },
                    timeout: 15000,
                    ontimeout: () => resDeck(null),
                    onerror: () => resDeck(null)
                });
            });

            const [protonData, deckCategory] = await Promise.all([fetchProtonTier, fetchDeckStatus]);

            // Now that heavy APIs are done in parallel, safely await steamPromise for the linuxNative flag if needed
            let isLinuxNative = (pageCache.steam && pageCache.steam.linuxNative === true) || false;
            if (!isLinuxNative && pageCache.steamPromise) {
                const steamData = await pageCache.steamPromise;
                if (steamData) isLinuxNative = (steamData.linuxNative === true);
            }

            if (!protonData && deckCategory === null) {
                resolve('error');
                return;
            }

            resolve({
                tier: protonData ? protonData.tier : null,
                bestTier: protonData ? protonData.bestReportedTier : null,
                trendingTier: protonData ? protonData.trendingTier : null,
                confidence: protonData ? protonData.confidence : null,
                totalReports: protonData ? protonData.total : null,
                score: protonData ? protonData.score : null,
                deckCategory: deckCategory,
                linuxNative: isLinuxNative
            });
        });
    }

    function renderProtonDBHTML(data, originalTitle) {
        try {
            const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
            </span>` : '';

            // ProtonDB tier styling
            const getTierInfo = (tier) => {
                const tiers = {
                    'platinum': { label: 'Platinum', color: '#b4c7dc', bg: 'rgba(180, 199, 220, 0.15)' },
                    'gold': { label: 'Gold', color: '#cfb53b', bg: 'rgba(207, 181, 59, 0.15)' },
                    'silver': { label: 'Silver', color: '#a6a6a6', bg: 'rgba(166, 166, 166, 0.15)' },
                    'bronze': { label: 'Bronze', color: '#cd7f32', bg: 'rgba(205, 127, 50, 0.15)' },
                    'borked': { label: 'Borked', color: '#ff0000', bg: 'rgba(255, 0, 0, 0.10)' },
                    'pending': { label: 'Pending', color: '#7e8a97', bg: 'rgba(126, 138, 151, 0.10)' }
                };
                return tiers[tier] || tiers['pending'];
            };

            // Steam Deck category styling
            const getDeckInfo = (category) => {
                const cats = {
                    3: { label: 'Verified', emoji: '✅', color: '#59bf40' },
                    2: { label: 'Playable', emoji: '🟡', color: '#ffc82c' },
                    1: { label: 'Unsupported', emoji: '🚫', color: '#ff4444' },
                    0: { label: 'Unknown', emoji: '❓', color: '#7e8a97' }
                };
                return cats[category] || cats[0];
            };

            if (data && data !== 'error') {
                const appId = pageCache.steamAppId;
                const protonUrl = `https://www.protondb.com/app/${appId}`;

                let contentParts = [];

                // ProtonDB Tier (skip if game is native Linux)
                if (data.linuxNative) {
                    contentParts.push(`<span style="display: inline-flex; align-items: center; gap: 4px;">
                    <span class="ci-dim-text">Linux:</span>
                    <span class="ci-bold-text" style="color: #59bf40; background: rgba(89, 191, 64, 0.15); padding: 1px 6px; border-radius: 4px; font-size: calc(var(--ci-font-size) - 1px);">Native 🐧</span>
                </span>`);
                } else if (data.tier) {
                    const tierInfo = getTierInfo(data.tier);
                    contentParts.push(`<span style="display: inline-flex; align-items: center; gap: 4px;">
                    <span class="ci-dim-text">Linux:</span>
                    <span class="ci-bold-text" style="color: ${tierInfo.color}; background: ${tierInfo.bg}; padding: 1px 6px; border-radius: 4px; font-size: calc(var(--ci-font-size) - 1px);">${tierInfo.label}</span>
                </span>`);
                }

                // Steam Deck Status
                if (data.deckCategory !== null && data.deckCategory !== undefined) {
                    const deckInfo = getDeckInfo(data.deckCategory);
                    contentParts.push(`<span style="display: inline-flex; align-items: center; gap: 4px;">
                    <span class="ci-dim-text">Deck:</span>
                    <span class="ci-bold-text" style="color: ${deckInfo.color};">${deckInfo.emoji} ${deckInfo.label}</span>
                </span>`);
                }

                // Report count
                if (data.totalReports) {
                    const count = data.totalReports >= 1000 ? Math.round(data.totalReports / 1000) + 'k' : data.totalReports;
                    contentParts.push(`<span class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 2px);">${count} reports</span>`);
                }

                const separator = `<span style="color:#4a4a4a; margin: 0 4px; font-weight:normal;">|</span>`;
                const mainContent = contentParts.length > 0 ? contentParts.join(separator) : '<span class="ci-dim-text">No data</span>';

                return `
                <a id="ci-widget-protondb" class="ci-stat-row ci-centered" href="${protonUrl}" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'ProtonDB' : ''}</div>
                    <div class="ci-stat-value">
                        ${mainContent}
                    </div>
                </a>`;
            } else {
                return `
                <a id="ci-widget-protondb" class="ci-stat-row ci-centered" href="https://www.protondb.com/" target="_blank">
                    <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'ProtonDB' : ''}</div>
                    <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
                </a>`;
            }
        } catch (err) {
            Logger.error('Backloggd Integration', "ProtonDB render error:", err);
            const logoHtml = userSettings.showLogos ? `<span class="ci-logo-container"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg></span>` : '';
            return `
            <a id="ci-widget-protondb" class="ci-stat-row ci-centered" href="https://www.protondb.com/" target="_blank">
                <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'ProtonDB' : ''}</div>
                <div class="ci-stat-value"><span class="ci-dim-text">Unavailable</span></div>
            </a>`;
        }
    }

    /* --- [SEC-14] INTEGRATION: GOOGLE PLAY STORE (JSON-LD & DOM) --- */
    async function fetchGooglePlayData(gameName) {
        if (!pageCache.googleplayPromise) {
            pageCache.googleplayPromise = new Promise(async (resolve) => {
                if (pageCache.googleplay !== null) {
                    resolve(pageCache.googleplay);
                    return;
                }

                // Wait for IGDB to finish if IGDB is enabled so we can grab the Play Store URL & App ID
                if (userSettings.igdb && pageCache.igdbPromise && !pageCache.googlePlayAppId) {
                    try { await pageCache.igdbPromise; } catch (e) { }
                }

                const appId = pageCache.googlePlayAppId;
                let playUrl = pageCache.googlePlayUrl || (appId ? `https://play.google.com/store/apps/details?id=${appId}` : null);

                if (playUrl && userSettings.googleplayForceUS) {
                    playUrl += (playUrl.includes('?') ? '&' : '?') + 'gl=US&hl=en';
                }

                if (!appId || !playUrl) {
                    Logger.debug('Core', "Play Store: No Google Play Store link found from IGDB");
                    resolve(null);
                    return;
                }

                // Scrape directly from Google Play using JSON-LD Schema (Primary) + HTML DOM (Secondary Fallback)
                scrapeGooglePlayFallback(playUrl, resolve);
            });
        }
        return pageCache.googleplayPromise;
    }

    function scrapeGooglePlayFallback(playUrl, resolve) {
        GM_xmlhttpRequest({
            method: 'GET',
            url: playUrl,
            onload: function (res) {
                if (res.status === 200) {
                    const html = res.responseText;
                    const doc = new DOMParser().parseFromString(html, 'text/html');

                    let rating = null;
                    let reviewsCount = null;
                    let price = 'Free';
                    let downloads = null;
                    let developer = null;
                    let ldSuccess = false;

                    // 1. Try extracting structured JSON-LD schema (most stable across UI redesigns)
                    try {
                        const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
                        ldScripts.forEach(script => {
                            try {
                                const json = JSON.parse(script.textContent);
                                const items = Array.isArray(json) ? json : [json];
                                items.forEach(item => {
                                    if (item && (item['@type'] === 'SoftwareApplication' || item['@type'] === 'MobileApplication' || item.aggregateRating)) {
                                        ldSuccess = true;
                                        if (item.aggregateRating) {
                                            if (item.aggregateRating.ratingValue) rating = String(item.aggregateRating.ratingValue).match(/[\d.]+/)?.[0] || rating;
                                            if (item.aggregateRating.ratingCount || item.aggregateRating.reviewCount) reviewsCount = item.aggregateRating.ratingCount || item.aggregateRating.reviewCount;
                                        }
                                        if (item.offers) {
                                            const offers = Array.isArray(item.offers) ? item.offers : [item.offers];
                                            if (offers[0] && offers[0].price !== undefined) {
                                                price = (offers[0].price === '0' || String(offers[0].price) === '0.00') ? 'Free' : (offers[0].priceCurrency ? `$${offers[0].price}` : `$${offers[0].price}`);
                                            }
                                        }
                                        if (item.author && item.author.name) developer = item.author.name;
                                        else if (item.publisher && item.publisher.name) developer = item.publisher.name;
                                    }
                                });
                            } catch (e) { }
                        });
                    } catch (e) {
                        Logger.debug('Play Store', "JSON-LD extraction error in fallback:", e);
                    }

                    // 2. DOM & Regex Fallbacks if schema didn't populate values
                    if (!rating) {
                        const ratingEl = doc.querySelector('div[aria-label*="stars"], [data-star-rating], div.TTmIV, div[itemprop="starRating"] span[itemprop="ratingValue"]');
                        rating = ratingEl ? (ratingEl.textContent.match(/[\d.]+/)?.[0] || null) : null;
                        if (!rating) {
                            const match = html.match(/([\d.]+)\s*(?:star|★)/i);
                            if (match) rating = match[1];
                        }
                    }

                    // Installs/Downloads regex matching
                    const downloadsMatch = html.match(/([\d,\.]+[KMBkmb]?\+)\s*(?:downloads|installs)/i)
                        || html.match(/([\d,]+\+)\s*Downloads/i)
                        || html.match(/(\d{1,3}(?:,\d{3})+\+)/)
                        || html.match(/([\d\.]+[MKBkmb]\+)/);
                    if (downloadsMatch) {
                        downloads = downloadsMatch[1];
                    }

                    // Price fallback
                    if (price === 'Free') {
                        const priceEl = doc.querySelector('button[aria-label*="Buy"], button[aria-label*="Install"], span[itemprop="price"]');
                        if (priceEl && !/install|free/i.test(priceEl.textContent)) {
                            const priceMatch = priceEl.textContent.match(/\$[\d.]+/);
                            if (priceMatch) price = priceMatch[0];
                        }
                    }

                    if (rating !== null && rating !== undefined) {
                        const num = parseFloat(rating);
                        if (!isNaN(num)) rating = num.toFixed(1);
                    }

                    if (ldSuccess) {
                        Logger.success('Google Play Scraper', "Data loaded via JSON-LD Schema Fallback!", { rating: rating, price: price, developer: developer, downloads: downloads });
                    } else {
                        Logger.info('Google Play Scraper', "Data loaded via HTML/Regex DOM Fallback", { rating: rating, price: price, developer: developer, downloads: downloads });
                    }

                    resolve({
                        url: playUrl,
                        price: price,
                        rating: rating,
                        reviewsCount: reviewsCount,
                        downloads: downloads,
                        developer: developer
                    });
                } else {
                    resolve({ url: playUrl, price: 'Available', rating: null, downloads: null });
                }
            },
            onerror: function () {
                resolve({ url: playUrl, price: 'Available', rating: null, downloads: null });
            }
        });
    }

    function formatPlayStoreDownloads(rawVal, isCompact) {
        if (!rawVal) return null;

        let str = String(rawVal).trim();
        let num = null;

        if (typeof rawVal === 'number') {
            num = rawVal;
        } else {
            const compactMatch = str.match(/^([\d.]+)\s*([KMBkmb])\+?/i);
            if (compactMatch) {
                const val = parseFloat(compactMatch[1]);
                const unit = compactMatch[2].toUpperCase();
                if (unit === 'K') num = val * 1000;
                else if (unit === 'M') num = val * 1000000;
                else if (unit === 'B') num = val * 1000000000;
            } else {
                const digits = str.replace(/[^\d]/g, '');
                if (digits) num = parseInt(digits, 10);
            }
        }

        if (!num || isNaN(num)) return str;

        if (isCompact) {
            if (num >= 1000000000) return (num / 1000000000).toFixed(0) + 'B+';
            if (num >= 1000000) return Math.floor(num / 1000000) + 'M+';
            if (num >= 1000) return Math.floor(num / 1000) + 'K+';
            return num + '+';
        } else {
            return num.toLocaleString() + '+';
        }
    }

    function renderGooglePlayHTML(data, originalTitle) {
        if (!data || data === 'error') return '';

        const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;"><rect width="31" height="31" rx="4" fill="#000000"/><g transform="translate(7.605 5.338)"><defs><linearGradient id="lg1_gp" y1="0.5" x2="1" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#63be6b"/><stop offset="0.506" stop-color="#5bbc6a"/><stop offset="1" stop-color="#4ab96a"/></linearGradient><linearGradient id="lg2_gp" y1="0.5" x2="0.999" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#3ec6f2"/><stop offset="1" stop-color="#45afe3"/></linearGradient><linearGradient id="lg3_gp" y1="0.5" x2="1" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#faa51a"/><stop offset="0.387" stop-color="#fab716"/><stop offset="0.741" stop-color="#fac412"/><stop offset="1" stop-color="#fac80f"/></linearGradient><linearGradient id="lg4_gp" y1="0.5" x2="1" y2="0.5" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#ec3b50"/><stop offset="1" stop-color="#e7515b"/></linearGradient></defs><path d="M11.03,6,.632.054a.419.419,0,0,0-.421,0A.416.416,0,0,0,0,.42S0,.968.008,1.87L7.582,9.444Z" fill="url(#lg1_gp)"/><path d="M.2,44.4c.013,3.254.051,11.152.067,15.085l7.511-7.511Z" transform="translate(-0.192 -42.53)" fill="url(#lg2_gp)"/><path d="M189.2,145.7l-5.951-3.4-3.452,3.448,3.894,3.894,5.513-3.212a.421.421,0,0,0,.211-.362A.427.427,0,0,0,189.2,145.7Z" transform="translate(-172.222 -136.303)" fill="url(#lg3_gp)"/><path d="M1.7,231.707c.008,1.4.013,2.3.013,2.3a.411.411,0,0,0,.211.362.419.419,0,0,0,.421,0l10.76-6.276L9.211,224.2Z" transform="translate(-1.628 -214.751)" fill="url(#lg4_gp)"/></g></svg>
            </span>` : '';

        const playUrl = data.url || `https://play.google.com/store`;
        const priceStr = data.price ? `<span class="ci-bold-text">${data.price}</span>` : '';
        let formattedRating = null;
        if (data.rating !== null && data.rating !== undefined) {
            const num = parseFloat(data.rating);
            if (!isNaN(num)) formattedRating = num.toFixed(1);
            else formattedRating = data.rating;
        }
        const formattedReviews = formatPlayStoreDownloads(data.reviewsCount, userSettings.googleplayKFormat);

        let ratingFullStr = '';
        if (formattedRating) {
            ratingFullStr = `<span class="ci-color-green">★ ${formattedRating}</span>`;
            if (formattedReviews) {
                ratingFullStr += ` <span class="ci-dim-text">(${formattedReviews})</span>`;
            }
        }

        const formattedDownloads = formatPlayStoreDownloads(data.downloads, userSettings.googleplayKFormat);
        const downloadsStr = formattedDownloads ? `<span class="ci-dim-text">(${formattedDownloads})</span>` : '';

        const statsText = [priceStr, ratingFullStr, downloadsStr].filter(Boolean).join(' • ');

        return `
            <a id="ci-widget-googleplay" class="ci-stat-row ci-centered" href="${playUrl}" target="_blank">
                <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'Play Store' : ''}</div>
                <div class="ci-stat-value">
                    ${statsText || '<span class="ci-bold-text">Play Store Page</span>'}
                </div>
            </a>`;
    }

    /* --- [SEC-14b] INTEGRATION: APPLE APP STORE --- */
    async function fetchAppStoreData(gameName) {
        if (!pageCache.appstorePromise) {
            pageCache.appstorePromise = new Promise(async (resolve) => {
                if (pageCache.appstore !== null) {
                    resolve(pageCache.appstore);
                    return;
                }

                // Wait for IGDB to finish so we can grab the App Store URL & App ID
                if (userSettings.igdb && pageCache.igdbPromise && !pageCache.appStoreId) {
                    try { await pageCache.igdbPromise; } catch (e) { }
                }

                const appId = pageCache.appStoreId;
                const storeUrl = pageCache.storeUrls && pageCache.storeUrls.apple ? pageCache.storeUrls.apple : (appId ? `https://apps.apple.com/app/id${appId}` : null);

                if (!appId || !storeUrl) {
                    Logger.debug('Core', "App Store: No App Store link found from IGDB");
                    resolve(null);
                    return;
                }

                Logger.debug('App Store', `Fetching data for App ID: ${appId}`);
                GM_xmlhttpRequest({
                    method: "GET",
                    url: `https://itunes.apple.com/lookup?id=${appId}`,
                    onload: (res) => {
                        try {
                            if (res.status !== 200) {
                                Logger.warn('App Store', 'Lookup failed with status:', res.status);
                                resolve(null);
                                return;
                            }
                            const json = JSON.parse(res.responseText);
                            if (!json.results || !json.results.length) {
                                Logger.warn('App Store', 'Lookup returned no results');
                                resolve(null);
                                return;
                            }

                            const data = json.results[0];
                            pageCache.appstore = {
                                url: storeUrl,
                                rating: data.averageUserRating,
                                reviews: data.userRatingCount,
                                price: data.formattedPrice
                            };
                            Logger.success('App Store', 'Data Extracted:', pageCache.appstore);
                            resolve(pageCache.appstore);
                        } catch (e) {
                            Logger.error('App Store', 'Error parsing response:', e);
                            resolve(null);
                        }
                    },
                    timeout: 15000,
                    ontimeout: () => {
                        Logger.error('App Store', 'Request timed out');
                        resolve(null);
                    },
                    onerror: () => {
                        Logger.error('App Store', 'Request failed');
                        resolve(null);
                    }
                });
            });
        }
        return pageCache.appstorePromise;
    }

    function renderAppStoreHTML(data, originalTitle) {
        if (!data || data === 'error') return '';

        const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 31 31" style="display: block; border-radius: 4px;">
                    <rect width="31" height="31" rx="4" fill="#000000"/>
                    <path d="M19.78 20.31c-.04 3.01 2.65 4.04 2.67 4.05-.02.16-.42 1.44-1.32 2.76-1.12 1.63-2.28 3.25-4.08 3.28-1.78.03-2.35-1.06-4.39-1.06-2.04 0-2.67 1.03-4.36 1.09-1.78.06-3.08-1.74-4.22-3.39-2.3-3.32-4.06-9.39-1.7-13.48 1.17-2.03 3.23-3.33 5.5-3.36 1.72-.03 3.32 1.16 4.39 1.16 1.07 0 2.97-1.4 4.99-1.19 1.4.06 2.67.56 3.5 1.78-2.91 1.7-2.45 5.86.32 7.02-.2.53-.46 1.05-.72 1.54 0-.01 0-.01 0 0z" fill="#ffffff"/>
                    <path d="M16.92 7.21c1-.04 2.15-.49 2.87-1.38.74-.89 1.25-2.09 1.08-3.36-1.13.06-2.43.78-3.18 1.69-.65.78-1.25 1.99-1.06 3.25.01.01.01.01.01.01 0-.01.01-.01.01-.01" fill="#ffffff"/>
                </svg>
            </span>` : '';

        const storeUrl = data.url || '#';
        const priceStr = data.price ? `<span class="ci-bold-text">${data.price}</span>` : '';
        let formattedRating = null;
        if (data.rating !== null && data.rating !== undefined) {
            const num = parseFloat(data.rating);
            if (!isNaN(num)) formattedRating = num.toFixed(1);
            else formattedRating = data.rating;
        }
        const formattedReviews = formatPlayStoreDownloads(data.reviews, userSettings.googleplayKFormat); // Reusing standard K format

        let ratingFullStr = '';
        if (formattedRating) {
            ratingFullStr = `<span class="ci-color-green">★ ${formattedRating}</span>`;
            if (formattedReviews) {
                ratingFullStr += ` <span class="ci-dim-text">(${formattedReviews})</span>`;
            }
        }

        const statsText = [priceStr, ratingFullStr].filter(Boolean).join(' • ');

        if (!statsText) return ''; // Only render if we have stats

        return `
            <a id="ci-widget-appstore" class="ci-stat-row ci-centered" href="${storeUrl}" target="_blank">
                <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'App Store' : ''}</div>
                <div class="ci-stat-value">
                    ${statsText}
                </div>
            </a>`;
    }

    /* --- [SEC-14d] INTEGRATION: XBOX WIDGET --- */
    async function fetchXboxData(gameName) {
        if (!pageCache.xboxPromise) {
            pageCache.xboxPromise = _fetchXboxData(gameName);
        }
        return pageCache.xboxPromise;
    }

    async function _fetchXboxData(gameName) {
        if (!userSettings.xbox) return 'disabled';
        if (pageCache.igdbPromise) {
            Logger.debug('Xbox', 'Awaiting igdbPromise for store URLs...');
            await pageCache.igdbPromise;
        }

        const xboxUrl = pageCache.storeUrls && pageCache.storeUrls.xbox;
        if (!xboxUrl) {
            Logger.debug('Xbox', 'No Xbox URL found in IGDB data.');
            return null;
        }

        // Extract the 12-character ID from the URL (e.g. 9MVXMVT8ZKWC)
        const match = xboxUrl.match(/\/([a-zA-Z0-9]{12})(?:\/|\?|$)/);
        const xboxId = match ? match[1] : null;

        const results = {
            url: xboxUrl,
            reviewCount: 0,
            rating: null,
            gamePass: false,
            playAnywhere: false,
            optimized: false,
            cloud: false,
            pricing: null
        };

        const apiPromise = new Promise((resolve) => {
            if (!xboxId) return resolve(null);

            const apiUrl = `https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=${xboxId}&market=US&languages=en-us&MS-CV=DUMMY.1`;
            Logger.debug('Xbox', 'Fetching API:', apiUrl);

            GM_xmlhttpRequest({
                method: "GET",
                url: apiUrl,
                timeout: 10000,
                onload: async (response) => {
                    try {
                        const json = JSON.parse(response.responseText);
                        if (json.Products && json.Products.length > 0) {
                            const product = json.Products[0];
                            const apiResult = { reviewCount: 0 };

                            // 1. Game Pass Affirmation
                            if (product.LocalizedProperties && product.LocalizedProperties[0] && product.LocalizedProperties[0].EligibilityProperties) {
                                const elig = product.LocalizedProperties[0].EligibilityProperties;
                                const checkText = (arr) => arr && arr.some(a => a.Description && a.Description.toLowerCase().includes('game pass'));
                                apiResult.gamePass = checkText(elig.Affirmations) || checkText(elig.Remediations);
                            }

                            // 2. Attributes (Optimized, XPA, Cloud)
                            if (product.Properties && product.Properties.Attributes) {
                                const attrs = product.Properties.Attributes.map(a => a.Name);
                                apiResult.optimized = attrs.some(a => a.includes('ConsoleGen') && a.includes('Optimized'));
                                apiResult.playAnywhere = attrs.some(a => a.includes('XboxXPA') || a.includes('PlayAnywhere'));
                                apiResult.cloud = attrs.some(a => a.includes('Cloud')); // Simplified check for Cloud Saves/Gaming
                            }

                            // 3. Pricing
                            if (product.DisplaySkuAvailabilities && product.DisplaySkuAvailabilities.length > 0) {
                                const allAvails = [];
                                let isPurchasable = false;
                                product.DisplaySkuAvailabilities.forEach(sku => {
                                    if (sku.Availabilities) {
                                        sku.Availabilities.forEach(a => {
                                            if (a.Actions && a.Actions.includes('Purchase')) {
                                                isPurchasable = true;
                                            }
                                            allAvails.push(a);
                                        });
                                    }
                                });

                                if (isPurchasable) {
                                    // Find highest MSRP to avoid the $0 Game Pass 'Purchase' SKU
                                    allAvails.sort((a, b) => {
                                        const priceA = a.OrderManagementData?.Price?.MSRP || 0;
                                        const priceB = b.OrderManagementData?.Price?.MSRP || 0;
                                        return priceB - priceA;
                                    });

                                    const avail = allAvails[0];
                                    if (avail && avail.OrderManagementData && avail.OrderManagementData.Price) {
                                        const priceData = avail.OrderManagementData.Price;
                                        apiResult.pricing = {
                                            listPrice: priceData.ListPrice,
                                            msrp: priceData.MSRP,
                                            currency: priceData.CurrencyCode
                                        };
                                    }
                                }
                            }

                            // 4. Check if Upcoming
                            let isUpcoming = false;
                            if (product.MarketProperties && product.MarketProperties[0].OriginalReleaseDate) {
                                const releaseDate = new Date(product.MarketProperties[0].OriginalReleaseDate);
                                if (releaseDate > new Date()) {
                                    isUpcoming = true;
                                }
                            }

                            // 5. Review Count from API (base logic)
                            // Usually in product.MarketProperties[0].UsageData[0].AggregateTimeSpan (RatingCount)
                            if (!isUpcoming && product.MarketProperties && product.MarketProperties[0].UsageData) {
                                const usage = product.MarketProperties[0].UsageData.find(u => u.AggregateTimeSpan === 'AllTime');
                                if (usage && usage.RatingCount) {
                                    apiResult.reviewCount = parseInt(usage.RatingCount, 10);
                                    apiResult.rating = parseFloat(usage.AverageRating);
                                }
                            }

                            // 5b. Fetch Parent Review Count if available
                            // Xbox Store aggregates reviews from the parent product.
                            try {
                                if (!isUpcoming && product.MarketProperties && product.MarketProperties[0].RelatedProducts) {
                                    const parentIds = product.MarketProperties[0].RelatedProducts
                                        .filter(rp => rp.RelationshipType === 'Parent')
                                        .map(rp => rp.RelatedProductId);

                                    if (parentIds.length > 0) {
                                        const pRes = await new Promise((resolve) => {
                                            GM_xmlhttpRequest({
                                                method: "GET",
                                                url: `https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=${parentIds.join(',')}&market=US&languages=en-us&MS-CV=DUMMY.1`,
                                                onload: (r) => resolve(r.responseText),
                                                onerror: () => resolve(null)
                                            });
                                        });
                                        if (pRes) {
                                            const pData = JSON.parse(pRes);
                                            if (pData && pData.Products) {
                                                for (const p2 of pData.Products) {
                                                    if (p2.MarketProperties && p2.MarketProperties[0].UsageData) {
                                                        const pUsage = p2.MarketProperties[0].UsageData.find(u => u.AggregateTimeSpan === 'AllTime');
                                                        if (pUsage && pUsage.RatingCount) {
                                                            const pCount = parseInt(pUsage.RatingCount, 10);
                                                            if (pCount > (apiResult.reviewCount || 0)) {
                                                                apiResult.reviewCount = pCount;
                                                                apiResult.rating = parseFloat(pUsage.AverageRating);
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            } catch (e) {
                                Logger.debug('Xbox', 'Parent review fetch error:', e);
                            }
                            resolve(apiResult);
                        } else {
                            resolve(null);
                        }
                    } catch (e) {
                        Logger.error('Xbox', 'API Parse error:', e);
                        resolve(null);
                    }
                },
                onerror: () => resolve(null),
                ontimeout: () => resolve(null)
            });
        });

        const htmlPromise = new Promise((resolve) => {
            Logger.debug('Xbox', 'Fetching HTML:', xboxUrl);
            GM_xmlhttpRequest({
                method: "GET",
                url: xboxUrl,
                headers: { 'Accept-Language': 'en-US,en;q=0.5' },
                timeout: 10000,
                onload: (response) => {
                    let reviewCount = 0;
                    try {
                        const html = response.responseText;
                        const match = html.match(/<span[^>]*class="ReviewScore-module__reviewCount[^>]*>\((\d+(?:,\d+)*)\)/i);
                        if (match) reviewCount = parseInt(match[1].replace(/,/g, ''), 10);
                    } catch (e) { }
                    resolve({ reviewCount });
                },
                onerror: () => resolve(null),
                ontimeout: () => resolve(null)
            });
        });

        const [apiRes, htmlRes] = await Promise.allSettled([apiPromise, htmlPromise]);

        const apiData = apiRes.status === 'fulfilled' && apiRes.value ? apiRes.value : {};
        const htmlData = htmlRes.status === 'fulfilled' && htmlRes.value ? htmlRes.value : {};

        // Merge logic
        Object.assign(results, apiData);
        if (htmlData.reviewCount > results.reviewCount) {
            results.reviewCount = htmlData.reviewCount;
        }

        if (results.reviewCount === 0 && !results.gamePass && !results.trailer && !results.pricing) {
            return null; // Nothing useful found
        }

        return results;
    }

    function renderXboxWidget(data) {
        if (!data || data === 'disabled' || data === 'error') return '';

        let contentHtml = '';

        const parts = [];

        if (userSettings.xboxPricing && data.pricing) {
            if (data.pricing.listPrice === 0 && data.pricing.msrp === 0) {
                parts.push(`<span style="color: #5cda5c; font-weight: bold;">Free</span>`);
            } else {
                const hasDiscount = data.pricing.listPrice < data.pricing.msrp;
                const priceHtml = hasDiscount
                    ? `<span style="background: #107c10; color: white; padding: 1px 4px; border-radius: 2px; font-weight: bold; font-size: calc(var(--ci-font-size) - 2px);">-${Math.round((1 - data.pricing.listPrice / data.pricing.msrp) * 100)}%</span> <span style="text-decoration: line-through; opacity: 0.5; margin-left: 4px;">$${data.pricing.msrp.toFixed(2)}</span> <span style="color: #5cda5c; font-weight: bold; margin-left: 2px;">$${data.pricing.listPrice.toFixed(2)}</span>`
                    : `<span style="color: #5cda5c; font-weight: bold;">$${data.pricing.listPrice.toFixed(2)}</span>`;
                parts.push(priceHtml);
            }
        }

        if (userSettings.xboxReviews && data.reviewCount > 0) {
            let reviewStr = '';
            if (data.rating) {
                reviewStr += `<span style="color: #fbc02d;">★</span> <span class="ci-bold-text">${data.rating.toFixed(1)}</span> `;
            }
            const abbreviateCount = count => {
                if (count >= 1000000) return (count / 1000000).toFixed(1).replace(/\.0$/, '') + 'M+';
                if (count >= 1000) return (count / 1000).toFixed(1).replace(/\.0$/, '') + 'K+';
                return count.toString();
            };
            reviewStr += `<span class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 1.5px);">(${abbreviateCount(data.reviewCount)})</span>`;
            parts.push(reviewStr);
        }

        if (parts.length > 0) {
            contentHtml += `<div style="display: flex; align-items: center; justify-content: center; gap: 6px; flex-wrap: wrap; margin-bottom: 6px; font-size: var(--ci-font-size);">
                ${parts.join('<span class="ci-dim-text" style="font-size: calc(var(--ci-font-size) - 1px);">·</span>')}
            </div>`;
        }

        // Tags Container (Game Pass, Optimized, etc.)
        let tagsHtml = '';
        if (userSettings.xboxGamePass && data.gamePass) {
            tagsHtml += `<span style="display: inline-block; background: #107c10; color: white; padding: 2px 8px; border-radius: 12px; font-size: calc(var(--ci-font-size) - 2px); font-weight: bold; margin-right: 6px; margin-bottom: 6px;">GAME PASS</span>`;
        }
        if (userSettings.xboxPlayAnywhere && data.playAnywhere) {
            tagsHtml += `<span style="display: inline-block; background: #2b303d; color: #cdd6df; padding: 2px 8px; border-radius: 12px; font-size: calc(var(--ci-font-size) - 2px); font-weight: bold; margin-right: 6px; margin-bottom: 6px; border: 1px solid rgba(255,255,255,0.1);">PLAY ANYWHERE</span>`;
        }
        if (userSettings.xboxOptimized && data.optimized) {
            tagsHtml += `<span style="display: inline-block; background: #2b303d; color: #cdd6df; padding: 2px 8px; border-radius: 12px; font-size: calc(var(--ci-font-size) - 2px); font-weight: bold; margin-right: 6px; margin-bottom: 6px; border: 1px solid rgba(255,255,255,0.1);">X|S OPTIMIZED</span>`;
        }
        if (userSettings.xboxCloud && data.cloud) {
            tagsHtml += `<span style="display: inline-block; background: #2b303d; color: #cdd6df; padding: 2px 8px; border-radius: 12px; font-size: calc(var(--ci-font-size) - 2px); font-weight: bold; margin-right: 6px; margin-bottom: 6px; border: 1px solid rgba(255,255,255,0.1);">CLOUD GAMING</span>`;
        }

        if (tagsHtml) {
            contentHtml += `<div style="margin-top: 8px;">${tagsHtml}</div>`;
        }


        return `
            <a id="ci-widget-xbox" class="ci-stat-row ci-centered" href="${data.url}" target="_blank" style="margin-top: ${userSettings.widgetGap}px;">
                <div class="ci-label-group">
                    ${userSettings.showLogos ? `
                    <span class="ci-logo-container">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#107c10" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM9.98 18.274C7.792 17.481 5.918 15.607 5.126 13.419C6.963 12.871 8.924 13.064 10.635 13.914C10.748 13.971 10.829 14.073 10.866 14.195C11.164 15.178 11.235 16.216 11.08 17.21C11.059 17.348 11.008 17.478 10.932 17.594C10.672 17.989 10.354 18.354 9.98 18.274ZM20 12C20 15.86 17.26 19.117 13.626 19.866C13.252 19.943 12.898 19.645 12.898 19.261C12.898 17.545 13.385 15.892 14.301 14.475C14.372 14.366 14.469 14.278 14.582 14.218C16.326 13.284 18.324 12.986 20 13.364V12ZM19.227 10.279C17.653 9.774 15.938 10.155 14.629 11.23C14.524 11.316 14.394 11.365 14.258 11.365C13.882 11.365 13.565 11.058 13.565 10.683C13.565 8.784 14.292 6.993 15.545 5.59C15.65 5.474 15.792 5.399 15.946 5.38C17.781 5.152 19.227 6.425 19.227 8.163V10.279ZM10.518 5.093C11.902 6.46 12.673 8.326 12.673 10.27C12.673 10.648 12.366 10.956 11.988 10.956C11.838 10.956 11.696 10.897 11.59 10.792C10.245 9.467 8.423 8.777 6.541 8.878C6.398 8.885 6.262 8.835 6.155 8.739C4.857 7.568 5.253 5.459 6.877 4.887C8.167 4.433 9.61 4.542 10.518 5.093Z"/>
                        </svg>
                    </span>` : ''}
                    ${userSettings.showTitles ? 'Xbox' : ''}
                </div>
                <div class="ci-stat-value">
                    ${contentHtml}
                </div>
            </a>
        `;
    }

    // Global overlay function
    window.playXboxTrailerOverlay = function (videoUrl) {
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.85)';
        overlay.style.zIndex = '999999';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.cursor = 'pointer';

        // Using a standard <video> element. If it's HLS/DASH we'd normally need a library, 
        // but if it's an mp4 it plays natively. We'll add standard controls.
        // The API returns HLS and DASH and sometimes an MP4 in the URI. 
        // We fallback to standard player. 
        const video = document.createElement('video');
        video.src = videoUrl;
        video.controls = true;
        video.autoplay = true;
        video.style.maxWidth = '90%';
        video.style.maxHeight = '90%';
        video.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        video.style.borderRadius = '8px';
        video.style.cursor = 'default';

        video.addEventListener('click', (e) => e.stopPropagation());

        overlay.appendChild(video);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', () => {
            video.pause();
            overlay.remove();
        });
    };


    /* --- [SEC-14c] INTEGRATION: GAMESTATUS (CRACK STATUS) --- */
    const GS_INVALID_SLUG_RE = /^(https?-)?(store-)?steam(powered|static)?(-[a-z0-9]+)*(-com)?$|steampowered|steamstatic|akamaihd|^(on-)?wishlist$|^gamestatus$|^(soon-)?on-game-pass$/;

    function gsSlugify(text) {
        return String(text || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[™®©'’":]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-');
    }

    function extractSteamSlugFromHref(href) {
        const match = String(href || '').match(/\/app\/\d+\/([^/?#]+)/i);
        if (!match) return null;
        return gsSlugify(match[1].replace(/_/g, '-'));
    }

    function isValidGsSlug(slug) {
        if (!slug || slug.length < 2) return false;
        if (!/[a-z]/.test(slug)) return false;
        if (GS_INVALID_SLUG_RE.test(slug)) return false;
        if (/^\d+(-\d+)+$/.test(slug)) return false;
        const segments = slug.split('-').filter(Boolean);
        if (!segments.length) return false;
        if (segments.every((part) => /^\d+$/.test(part))) return false;
        const numericParts = segments.filter((part) => /^\d+$/.test(part)).length;
        return numericParts / segments.length <= 0.5;
    }

    function gsRemakeSlugFromPageSlug(pageSlug) {
        const raw = String(pageSlug || '').replace(/^\/+|\/+$/g, '');
        if (!/--1$/i.test(raw)) return null;
        return gsSlugify(raw.replace(/--1$/i, '-remake'));
    }

    function buildGsSlugCandidates(storeUrl, name, pageSlug) {
        const candidates = [];
        const addSlug = (slug) => {
            if (slug && isValidGsSlug(slug) && !candidates.includes(slug)) {
                candidates.push(slug);
            }
        };
        const addFromText = (text) => {
            const normalized = String(text || '').replace(/\s+/g, ' ').trim();
            if (!normalized) return;
            addSlug(gsSlugify(normalized));
            addSlug(gsSlugify(normalized.replace(/\s*[-–—:|].*$/, '')));
        };
        addSlug(gsRemakeSlugFromPageSlug(pageSlug));
        addSlug(extractSteamSlugFromHref(storeUrl));
        addFromText(name);
        addSlug(gsSlugify(pageSlug));
        return candidates;
    }

    function getGsPendingVariant(game) {
        if (!game.release_date) return 'pending-recent';
        const date = new Date(game.release_date);
        if (Number.isNaN(date.getTime())) return 'pending-recent';
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return date > monthAgo ? 'pending-recent' : 'pending-old';
    }

    function getGsStatusType(game) {
        if (!game) return 'missing';
        const status = String(game.readable_status || '').toLowerCase();
        const groups = String(game.hacked_groups_en || game.hacked_groups || '').toLowerCase();
        if (/release today|релиз сегодня|выходит сегодня/.test(status)) return 'release-today';
        if (/bypass|обход|hypervisor/.test(groups) || /bypass|обход/.test(status)) return 'partial';
        if (/not cracked|не взлом|не взломан|unbroken|unreleased crack/.test(status)) return getGsPendingVariant(game);
        if (game.crack_date || /cracked|взлом/.test(status)) return 'ready';
        return 'unknown';
    }

    function cleanGsChipToken(value) {
        return String(value || '').replace(/^[\s\[\(\{"'`]+|[\]\)\}"'`\s]+$/g, '').replace(/^["'`]+|["'`]+$/g, '').trim();
    }

    function splitGsChipValues(value) {
        if (value == null || value === '') return [];
        if (Array.isArray(value)) return value.map(cleanGsChipToken).filter(Boolean);
        const raw = String(value).trim();
        if (!raw) return [];
        if (/^[\[{"]/.test(raw)) {
            try {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed.map(cleanGsChipToken).filter(Boolean);
                if (typeof parsed === 'string') return [cleanGsChipToken(parsed)].filter(Boolean);
            } catch (_) { }
        }
        return raw.split(/[,;/|]+/).map(cleanGsChipToken).filter(Boolean);
    }

    async function fetchGameStatusInfo(gameName) {
        if (!pageCache.gamestatusPromise) {
            pageCache.gamestatusPromise = new Promise(async (resolve) => {
                Logger.debug('Core', "Starting GameStatus resolution for:", gameName);
                if (pageCache.gamestatus !== null) {
                    resolve(pageCache.gamestatus);
                    return;
                }

                const appId = await smartYieldSteamAppId('GameStatus');
                if (!appId) {
                    Logger.debug('GameStatus', 'Skipped: No Steam AppID found.');
                    resolve(null);
                    return;
                }

                const pageSlugMatch = window.location.pathname.match(/\/games\/([^/]+)/);
                const pageSlug = pageSlugMatch ? pageSlugMatch[1] : null;
                const storeUrl = pageCache.storeUrls && pageCache.storeUrls.steam ? pageCache.storeUrls.steam : `https://store.steampowered.com/app/${appId}/`;

                const slugs = buildGsSlugCandidates(storeUrl, gameName, pageSlug);
                const tried = slugs.slice(0, 2); // Max attempts

                Logger.debug('GameStatus', 'Trying slugs for AppID ' + appId + ':', tried);

                for (const slug of tried) {
                    try {
                        const url = `https://gamestatus.info/back/api/gameinfo/game/${encodeURIComponent(slug)}/`;
                        const res = await new Promise((reqResolve) => {
                            GM_xmlhttpRequest({
                                method: "GET",
                                url: url,
                                headers: { 'Accept': 'application/json', 'Accept-Language': 'en-US' },
                                onload: reqResolve,
                                timeout: 15000,
                                onerror: reqResolve,
                                ontimeout: reqResolve
                            });
                        });

                        if (res && res.status >= 200 && res.status < 300) {
                            let json;
                            try { json = JSON.parse(res.responseText); } catch (e) { }
                            if (json && (String(json.steam_prod_id) === String(appId) || !json.steam_prod_id)) {
                                Logger.success('GameStatus Scraper', `Data loaded via API! (slug: ${slug})`, json);
                                pageCache.gamestatus = json;
                                resolve(json);
                                return;
                            }
                        }
                    } catch (e) {
                        Logger.debug('GameStatus', `Error fetching slug "${slug}":`, e);
                    }
                }

                Logger.debug('GameStatus', 'No match found after trying slugs.');
                resolve(null);
            });
        }
        return pageCache.gamestatusPromise;
    }

    function renderQuickSearchHTML(data, originalTitle) {
        if (!userSettings.customLinks || userSettings.customLinks.length === 0) return '';

        let chipsHtml = '';
        const encodedTitle = encodeURIComponent(originalTitle);

        userSettings.customLinks.forEach(link => {
            const searchUrl = link.url.replace(/WORD/g, encodedTitle);

            // Extract domain for favicon if icon is empty
            let iconUrl = link.icon;
            if (!iconUrl) {
                try {
                    const domain = new URL(link.url).hostname;
                    iconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
                } catch (e) {
                    iconUrl = ''; // Fallback if invalid URL
                }
            }

            const imgHtml = (userSettings.quicksearchIcons && iconUrl) ? `<img src="${iconUrl}" alt="" onerror="this.style.display='none'">` : '';
            const textHtml = userSettings.quicksearchLabels ? `<span>${link.name}</span>` : '';

            // Fallback to name if both are disabled so chip isn't completely empty
            const finalContent = (imgHtml || textHtml) ? `${imgHtml}${textHtml}` : `<span>${link.name}</span>`;

            chipsHtml += `
                <a href="${searchUrl}" target="_blank" class="ci-quick-chip" title="Search on ${link.name}">
                    ${finalContent}
                </a>
            `;
        });

        return `
            <div class="ci-stat-row" id="ci-quicksearch" style="margin-bottom: ${userSettings.widgetGap}px; flex-direction: column; justify-content: center; padding: 10px; cursor: default;">
                <div class="ci-quick-search-container">
                    ${chipsHtml}
                </div>
            </div>
        `;
    }

    function renderGameStatusHTML(data, originalTitle) {
        if (!data || data === 'error') return '';

        const logoHtml = userSettings.showLogos ? `
            <span class="ci-logo-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: block;">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                    <line x1="6" y1="6" x2="6.01" y2="6"></line>
                    <line x1="6" y1="18" x2="6.01" y2="18"></line>
                </svg>
            </span>` : '';

        const type = getGsStatusType(data);

        let crackStatusColor = '#cdd6df';
        if (type === 'ready') crackStatusColor = 'var(--ci-color-green, #5bbc6a)';
        else if (type === 'release-today' || type === 'partial') crackStatusColor = 'var(--ci-color-yellow, #fab716)';
        else if (type === 'pending-recent' || type === 'pending-old') crackStatusColor = 'var(--ci-color-red, #ff5555)';

        let crackStatusHtml = '';
        if (userSettings.gsCrackStatus && data.readable_status) {
            crackStatusHtml = `<div class="ci-bold-text" style="color: ${crackStatusColor};">${data.readable_status}</div>`;
        }

        let secondaryParts = [];
        if (userSettings.gsDRM) {
            const protections = splitGsChipValues(data.protections);
            if (protections.length > 0) {
                secondaryParts.push(`<span class="ci-dim-text" style="font-size: 11.5px;">${protections.join(', ')}</span>`);
            }
        }

        if (userSettings.gsGroups) {
            const groups = splitGsChipValues(data.hacked_groups_en || data.hacked_groups);
            if (groups.length > 0) {
                secondaryParts.push(`<span class="ci-bold-text" style="color: #45afe3; font-size: 11.5px;">${groups.join(', ')}</span>`);
            }
        }

        if (userSettings.gsAAA && data.is_AAA) {
            secondaryParts.push(`<span class="ci-dim-text" style="background: rgba(255, 255, 255, 0.1); padding: 1px 4px; border-radius: 4px; font-size: 10px; font-weight: bold;">AAA</span>`);
        }

        if (!crackStatusHtml && secondaryParts.length === 0) return '';

        let finalHtml = '';
        if (crackStatusHtml) {
            finalHtml += crackStatusHtml;
        }
        if (secondaryParts.length > 0) {
            const secondaryHtml = `<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 4px; margin-top: ${crackStatusHtml ? '2px' : '0'};">${secondaryParts.join('<span class="ci-dim-text" style="font-size: 10px; opacity: 0.6;">|</span>')}</div>`;
            finalHtml += (crackStatusHtml ? '\n' : '') + secondaryHtml;
        }

        const slug = data.slug || buildGsSlugCandidates(null, originalTitle, null)[0] || '';
        const href = `https://gamestatus.info/${slug}`;

        return `
            <a id="ci-widget-gamestatus" class="ci-stat-row ci-centered" href="${href}" target="_blank">
                <div class="ci-label-group">${logoHtml}${userSettings.showTitles ? 'GameStatus' : ''}</div>
                <div class="ci-stat-value" style="display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0;">
                    ${finalHtml}
                </div>
            </a>`;
    }


    const SCRAPER_REGISTRY = {
        quicksearch: {
            name: 'Quick Search',
            fetch: async () => true,
            render: renderQuickSearchHTML
        },
        igdb: {
            name: 'IGDB',
            fetch: fetchIGDBData,
            render: renderIGDBHTML
        },
        googleplay: {
            name: 'Play Store',
            fetch: fetchGooglePlayData,
            render: renderGooglePlayHTML
        },
        appstore: {
            name: 'App Store',
            fetch: fetchAppStoreData,
            render: renderAppStoreHTML
        },
        hltb: {
            name: 'HowLongToBeat',
            fetch: fetchHLTBData,
            render: renderHLTBHTML
        },
        oc: {
            name: 'OpenCritic',
            fetch: fetchOpenCriticData,
            render: renderOpenCriticHTML
        },
        mc: {
            name: 'Metacritic',
            fetch: fetchMetacriticData,
            render: renderMetacriticHTML
        },
        gamestatus: {
            name: 'GameStatus',
            fetch: fetchGameStatusInfo,
            render: renderGameStatusHTML
        },
        steamdb: {
            name: 'SteamDB',
            fetch: fetchSteamDBData,
            render: renderSteamDBHTML
        },
        protondb: {
            name: 'ProtonDB',
            fetch: fetchProtonDBData,
            render: renderProtonDBHTML
        },
        steam: {
            name: 'Steam',
            fetch: fetchSteamIntegration,
            render: renderSteamHTML
        },
        consensus: {
            name: 'Global Consensus',
            fetch: fetchGlobalConsensusData,
            render: renderGlobalConsensusHTML
        },
        xbox: {
            name: 'Xbox',
            fetch: fetchXboxData,
            render: renderXboxWidget
        }
    };

    /* --- [SEC-12b] SIMILAR GAMES --- */
    function slugifyForBackloggd(name) {
        return String(name || '')
            .toLowerCase()
            .normalize('NFKD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/&/g, ' and ')
            .replace(/(?<=[a-z])\.(?=[a-z])/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
    }

    async function fetchSteamSimilarGames() {
        if (!userSettings.showSimilarGames) return;
        const appId = await smartYieldSteamAppId('Similar Games');
        if (!appId) {
            Logger.warn('Similar Games', 'No Steam AppID available for similar games.');
            return;
        }

        if (pageCache.steamSimilarGames) {
            renderSimilarGames();
            return;
        }

        const cc = userSettings.steamCountry ? userSettings.steamCountry.toLowerCase() : 'us';
        const inputJson = JSON.stringify({
            item_id: { appid: appId },
            count: 12,
            context: { language: 'english', country_code: cc, steam_realm: 1 },
            data_request: { include_assets: true, include_basic_info: true },
            filters: { type_filters: { include_games: true, include_dlc: false, include_demos: false, include_software: false, include_video: false, include_hardware: false } }
        });

        Logger.debug('Similar Games', `Fetching recommendations for AppID ${appId}...`);

        return new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: `https://api.steampowered.com/IStoreQueryService/MoreLikeThis/v1/?input_json=${encodeURIComponent(inputJson)}`,
                timeout: 10000,
                onload: (response) => {
                    try {
                        const data = JSON.parse(response.responseText);
                        const ids = (data.response?.ids || []).filter(item => item && item.appid !== appId);
                        const storeItems = data.response?.store_items || [];
                        const games = ids.slice(0, 10).map((item, index) => {
                            const storeItem = storeItems.find(s => s.appid === item.appid);
                            if (!storeItem) return null;

                            const assets = storeItem.assets || {};
                            const assetFormat = assets.asset_url_format || `steam/apps/${item.appid}/\${FILENAME}`;
                            const assetBase = `https://shared.akamai.steamstatic.com/store_item_assets/${assetFormat}`;

                            const coverFilename = assets.library_capsule || assets.library_capsule_2x || assets.header || 'header.jpg';
                            const fallbackFilename = assets.header || 'header.jpg';

                            const coverUrl = assetBase.replace('${FILENAME}', coverFilename);
                            const fallbackUrl = assetBase.replace('${FILENAME}', fallbackFilename);

                            // Fabricate a decreasing match percentage based on order (e.g., 95% down to 60%)
                            const matchPct = 95 - (index * Math.floor(35 / ids.length));
                            const name = storeItem.name || 'Unknown Game';
                            const slug = slugifyForBackloggd(name);

                            return {
                                appId: item.appid,
                                name: name,
                                coverUrl: coverUrl,
                                fallbackUrl: fallbackUrl,
                                matchPct: matchPct,
                                backloggdUrl: slug ? `https://www.backloggd.com/games/${encodeURIComponent(slug)}/` : '',
                                storeUrl: `https://store.steampowered.com/app/${item.appid}/`
                            };
                        }).filter(Boolean);

                        pageCache.steamSimilarGames = games;
                        Logger.success('Similar Games', `Found ${games.length} similar games!`);
                        renderSimilarGames();
                        resolve();
                    } catch (e) {
                        Logger.error('Similar Games', 'Error parsing data:', e);
                        resolve();
                    }
                },
                onerror: (e) => {
                    Logger.error('Similar Games', 'Network error:', e);
                    resolve();
                }
            });
        });
    }

    function renderSimilarGames() {
        if (!userSettings.showSimilarGames || !pageCache.steamSimilarGames || pageCache.steamSimilarGames.length === 0) return;

        // Find mount point
        let targetElement = document.querySelector('turbo-frame#game-stats');

        if (userSettings.layoutMode === 'middle') {
            const ciWrapper = document.querySelector('#custom-integrations-wrapper');
            if (ciWrapper) {
                targetElement = ciWrapper.closest('.row') || ciWrapper;
            }
        }

        if (!targetElement) return;

        // Check if already rendered
        if (document.querySelector('[data-ci-similar="1"]')) return;

        let html = `
            <div class="ci-similar-wrap" data-ci-similar="1">
                <div class="ci-similar__head">
                    <span class="ci-similar__title">Similar Games</span>
                    <a class="ci-similar__link" href="https://store.steampowered.com/app/${pageCache.steamAppId || ''}/" target="_blank" rel="noopener noreferrer">Steam</a>
                </div>
                <div class="ci-similar__track">
        `;

        pageCache.steamSimilarGames.forEach(game => {
            html += `
                <div class="ci-similar__card">
                    <div class="ci-similar__cover">
                        <span class="ci-similar__badge">
                            <span class="ci-similar__pct">${game.matchPct}%</span>
                            <span class="ci-similar__match">Match</span>
                        </span>
                        <a class="ci-similar__hit" href="${game.backloggdUrl || '#'}" title="${game.name}">
                            <img src="${game.coverUrl}" data-fallback="${game.fallbackUrl}" alt="" loading="lazy" />
                        </a>
                    </div>
                    <a class="ci-similar__meta" href="${game.backloggdUrl || '#'}">
                        <span class="ci-similar__name">${game.name}</span>
                    </a>
                </div>
            `;
        });

        html += `</div></div>`;

        targetElement.insertAdjacentHTML('afterend', html);

        const wrap = document.querySelector('.ci-similar-wrap[data-ci-similar="1"]');
        if (wrap) {
            wrap.querySelectorAll('img[data-fallback]').forEach(img => {
                const handleFallback = function () {
                    const fb = this.getAttribute('data-fallback');
                    if (fb && this.src !== fb) {
                        this.src = fb;
                    }
                };
                img.addEventListener('error', handleFallback);
                if (img.complete && img.naturalHeight === 0) {
                    handleFallback.call(img);
                }
            });
        }

        // Wire up track horizontal scroll with mouse wheel
        const track = document.querySelector('.ci-similar-wrap .ci-similar__track');
        if (track) {
            track.addEventListener('wheel', (e) => {
                if (e.deltaY !== 0) {
                    e.preventDefault();
                    track.scrollBy({ left: e.deltaY > 0 ? 300 : -300, behavior: 'smooth' });
                }
            }, { passive: false });
        }
    }

    /* --- [SEC-13] DATA PROCESSING PIPELINE & API FETCHERS --- */
    async function processGameData() {
        processing = true;
        const rawTitle = pageCache.title;
        const safeTitle = getSanitizedTitle(rawTitle);

        Logger.debug('Core', "userSettings:", JSON.stringify(userSettings));
        Logger.debug('Core', "pageCache:", JSON.stringify(pageCache));

        renderSkeletons();

        // 1. Kickstart IGDB immediately if enabled, so Steam/Metacritic can await its results
        const globalT0 = performance.now();
        const executionPromises = [];

        let igdbPromise = null;
        if (userSettings.igdb && !pageCache.igdb) {
            igdbPromise = SCRAPER_REGISTRY.igdb.fetch(rawTitle);
            pageCache.igdbPromise = igdbPromise;
        }

        // 2. Kickstart Steam immediately if enabled, so Metacritic/SteamDB/ProtonDB/GameStatus can await its promise
        let steamPromise = null;
        if ((userSettings.steam || userSettings.steamdb || userSettings.protondb || userSettings.gamestatus) && !pageCache.steam) {
            steamPromise = SCRAPER_REGISTRY.steam.fetch(rawTitle);
            pageCache.steamPromise = steamPromise;
        }

        userSettings.order.forEach(id => {
            const scraper = SCRAPER_REGISTRY[id];
            if (!scraper || !userSettings[id]) return;

            if (!pageCache[id]) {
                const t0 = performance.now();
                const fetchPromise = (id === 'igdb' && igdbPromise)
                    ? igdbPromise
                    : (id === 'steam' && steamPromise)
                        ? steamPromise
                        : (id === 'mc') ? scraper.fetch(safeTitle) : scraper.fetch(rawTitle);

                executionPromises.push(
                    fetchPromise.then(data => {
                        if (userSettings.debug) {
                            const ms = (performance.now() - t0).toFixed(0);
                            const status = (!data || data === 'error') ? '❌' : '✅';
                            status === '✅' ? Logger.timing(scraper.name || id, 'Finished', ms) : Logger.timing(scraper.name || id, 'Failed', ms);
                        }
                        pageCache[id] = data || 'error';
                        updateWidgetHTML(id, rawTitle);
                    }).catch(err => {
                        if (userSettings.debug) {
                            const ms = (performance.now() - t0).toFixed(0);
                            Logger.timing(scraper.name || id, 'Failed (error)', ms);
                        }
                        Logger.error('Pipeline', `Error scraping ${id}:`, err);
                        pageCache[id] = 'error';
                        updateWidgetHTML(id, rawTitle);
                    })
                );
            } else {
                updateWidgetHTML(id, rawTitle);
            }
        });

        if (executionPromises.length > 0) {
            Promise.allSettled(executionPromises).then(() => {
                if (userSettings.debug) {
                    const totalMs = (performance.now() - globalT0).toFixed(0);
                    Logger.success('Performance', `🎉 All processes finished! Total execution time: ${totalMs}ms`);
                }
                processing = false;
                if (userSettings.showSimilarGames) fetchSteamSimilarGames();
            });
        } else {
            processing = false;
            if (userSettings.showSimilarGames) fetchSteamSimilarGames();
        }
    }

    function updateWidgetHTML(id, originalTitle) {
        const scraper = SCRAPER_REGISTRY[id];
        if (!scraper) return;

        const data = pageCache[id];
        const html = scraper.render(data, originalTitle);

        const target = $(`#ci-widget-${id}`);
        if (target.length) {
            let isUnavailable = !html || html.trim() === '' || html.includes('Unavailable') || data === 'error' || data === null;
            if (!isUnavailable && data !== 'error' && data !== null) {
                // Future-proof auto-hide checks using raw object data rather than rendered HTML strings
                if (id === 'hltb' && data.main === '--' && data.extra === '--' && data.complete === '--') isUnavailable = true;
                if (id === 'mc' && data.critic === 'TBD' && data.user === 'TBD') isUnavailable = true;
                if (id === 'oc' && data.score === 'TBD') isUnavailable = true;
                if (id === 'protondb' && !data.linuxNative && (!data.tier || data.tier === 'pending') && data.deckCategory === 0) isUnavailable = true;
            }
            if (userSettings.autoHideUnavailable && isUnavailable) {
                target.fadeOut(200, function () { $(this).remove(); });
            } else if (html && html.trim() !== '') {
                target.fadeOut(200, function () {
                    $(this).replaceWith($(html).hide().fadeIn(300));
                });
            } else {
                target.fadeOut(200, function () { $(this).remove(); });
            }
        }
    }

    // --- IGDB Token Fetch ---
    async function getIGDBToken() {
        const clientId = userSettings.igdbClientId;
        const clientSecret = userSettings.igdbClientSecret;
        if (!clientId || !clientSecret) {
            Logger.debug('IGDB', 'Credentials not configured.');
            return null;
        }

        const cachedToken = GM_getValue('bl_igdb_oauth_token', null);
        const cachedExpiry = GM_getValue('bl_igdb_oauth_expiry', 0);

        if (cachedToken && cachedExpiry > Date.now() + 60000) {
            Logger.debug('IGDB', 'Using cached OAuth token.');
            return cachedToken;
        }

        Logger.debug('IGDB', 'Fetching new OAuth token from Twitch...');
        return new Promise(resolve => {
            GM_xmlhttpRequest({
                method: 'POST',
                url: `https://id.twitch.tv/oauth2/token?client_id=${encodeURIComponent(clientId)}&client_secret=${encodeURIComponent(clientSecret)}&grant_type=client_credentials`,
                onload: res => {
                    try {
                        if (res.status === 200) {
                            const json = JSON.parse(res.responseText);
                            if (json && json.access_token) {
                                const expiryTime = Date.now() + (json.expires_in * 1000);
                                GM_setValue('bl_igdb_oauth_token', json.access_token);
                                GM_setValue('bl_igdb_oauth_expiry', expiryTime);
                                Logger.debug('IGDB', 'OAuth token successfully cached.');
                                resolve(json.access_token);
                                return;
                            }
                        }
                        Logger.error('IGDB', "Failed to fetch token:", res.status, res.responseText);
                        resolve(null);
                    } catch (e) {
                        Logger.error('IGDB', "Error parsing OAuth token response:", e);
                        resolve(null);
                    }
                },
                timeout: 30000,
                ontimeout: err => {
                    Logger.error('IGDB', "OAuth token request timeout");
                    resolve(null);
                },
                onerror: err => {
                    Logger.error('IGDB', "OAuth token request error:", err);
                    resolve(null);
                }
            });
        });
    }

    async function fetchIGDBData(gameName) {
        return new Promise(async (resolve) => {
            if (pageCache.igdb !== null) {
                resolve(pageCache.igdb);
                return;
            }

            const igdbUrl = getIGDBLink();
            if (!igdbUrl) {
                Logger.debug('IGDB', 'No IGDB URL found on page.');
                pageCache.igdb = 'error';
                resolve('error');
                return;
            }

            const clientId = userSettings.igdbClientId;
            const clientSecret = userSettings.igdbClientSecret;
            if (!clientId || !clientSecret) {
                Logger.debug('IGDB', 'Credentials not configured.');
                pageCache.igdb = 'no_credentials';
                resolve('no_credentials');
                return;
            }

            const token = await getIGDBToken();
            if (!token) {
                Logger.debug('IGDB', 'Failed to obtain OAuth token.');
                pageCache.igdb = 'error';
                resolve('error');
                return;
            }

            let slug = null;
            const match = igdbUrl.match(/igdb\.com\/games\/([^/?#]+)/);
            if (match) {
                // Keep the slug exactly as-is from the IGDB URL.
                // IGDB uses --N suffixes (e.g. minecraft--1) as part of the actual slug.
                // Stripping them causes API queries to return 0 results.
                slug = match[1];
            }

            if (!slug) {
                Logger.debug('IGDB', 'Could not parse slug from IGDB URL.');
                pageCache.igdb = 'error';
                resolve('error');
                return;
            }

            Logger.debug('IGDB', 'Querying IGDB API for slug:', slug);
            GM_xmlhttpRequest({
                method: 'POST',
                url: 'https://api.igdb.com/v4/games',
                headers: {
                    'Client-ID': clientId,
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'text/plain'
                },
                data: `fields name, status, game_status.status, first_release_date, external_games.category, external_games.external_game_source, external_games.url, external_games.uid, websites.type, websites.url, themes.name, player_perspectives.name, videos.name, videos.video_id; where slug = "${slug}"; limit 1;`,
                onload: res => {
                    try {
                        if (res.status !== 200) {
                            if (res.status === 401 || res.status === 403) {
                                Logger.error('IGDB', "API returned 401/403. Clearing cached token.");
                                GM_setValue('bl_igdb_oauth_token', null);
                                GM_setValue('bl_igdb_oauth_expiry', 0);
                            }
                            Logger.error('IGDB', "API request failed with status:", res.status, res.responseText);
                            pageCache.igdb = 'error';
                            resolve('error');
                            return;
                        }

                        const games = JSON.parse(res.responseText);
                        if (games && games.length > 0) {
                            const game = games[0];
                            Logger.debug('IGDB', 'Found game details:', game);

                            let steamAppId = null;
                            if (game.external_games) {
                                const steamExt = game.external_games.find(g => g.external_game_source === 1);
                                if (steamExt && steamExt.uid) {
                                    steamAppId = steamExt.uid;
                                }
                            }
                            if (!steamAppId && game.websites) {
                                const steamWeb = game.websites.find(w => w.type === 13);
                                if (steamWeb && steamWeb.url) {
                                    const appMatch = steamWeb.url.match(/store\.steampowered\.com\/app\/(\d+)/i);
                                    if (appMatch) steamAppId = appMatch[1];
                                }
                            }

                            if (steamAppId && !pageCache.steamAppId) {
                                pageCache.steamAppId = steamAppId;
                                Logger.debug('IGDB', 'Found Steam AppID via IGDB API:', steamAppId);
                            }

                            // Extract store URLs for Global Consensus Widget
                            pageCache.storeUrls = {};
                            const checkStoreUrl = (url) => {
                                if (!url) return;
                                if (url.includes('gog.com/')) pageCache.storeUrls.gog = url;
                                else if (url.includes('store.epicgames.com/')) pageCache.storeUrls.epic = url;
                                else if (url.includes('xbox.com/')) pageCache.storeUrls.xbox = url;
                                else if (url.includes('store.playstation.com/')) pageCache.storeUrls.playstation = url;
                                else if (url.includes('apps.apple.com/') || url.includes('itunes.apple.com/')) {
                                    pageCache.storeUrls.apple = url;
                                    const match = url.match(/id(\d+)/);
                                    if (match) pageCache.appStoreId = match[1];
                                }
                            };
                            if (game.external_games) game.external_games.forEach(g => checkStoreUrl(g.url));
                            if (game.websites) game.websites.forEach(w => checkStoreUrl(w.url));

                            pageCache.igdb = game;
                            resolve(game);
                        } else {
                            Logger.debug('IGDB', 'No games found matching slug.');
                            pageCache.igdb = 'error';
                            resolve('error');
                        }
                    } catch (e) {
                        Logger.error('IGDB', "Exception parsing API response:", e);
                        pageCache.igdb = 'error';
                        resolve('error');
                    }
                },
                timeout: 30000,
                ontimeout: err => {
                    Logger.error('IGDB', "API request timeout");
                    pageCache.igdb = 'error';
                    resolve('error');
                },
                onerror: err => {
                    Logger.error('IGDB', "API request error:", err);
                    pageCache.igdb = 'error';
                    resolve('error');
                }
            });
        });
    }

    // --- Steam Fetch ---
    function getIGDBLink() {
        // Layer 1: Exact semantic match (text + URL pattern)
        const allLinks = document.querySelectorAll('a[href*="igdb.com/games/"]');
        for (const link of allLinks) {
            const parent = link.closest('p, div, li');
            if (parent && /More info.*IGDB/i.test(parent.textContent)) {
                return link.href;
            }
        }

        // Layer 2: Any igdb.com/games/ link on the page
        if (allLinks.length > 0) return allLinks[0].href;

        // Layer 3: Any igdb.com link with target="_blank"
        const fallback = document.querySelector('a[href*="igdb.com"][target="_blank"]');
        if (fallback) return fallback.href;

        // Layer 4: Search inside #game-body only
        const gameBody = document.querySelector('#game-body');
        if (gameBody) {
            const deepFallback = gameBody.querySelector('a[href*="igdb.com"]');
            if (deepFallback) return deepFallback.href;
        }

        // Layer 5 Backup: URL pattern slug matching
        const backloggdGameUrl = window.location.href;
        const slugMatch = backloggdGameUrl.match(/\/games\/([^/]+)/);
        if (slugMatch) {
            return `https://www.igdb.com/games/${slugMatch[1]}`;
        }

        return null;
    }

    function getBackloggdReleaseYear() {
        const yearEl = document.querySelector('a[href*="release_year:"]');
        if (yearEl) {
            const href = yearEl.getAttribute('href');
            const match = href.match(/release_year:(\d{4})/);
            if (match) return parseInt(match[1], 10);
        }
        return null;
    }

    async function searchSteamAppIdByTitle(gameName, backloggdYear = null) {
        // Helper to extract clean word tokens from a title
        const getWords = (title) => {
            return title.normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[\u2019]/g, "'")
                .replace(/[\u2013\u2014]/g, "-")
                .toLowerCase()
                .replace(/[^a-z0-9\s]/g, '')
                .split(/\s+/)
                .filter(w => w.length > 0);
        };

        // Helper to normalize Roman/Arabic sequel indicators
        const normalizeSequel = (w) => {
            const map = {
                '2': '2', 'ii': '2',
                '3': '3', 'iii': '3',
                '4': '4', 'iv': '4',
                '5': '5', 'v': '5',
                '6': '6', 'vi': '6',
                '7': '7', 'vii': '7',
                '8': '8', 'viii': '8',
                '9': '9', 'ix': '9',
                '10': '10', 'x': '10'
            };
            return map[w.toLowerCase()] || w.toLowerCase();
        };

        // Helper to detect sequel indicator mismatches (e.g. Row is "III" but Target is not)
        const isSequelMismatch = (targetWords, rowWords) => {
            const normTarget = targetWords.map(normalizeSequel);
            const normRow = rowWords.map(normalizeSequel);
            const normalizedSequelIndicators = ['2', '3', '4', '5', '6', '7', '8', '9', '10'];

            const targetSequels = normTarget.filter(w => normalizedSequelIndicators.includes(w));
            const rowSequels = normRow.filter(w => normalizedSequelIndicators.includes(w));

            // If the set of sequel indicators differs, it's a mismatch
            if (targetSequels.length !== rowSequels.length) return true;
            for (let i = 0; i < targetSequels.length; i++) {
                if (!rowSequels.includes(targetSequels[i])) return true;
            }
            return false;
        };

        return new Promise(resolve => {
            GM_xmlhttpRequest({
                method: "GET",
                url: `https://store.steampowered.com/search/?term=${encodeURIComponent(gameName)}&category1=998`,
                headers: { 'Cookie': 'wants_mature_content=1; birthtime=283993201; lastagecheckage=1-0-1980; mature_content=1;' },
                onload: res => {
                    try {
                        const doc = new DOMParser().parseFromString(res.responseText, "text/html");
                        const results = Array.from(doc.querySelectorAll('.search_result_row'));

                        const targetWords = getWords(gameName);
                        const targetTitle = targetWords.map(normalizeSequel).join('');

                        if (results.length === 0) {
                            Logger.debug('Core', 'No results found on Steam search.');
                            resolve(null);
                            return;
                        }

                        // Map rows to clean candidate objects with release years
                        const candidates = results.map(row => {
                            const titleEl = row.querySelector('.title');
                            if (!titleEl) return null;

                            const rowWords = getWords(titleEl.textContent);
                            const rowTitle = rowWords.map(normalizeSequel).join('');
                            const appId = row.dataset.dsAppid;

                            const releaseEl = row.querySelector('.search_released');
                            const releaseText = releaseEl ? releaseEl.textContent.trim() : '';
                            const yearMatch = releaseText.match(/\d{4}/);
                            const steamYear = yearMatch ? parseInt(yearMatch[0], 10) : null;

                            return {
                                row,
                                appId,
                                title: titleEl.textContent.trim(),
                                rowWords,
                                rowTitle,
                                steamYear
                            };
                        }).filter(Boolean);

                        // Tie-breaker picker helper
                        const getBestCandidate = (matched) => {
                            if (matched.length === 1) return matched[0];
                            if (backloggdYear) {
                                return matched.sort((a, b) => {
                                    const diffA = a.steamYear ? Math.abs(a.steamYear - backloggdYear) : 99;
                                    const diffB = b.steamYear ? Math.abs(b.steamYear - backloggdYear) : 99;
                                    return diffA - diffB;
                                })[0];
                            }
                            return matched[0];
                        };

                        // Pass 1: Strict Exact Match
                        const pass1Matches = candidates.filter(c => c.rowTitle === targetTitle);
                        if (pass1Matches.length > 0) {
                            const best = getBestCandidate(pass1Matches);
                            Logger.debug('Core', 'Found exact match(es) in search (Best year diff chosen):', best.title, '-> AppID:', best.appId);
                            resolve(best.appId);
                            return;
                        }

                        // Pass 2: Loose Match (starts with) with Sequel Guard
                        const pass2Matches = candidates.filter(c => {
                            if (c.rowTitle.startsWith(targetTitle) || targetTitle.startsWith(c.rowTitle)) {
                                if (isSequelMismatch(targetWords, c.rowWords)) {
                                    Logger.debug('Core', 'Skipping sequel mismatch during Pass 2:', c.rowTitle);
                                    return false;
                                }
                                return true;
                            }
                            return false;
                        });
                        if (pass2Matches.length > 0) {
                            const best = getBestCandidate(pass2Matches);
                            Logger.debug('Core', 'Found Pass 2 fuzzy match(es) (starts with):', best.title, '-> AppID:', best.appId);
                            resolve(best.appId);
                            return;
                        }

                        // Pass 3: Very Loose Match (includes) with Sequel Guard
                        const pass3Matches = candidates.filter(c => {
                            if (c.rowTitle.includes(targetTitle) || targetTitle.includes(c.rowTitle)) {
                                if (isSequelMismatch(targetWords, c.rowWords)) {
                                    Logger.debug('Core', 'Skipping sequel mismatch during Pass 3:', c.rowTitle);
                                    return false;
                                }
                                return true;
                            }
                            return false;
                        });
                        if (pass3Matches.length > 0) {
                            const best = getBestCandidate(pass3Matches);
                            Logger.debug('Core', 'Found Pass 3 fuzzy match(es) (includes):', best.title, '-> AppID:', best.appId);
                            resolve(best.appId);
                            return;
                        }



                        resolve(null);
                    } catch (e) {
                        Logger.error('Steam Integration', "Error parsing search results:", e);
                        resolve(null);
                    }
                },
                timeout: 30000,
                ontimeout: () => resolve(null),
                onerror: () => resolve(null)
            });
        });
    }

    async function fetchSteamData(appId) {
        return new Promise(resolve => {
            const countryParam = userSettings.steamCountry ? `&cc=${userSettings.steamCountry}` : '';
            const fetchHTML = new Promise(resHTML => {
                GM_xmlhttpRequest({
                    method: "GET",
                    url: `https://store.steampowered.com/app/${appId}${countryParam ? '?' + countryParam.substring(1) : ''}`,
                    headers: {
                        'Accept-Language': 'en-US,en;q=0.9',
                        'Cookie': 'wants_mature_content=1; birthtime=283993201; lastagecheckage=1-0-1980; mature_content=1;'
                    },
                    onload: res => {
                        try {
                            const doc = new DOMParser().parseFromString(res.responseText, "text/html");
                            const userReviews = doc.querySelector('#userReviews');

                            const mcLinkEl = doc.querySelector('#game_area_metalink a');
                            if (mcLinkEl && !pageCache.exactMcUrl) {
                                pageCache.exactMcUrl = mcLinkEl.href;
                            }

                            // Extract Tags
                            const tags = [];
                            const tagEls = doc.querySelectorAll('.app_tag');
                            for (let i = 0; i < tagEls.length; i++) {
                                const tagText = tagEls[i].textContent.trim();
                                // Skip the "+" or "+ Add your own tags" button
                                if (tagText && !tagText.startsWith('+') && !tagText.toLowerCase().includes('add your own') && !tags.includes(tagText)) {
                                    tags.push(tagText);
                                }
                            }

                            const extractNum = txt => txt?.match(/\(([\d,]+)\)/)?.[1] || 'N/A';
                            const recent = userReviews ? userReviews.querySelector('.user_reviews_summary_row:nth-child(1)') : null;
                            const all = userReviews ? userReviews.querySelector('.user_reviews_summary_row[itemprop="aggregateRating"]') : null;
                            const scrapedGameName = doc.querySelector('#appHubAppName')?.textContent?.trim() || 'Unknown Title';

                            // Extract Specs (Controller Support)
                            const specs = [];
                            const specEls = doc.querySelectorAll('.game_area_details_specs a.name');
                            for (let i = 0; i < specEls.length; i++) {
                                specs.push(specEls[i].textContent.trim());
                            }
                            let isControllerSupported = false;
                            if (specs.includes('Full Controller Support')) {
                                isControllerSupported = 'Full';
                            } else if (specs.includes('Partial Controller Support')) {
                                isControllerSupported = 'Partial';
                            }

                            // Check new React component props as fallback/primary
                            const controllerInfoEl = doc.querySelector('[data-featuretarget="store-sidebar-controller-support-info"]');
                            if (controllerInfoEl) {
                                try {
                                    const propsText = controllerInfoEl.getAttribute('data-props');
                                    if (propsText) {
                                        const props = JSON.parse(propsText.replace(/&quot;/g, '"'));
                                        if (props.bFullXboxControllerSupport === true) {
                                            isControllerSupported = 'Full';
                                        } else if (props.bPartialXboxControllerSupport === true && isControllerSupported !== 'Full') {
                                            isControllerSupported = 'Partial';
                                        }
                                    }
                                } catch (e) {
                                    Logger.debug('Core', "Error parsing controller props:", e);
                                }
                            }

                            // Check Early Access
                            const isEarlyAccess = doc.querySelector('.early_access_header') !== null;

                            // Extract Price
                            const discountPctEl = doc.querySelector('.discount_pct');
                            const originalPriceEl = doc.querySelector('.discount_original_price');
                            const finalPriceEl = doc.querySelector('.discount_final_price');
                            const normalPriceEl = doc.querySelector('.game_purchase_price');

                            let price = null;
                            if (discountPctEl && finalPriceEl) {
                                const pct = parseInt(discountPctEl.textContent.replace(/[^0-9]/g, ''), 10);
                                price = {
                                    discount_percent: pct,
                                    initial_formatted: originalPriceEl.textContent.trim(),
                                    final_formatted: finalPriceEl.textContent.trim()
                                };
                            } else if (normalPriceEl) {
                                price = {
                                    discount_percent: 0,
                                    initial_formatted: '',
                                    final_formatted: normalPriceEl.textContent.trim()
                                };
                            }

                            const isLinuxNativeHTML = !!doc.querySelector('.sysreq_tab[data-os="linux"], .sysreq_content[data-os="linux"]');

                            resHTML({
                                name: scrapedGameName,
                                tags: tags.slice(0, 6),
                                recent: { rating: recent?.querySelector('.game_review_summary')?.textContent, count: extractNum(recent?.querySelector('.responsive_hidden')?.textContent) },
                                all: { rating: all?.querySelector('.game_review_summary')?.textContent, count: extractNum(all?.querySelector('.responsive_hidden')?.textContent) },
                                price: price,
                                controller: isControllerSupported,
                                earlyAccess: isEarlyAccess,
                                linuxNative: isLinuxNativeHTML
                            });
                        } catch { resHTML(null); }
                    },
                    timeout: 30000,
                    ontimeout: () => resHTML(null),
                    onerror: () => resHTML(null)
                });
            });

            const fetchAppDetails = new Promise(resDetails => {
                GM_xmlhttpRequest({
                    method: "GET",
                    url: `https://store.steampowered.com/api/appdetails?appids=${appId}${countryParam}`,
                    onload: res => {
                        try {
                            const json = JSON.parse(res.responseText);
                            if (json && json[appId] && json[appId].success) {
                                const data = json[appId].data;

                                // Set Metacritic URL if available
                                if (data.metacritic && data.metacritic.url) {
                                    pageCache.exactMcUrl = data.metacritic.url;
                                }

                                let isControllerSupported = false;
                                if (data.categories && data.categories.some(c => c.id === 28)) {
                                    isControllerSupported = 'Full';
                                } else if (data.categories && data.categories.some(c => c.id === 18)) {
                                    isControllerSupported = 'Partial';
                                }
                                const isEarlyAccess = data.genres && data.genres.some(g => String(g.id) === "70");
                                const isLinuxNative = data.platforms && data.platforms.linux === true;

                                resDetails({
                                    price: data.price_overview,
                                    controller: isControllerSupported,
                                    earlyAccess: isEarlyAccess,
                                    linuxNative: isLinuxNative
                                });
                            } else {
                                resDetails(null);
                            }
                        } catch { resDetails(null); }
                    },
                    timeout: 30000,
                    ontimeout: () => resDetails(null),
                    onerror: () => resDetails(null)
                });
            });

            const fetchAPI = new Promise(resAPI => {
                GM_xmlhttpRequest({
                    method: "GET",
                    url: `https://store.steampowered.com/appreviews/${appId}?json=1&language=all&purchase_type=all&num_per_page=0`,
                    onload: res => {
                        try {
                            const json = JSON.parse(res.responseText);
                            if (json && json.query_summary) {
                                resAPI(json.query_summary);
                            } else {
                                resAPI(null);
                            }
                        } catch { resAPI(null); }
                    },
                    timeout: 30000,
                    ontimeout: () => resAPI(null),
                    onerror: () => resAPI(null)
                });
            });

            Promise.all([fetchHTML, fetchAppDetails, fetchAPI]).then(([htmlData, detailsData, apiData]) => {
                if (!htmlData && !detailsData && !apiData) {
                    resolve(null);
                    return;
                }

                // If HTML scrape fails, we can still construct a partial data object 
                // from AppDetails and API so the widget doesn't completely die
                let resultData = htmlData || {};

                if (detailsData) {
                    resultData.price = detailsData.price || resultData.price;
                    resultData.controller = typeof detailsData.controller !== 'undefined' ? detailsData.controller : resultData.controller;
                    resultData.earlyAccess = typeof detailsData.earlyAccess !== 'undefined' ? detailsData.earlyAccess : resultData.earlyAccess;
                }

                resultData.linuxNative = (detailsData && detailsData.linuxNative) || (htmlData && htmlData.linuxNative) || false;

                // Add SteamDB API stats if available
                if (apiData) {
                    resultData.api = {
                        total_reviews: apiData.total_reviews,
                        total_positive: apiData.total_positive,
                        review_score_desc: apiData.review_score_desc
                    };
                }
                resolve(Object.keys(resultData).length > 0 ? resultData : null);
            });
        });
    }

    async function fetchSteamIntegration(gameName) {
        if (pageCache.igdbPromise) {
            Logger.debug('Core', 'Awaiting igdbPromise for Steam AppID...');
            await pageCache.igdbPromise;
        } else if (userSettings.igdbClientId && userSettings.igdbClientSecret) {
            Logger.debug('Core', 'Triggering fetchIGDBData to obtain Steam AppID...');
            await fetchIGDBData(gameName);
        }

        if (pageCache.steamAppId) {
            Logger.debug('Core', 'Using cached Steam AppID:', pageCache.steamAppId);
            return fetchSteamData(pageCache.steamAppId);
        }

        const igdbUrl = getIGDBLink();

        // 1. Attempt exact extraction from IGDB page HTML
        if (igdbUrl) {
            Logger.debug('Core', 'Found IGDB URL. Attempting exact Steam link extraction from:', igdbUrl);
            const igdbAppId = await new Promise(resolve => {
                GM_xmlhttpRequest({
                    method: "GET",
                    url: igdbUrl,
                    headers: {
                        'User-Agent': navigator.userAgent,
                        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
                    },
                    onload: res => {
                        try {
                            if (res.status === 200) {
                                const match = res.responseText.match(/store\.steampowered\.com\/app\/(\d+)/i);
                                if (match && match[1]) {
                                    Logger.debug('Core', 'Extracted EXACT Steam AppID from IGDB:', match[1]);
                                    resolve(match[1]);
                                    return;
                                }
                                Logger.debug('Core', 'No Steam link found on IGDB page.');
                            } else {
                                Logger.debug('Warning', 'IGDB page fetch failed (status:', res.status, ').');
                            }
                        } catch (e) {
                            Logger.debug('Warning', 'IGDB page parsing error:', e);
                        }
                        resolve(null);
                    },
                    timeout: 30000,
                    ontimeout: (e) => {
                        Logger.debug('Warning', 'IGDB request timeout:', e);
                        resolve(null);
                    },
                    onerror: (e) => {
                        Logger.debug('Warning', 'IGDB request error:', e);
                        resolve(null);
                    }
                });
            });

            if (igdbAppId) {
                pageCache.steamAppId = igdbAppId;
                return fetchSteamData(igdbAppId);
            }
        }

        if (!userSettings.steamFuzzy) {
            Logger.debug('Error', 'IGDB extraction failed and Steam fuzzy search is disabled.');
            // We set steamFallback true so it shows the warning if we want, or maybe we just fail silently.
            // Since the user explicitly disabled it, maybe no warning is needed, but we'll leave it as an error.
            pageCache.steamFallback = true;
            return null;
        }

        // 2. Fallback: Search Steam store by title/slug
        let slug = null;
        if (igdbUrl) {
            const match = igdbUrl.match(/igdb\.com\/games\/([^/?#]+)/);
            if (match) {
                slug = match[1];
                Logger.debug('Core', 'Fallback: Extracted game slug from IGDB URL:', slug);
                slug = slug.replace(/--\d+$/, ''); // Clean duplicate index suffix
            }
        }

        const searchTerm = slug ? slug.replace(/-/g, ' ').replace(/\s+/g, ' ').trim() : gameName;
        Logger.debug('Core', 'Initiating matching search for term:', searchTerm);

        const backloggdYear = getBackloggdReleaseYear();
        if (backloggdYear) {
            Logger.debug('Core', 'Extracted Backloggd release year:', backloggdYear);
        }

        const appId = await searchSteamAppIdByTitle(searchTerm, backloggdYear);
        if (appId) {
            pageCache.steamAppId = appId;
            pageCache.steamFallback = true;
            return fetchSteamData(appId);
        }

        Logger.debug('Error', 'Failed to resolve Steam AppID.');
        pageCache.steamFallback = true;
        return null;
    }

    // --- Metacritic Fetch ---
    async function fetchMetacriticData(gameName) {
        if (!pageCache.mcPromise) {
            pageCache.mcPromise = _fetchMetacriticData(gameName);
        }
        return pageCache.mcPromise;
    }

    async function _fetchMetacriticData(gameName) {

        // Build a slug following Metacritic's actual rules:
        // - strip diacritics (NieR -> Nier)
        // - colons, en-dashes, em-dashes become spaces (then collapse to a single dash)
        // - dots become dashes (F.E.A.R. -> f-e-a-r)
        // - all other non-alphanumeric chars stripped
        function buildSlug(name, dotsAsDashes) {
            let s = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            s = s.replace(/[:\u2013\u2014\u2012]/g, ' ');  // colon / en-dash / em-dash → space
            if (dotsAsDashes) {
                s = s.replace(/\./g, '-');
            }
            s = s.replace(/[^a-z0-9 -]/gi, '');            // strip remaining specials
            s = s.trim().replace(/\s+/g, '-').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
            return s;
        }

        function scrapeMCPage(html, slug, expectedGameName, isSearchQuery) {
            const doc = new DOMParser().parseFromString(html, 'text/html');
            let metascore = 'N/A', userscore = 'N/A';
            let ldSuccess = false;
            let scrapedName = doc.querySelector('h1')?.textContent?.trim() || 'Unknown Title';

            // 1. Primary Layer: JSON-LD Schema Extraction
            try {
                const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
                ldScripts.forEach(script => {
                    try {
                        const json = JSON.parse(script.textContent);
                        const items = Array.isArray(json) ? json : [json];
                        items.forEach(item => {
                            if (item && (item['@type'] === 'VideoGame' || item['@type'] === 'SoftwareApplication' || item.aggregateRating)) {
                                if (item.name) scrapedName = item.name;
                                if (item.aggregateRating) {
                                    ldSuccess = true;
                                    if (item.aggregateRating.ratingValue) metascore = String(item.aggregateRating.ratingValue).trim();
                                }
                            }
                        });
                    } catch (e) { }
                });
            } catch (e) {
                Logger.debug('Metacritic', "JSON-LD extraction error:", e);
            }

            // Title Verification Safeguard (apply to all queries, including Search Queries, to prevent grabbing trending menu items)
            if (expectedGameName) {
                const normExpected = expectedGameName.toLowerCase().replace(/[^a-z0-9]/g, '');
                const normScraped = scrapedName.toLowerCase().replace(/[^a-z0-9]/g, '');
                if (!normScraped.includes(normExpected) && !normExpected.includes(normScraped) && normExpected.length > 3) {
                    Logger.warn('Metacritic Safeguard', `⛔ Blocked mismatched slug! Expected: "${expectedGameName}", Found on page: "${scrapedName}". Switching to Search Query...`);
                    return null;
                }
            }

            // 2. Secondary Layer: Modern React testid selectors
            doc.querySelectorAll('[data-testid="product-score"]').forEach(wrapper => {
                const header = wrapper.querySelector('[data-testid="global-score-header"]');
                const scoreVal = wrapper.querySelector('[data-testid="global-score-value"]');
                if (header && scoreVal) {
                    const typeText = header.textContent.trim().toLowerCase();
                    if (typeText.includes('meta') && metascore === 'N/A') metascore = scoreVal.textContent.trim();
                    else if (typeText.includes('user') && userscore === 'N/A') userscore = scoreVal.textContent.trim();
                }
            });

            // 3. Emergency Safety Net Layer: Legacy CSS classes & TBD checks
            if (metascore === 'N/A') {
                const metaEl = doc.querySelector('.c-productScoreInfo_scoreNumber span, [class*="c-productScoreInfo"] span, .metascore_w');
                if (metaEl) metascore = metaEl.textContent.trim();
                else if (doc.querySelector('[data-testid="product-score"]') || html.toLowerCase().includes('critic reviews are not available') || html.toLowerCase().includes('available after')) {
                    metascore = 'TBD';
                }
            }
            if (userscore === 'N/A') {
                const userEl = doc.querySelector('.c-siteReviewScore_user span, [class*="userScore"] span');
                if (userEl) userscore = userEl.textContent.trim();
                else if (doc.querySelector('[data-testid="product-score"]') || html.toLowerCase().includes('available after') || html.toLowerCase().includes('user score')) {
                    userscore = 'TBD';
                }
            }

            if (metascore === 'N/A' && userscore === 'N/A') return null;

            const finalUrl = `https://www.metacritic.com/game/${slug}/`;
            if (isSearchQuery) {
                Logger.info('Metacritic Scraper', `🔍 URL discovered via Automatic Search Query: /game/${slug}/`);
            }
            if (ldSuccess) {
                Logger.success('Metacritic Scraper', "Data loaded via JSON-LD Schema Extraction!", { critic: metascore, user: userscore, name: scrapedName, url: finalUrl });
            } else {
                Logger.info('Metacritic Scraper', "Data loaded via React/DOM Fallback", { critic: metascore, user: userscore, name: scrapedName, url: finalUrl });
            }

            return { critic: metascore, user: userscore, name: scrapedName, url: finalUrl };
        }

        function fetchSlug(slug, expectedGameName, isSearchQuery) {
            return new Promise(resolve => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: `https://www.metacritic.com/game/${slug}/`,
                    headers: { 'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en-US,en;q=0.9' },
                    onload: res => {
                        if (res.status === 404) { resolve(null); return; }
                        resolve(scrapeMCPage(res.responseText, slug, expectedGameName, isSearchQuery));
                    },
                    timeout: 30000,
                    ontimeout: () => resolve(null),
                    onerror: () => resolve(null)
                });
            });
        }

        function searchMetacriticSlug(gameName) {
            return new Promise(resolve => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: `https://www.metacritic.com/search/${encodeURIComponent(gameName)}/?page=1&category=13`,
                    headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' },
                    onload: res => {
                        if (res.status !== 200) { resolve(null); return; }
                        try {
                            const doc = new DOMParser().parseFromString(res.responseText, 'text/html');
                            const links = Array.from(doc.querySelectorAll('a[href*="/game/"]'));
                            const normQuery = gameName.toLowerCase().replace(/[^a-z0-9]/g, '');
                            for (const a of links) {
                                const href = a.getAttribute('href') || '';
                                const match = href.match(/\/game\/([a-z0-9-]+)\/?$/i);
                                if (match && match[1]) {
                                    const slug = match[1].toLowerCase();
                                    const linkText = (a.textContent || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                                    const altText = (a.querySelector('img')?.getAttribute('alt') || '').toLowerCase().replace(/[^a-z0-9]/g, '');
                                    const slugClean = slug.replace(/-/g, '');
                                    if (slug !== 'pc' && slug !== 'playstation-5' && slug !== 'xbox-series-x' && slug !== 'switch' && slug !== 'playstation-4' && slug !== 'xbox-one') {
                                        if (slugClean.includes(normQuery) || normQuery.includes(slugClean) || linkText.includes(normQuery) || altText.includes(normQuery)) {
                                            resolve(slug);
                                            return;
                                        }
                                    }
                                }
                            }
                        } catch (e) {
                            Logger.debug('Metacritic', "Search HTML parse error:", e);
                        }
                        resolve(null);
                    },
                    timeout: 15000,
                    ontimeout: () => resolve(null),
                    onerror: () => resolve(null)
                });
            });
        }

        // Attempt 1: If Steam is enabled and fetching, wait for it and use its exact Metacritic URL
        if (pageCache.steamPromise) {
            Logger.debug('Core', 'Awaiting steamPromise...');
            await pageCache.steamPromise;
            Logger.debug('Core', 'steamPromise resolved. exactMcUrl:', pageCache.exactMcUrl);
            if (pageCache.exactMcUrl) {
                const mcSlugMatch = pageCache.exactMcUrl.match(/metacritic\.com\/game\/(.+)/i);
                if (mcSlugMatch) {
                    let exactSlug = mcSlugMatch[1].split('?')[0]; // remove query params
                    exactSlug = exactSlug.replace(/\/$/, ''); // remove trailing slash

                    // The new Metacritic site removed platform prefixes (e.g., 'pc/hitman-3' -> 'hitman-3').
                    // Strip the platform prefix to ensure the URL loads correctly without relying on 301 redirects.
                    const parts = exactSlug.split('/');
                    if (parts.length > 1) {
                        exactSlug = parts[parts.length - 1]; // take the last part
                    }

                    Logger.debug('Core', 'Using exact Steam-provided MC slug:', exactSlug);
                    const result1 = await fetchSlug(exactSlug, gameName, false);
                    if (result1) {
                        return result1; // Success with official link
                    }
                }
            }
        }

        // If we reach here, the official Steam match failed or wasn't available.
        // We will now use fuzzy guessing and set the fallback warning.
        pageCache.mcFallback = true;
        Logger.debug('Core', 'Official Steam link missing/failed. Falling back to fuzzy guessing.');

        // Attempt 2: smart slug (handles NieR:Automata, Disco Elysium –, etc.)
        const slug1 = buildSlug(gameName, false);
        const result2 = await fetchSlug(slug1, gameName, false);
        if (result2) return result2;

        // Attempt 3: dots-as-dashes variant (handles F.E.A.R. → f-e-a-r)
        const slug2 = buildSlug(gameName, true);
        if (slug2 !== slug1) {
            const result3 = await fetchSlug(slug2, gameName, false);
            if (result3) return result3;
        }

        // Attempt 4: strip subtitle after colon/dash (e.g. "DOOM (2016)" → "doom")
        const slug3 = slug1.replace(/-\d+$/, '').replace(/-(?:the|a|an|of|and|or|in|on|for|to)-.*$/, slug1);
        if (slug3 !== slug1 && slug3.length > 2) {
            const result4 = await fetchSlug(slug3, gameName, false);
            if (result4) return result4;
        }

        // Attempt 5: Automatic Search Engine Query (Safety Net)
        Logger.debug('Core', 'Slug guessing returned 404 or blocked by Safeguard. Triggering Automatic Search Engine Query...');
        const searchSlug = await searchMetacriticSlug(gameName);
        if (searchSlug && searchSlug !== slug1 && searchSlug !== slug2) {
            const result5 = await fetchSlug(searchSlug, gameName, true);
            if (result5) return result5;
        }

        return null;
    }

    // --- HLTB Auto-Discovery Engine ---
    async function discoverHLTBEndpoint() {
        return new Promise((resolve) => {
            Logger.debug('HLTB Auto-Discovery', "Scanning howlongtobeat.com for updated API endpoint...");
            GM_xmlhttpRequest({
                method: "GET",
                url: "https://howlongtobeat.com/",
                headers: { "User-Agent": navigator.userAgent },
                onload: (res) => {
                    if (res.status !== 200) { resolve(null); return; }
                    const scriptMatches = res.responseText.match(/src="(\/_next\/static\/chunks\/pages\/_app-[^"]+\.js)"/);
                    const scriptUrl = scriptMatches ? `https://howlongtobeat.com${scriptMatches[1]}` : null;
                    if (!scriptUrl) {
                        const anyChunk = res.responseText.match(/src="(\/_next\/static\/chunks\/[^"]+\.js)"/);
                        if (!anyChunk) { resolve(null); return; }
                        checkScript(`https://howlongtobeat.com${anyChunk[1]}`);
                        return;
                    }
                    checkScript(scriptUrl);

                    function checkScript(url) {
                        GM_xmlhttpRequest({
                            method: "GET",
                            url: url,
                            headers: { "User-Agent": navigator.userAgent },
                            onload: (jsRes) => {
                                if (jsRes.status !== 200) { resolve(null); return; }
                                const apiMatch = jsRes.responseText.match(/concat\("(\/api\/[a-zA-Z0-9_-]+)"\)/) ||
                                    jsRes.responseText.match(/["'](\/api\/[a-zA-Z0-9_-]+)["']/);
                                if (apiMatch && apiMatch[1]) {
                                    const discovered = `https://howlongtobeat.com${apiMatch[1]}`;
                                    Logger.info('HLTB Auto-Discovery', `🔍 Discovered live API endpoint: ${discovered}`);
                                    GM_setValue('hltb_api_endpoint', discovered);
                                    resolve(discovered);
                                } else {
                                    resolve(null);
                                }
                            },
                            onerror: () => resolve(null)
                        });
                    }
                },
                onerror: () => resolve(null)
            });
        });
    }

    // --- HLTB Fetch ---
    async function fetchHLTBData(gameName) {
        return new Promise(async (resolve) => {
            let hltbUrl = GM_getValue('hltb_api_endpoint', 'https://howlongtobeat.com/api/bleed');

            // Clean the game title
            const appNameString = gameName.normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace("\u2019", "'")
                .replace(/[^a-z _0-9`~!@#$%^&*()_=+|\\\]}[{;:',<.>/?-]/gi, '');

            let hltbToken = null;
            let hltbhpKey = null;
            let hltbhpVal = null;

            try {
                // Step 1: Initialize token and security keys
                let initRes = await new Promise((resResolve, resReject) => {
                    GM_xmlhttpRequest({
                        method: "GET",
                        url: hltbUrl + "/init?t=" + Date.now(),
                        headers: {
                            "Accept": "*/*",
                            "User-Agent": navigator.userAgent,
                            "Referer": "https://howlongtobeat.com/?q="
                        },
                        onload: (res) => resResolve(res),
                        timeout: 30000,
                        ontimeout: (err) => resReject(err),
                        onerror: (err) => resReject(err)
                    });
                });

                // Safety Net: If endpoint returned 404, trigger Auto-Discovery Engine!
                if (initRes.status === 404) {
                    Logger.info('HLTB Scraper', "Cached endpoint returned 404! Triggering Auto-Discovery Engine...");
                    const discovered = await discoverHLTBEndpoint();
                    if (discovered) {
                        hltbUrl = discovered;
                        initRes = await new Promise((resResolve, resReject) => {
                            GM_xmlhttpRequest({
                                method: "GET",
                                url: hltbUrl + "/init?t=" + Date.now(),
                                headers: { "Accept": "*/*", "User-Agent": navigator.userAgent, "Referer": "https://howlongtobeat.com/?q=" },
                                onload: (res) => resResolve(res),
                                timeout: 30000,
                                ontimeout: (err) => resReject(err),
                                onerror: (err) => resReject(err)
                            });
                        });
                    }
                }

                if (initRes && initRes.status === 200) {
                    const data = JSON.parse(initRes.responseText);
                    if (data && data.token) {
                        hltbToken = data.token;
                        hltbhpKey = data.hpKey;
                        hltbhpVal = data.hpVal;
                    }
                }
            } catch (error) {
                Logger.debug('Warning', '[HLTB] Init request failed. Proceeding without token:', error);
            }

            // Step 2: Formulate the search payload
            const hltbQueryObj = {
                searchType: "games",
                searchTerms: appNameString.toLowerCase().split(/\s+/).filter(w => w.length > 0),
                searchPage: 1,
                size: 20,
                searchOptions: {
                    games: {
                        userId: 0,
                        platform: "",
                        sortCategory: "popular",
                        rangeCategory: "main",
                        rangeTime: { min: null, max: null },
                        gameplay: { perspective: "", flow: "", genre: "", difficulty: "" },
                        rangeYear: { min: "", max: "" },
                        modifier: ""
                    },
                    users: { sortCategory: "postcount" },
                    lists: { sortCategory: "follows" },
                    filter: "",
                    sort: 0,
                    randomizer: 0
                },
                useCache: false
            };

            if (hltbhpKey) {
                hltbQueryObj[hltbhpKey] = hltbhpVal;
            }
            const hltbQuery = JSON.stringify(hltbQueryObj);

            // Step 3: Perform search request
            GM_xmlhttpRequest({
                method: "POST",
                url: hltbUrl,
                data: hltbQuery,
                headers: {
                    "User-Agent": navigator.userAgent,
                    "Content-Type": "application/json",
                    "Origin": "https://howlongtobeat.com",
                    "Referer": "https://howlongtobeat.com/",
                    "x-auth-token": hltbToken,
                    "x-hp-key": hltbhpKey,
                    "x-hp-val": hltbhpVal
                },
                onload: (response) => {
                    try {
                        if (response.status !== 200) {
                            Logger.debug('Warning', '[HLTB] Non-200 search response:', response.status);
                            resolve(null);
                            return;
                        }

                        const hltb = JSON.parse(response.responseText);
                        if (!hltb || hltb.count === 0) {
                            Logger.debug('Core', '] No matches found for:', appNameString);
                            resolve(null);
                            return;
                        }

                        // Match logic: find exact matching game_name, or default to first result
                        let n = -1;
                        const loop = hltb.count;
                        for (let i = 0; i < loop; i++) {
                            const hltbName = hltb.data[i].game_name;
                            if (hltbName.toLowerCase() === appNameString.toLowerCase()) {
                                n = i;
                                break;
                            }
                        }

                        if (n === -1) {
                            // Title Verification Safeguard: check word tokens before accepting result #0!
                            const clean = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
                            const expClean = clean(gameName);
                            const expWords = expClean.split(/\s+/).filter(w => w.length > 1);
                            const topClean = clean(hltb.data[0].game_name);
                            const topWords = topClean.split(/\s+/).filter(w => w.length > 1);

                            let isValid = topClean === expClean;
                            if (!isValid && expWords.length > 0 && topWords.length > 0) {
                                const matchedWords = expWords.filter(w => topWords.includes(w) || topWords.some(tw => tw.startsWith(w) || w.startsWith(tw)));
                                const ratio = matchedWords.length / expWords.length;
                                if (ratio >= 0.75) isValid = true;
                            }

                            if (!isValid) {
                                Logger.warn('HLTB Safeguard', `⛔ Blocked mismatched search result! Top result was "${hltb.data[0].game_name}" (Expected: "${gameName}")`);
                                resolve(null);
                                return;
                            }

                            pageCache.hltbFallback = true;
                            n = 0;
                        } else {
                            pageCache.hltbFallback = false;
                        }

                        const matchData = hltb.data[n];
                        Logger.debug('Core', '] Found matching game:', matchData.game_name);

                        // Format helper for converting seconds -> hours (rounded to closest 0.5, displaying as 1/2)
                        const formatTime = (seconds) => {
                            if (!seconds) return '--';
                            let hours = seconds / 60 / 60;
                            hours = Math.round(hours * 2) / 2; // Round to nearest 0.5
                            if (hours === 0) return '--';
                            return hours.toString().replace(".5", "\u00BD") + " h";
                        };

                        const mainStory = formatTime(matchData.comp_main);
                        const mainSides = formatTime(matchData.comp_plus);
                        const completionist = formatTime(matchData.comp_100);

                        Logger.success('HLTB Scraper', "Data loaded via verified endpoint!", { main: mainStory, extra: mainSides, complete: completionist, endpoint: hltbUrl });
                        resolve({ main: mainStory, extra: mainSides, complete: completionist, name: matchData.game_name });
                    } catch (e) {
                        Logger.error('HLTB', "Error parsing search results:", e);
                        resolve(null);
                    }
                },
                timeout: 30000,
                ontimeout: (err) => {
                    Logger.error('HLTB', "Search network timeout");
                    resolve(null);
                },
                onerror: (err) => {
                    Logger.error('HLTB', "Search network error:", err);
                    resolve(null);
                }
            });
        });
    }

    // --- Initialization ---
    let observerTimeout;
    const debouncedMainExecutor = () => {
        clearTimeout(observerTimeout);
        observerTimeout = setTimeout(() => {
            if (document.querySelector('#game-body')) mainExecutor();
        }, 150);
    };

    new MutationObserver(mutations => {
        debouncedMainExecutor();
    }).observe(document.documentElement, OBSERVER_CONFIG);

    /* --- [SEC-11] INTEGRATION: GLOBAL CONSENSUS --- */
    async function fetchGlobalConsensusData(gameName) {
        return new Promise(async (resolve) => {
            if (pageCache.igdbPromise) {
                Logger.debug('Consensus', "Awaiting igdbPromise for store URLs...");
                await pageCache.igdbPromise;
            }

            if (!pageCache.storeUrls || Object.keys(pageCache.storeUrls).length === 0) {
                Logger.debug('Consensus', "⚠️ No external store URLs from IGDB (Steam-only or indie game) — will still show Backloggd/Steam/Metacritic.");
            } else {
                Logger.debug('Consensus', "🗺️ Store URLs from IGDB:", JSON.stringify(pageCache.storeUrls));
            }

            const results = {};
            const promises = [];

            const createFetchPromise = (storeName, url, parser) => {
                Logger.debug('Consensus', `Fetching ${storeName} from: ${url}`);
                const t0 = performance.now();
                return new Promise((res) => {
                    GM_xmlhttpRequest({
                        method: "GET",
                        url: url,
                        headers: {
                            'User-Agent': navigator.userAgent,
                            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                            'Accept-Language': 'en-US,en;q=0.5'
                        },
                        timeout: 10000,
                        onload: (response) => {
                            if (response.status >= 200 && response.status < 300) {
                                try {
                                    const ms = (performance.now() - t0).toFixed(0);
                                    const parsed = parser(response.responseText);
                                    if (parsed) {
                                        results[storeName] = { ...parsed, url };
                                        if (userSettings.debug) {
                                            Logger.success('⏱️ Consensus', `${storeName.padEnd(12)}  ${ms}ms`, parsed);
                                        }
                                    } else {
                                        Logger.warn('Consensus', `${storeName} fetched in ${ms}ms but regex parser found no rating data.`);
                                    }
                                } catch (e) {
                                    Logger.error('Consensus', `Error parsing ${storeName}:`, e);
                                }
                            } else {
                                const ms = (performance.now() - t0).toFixed(0);
                                Logger.error('Consensus', `${storeName} returned HTTP ${response.status} in ${ms}ms`);
                            }
                            res();
                        },
                        ontimeout: () => {
                            Logger.warn('Consensus', `${storeName} timed out after 10000ms.`);
                            res();
                        },
                        onerror: (err) => {
                            Logger.error('Consensus', `${storeName} request error:`, err);
                            res();
                        }
                    });
                });
            };

            if (pageCache.storeUrls.gog) {
                promises.push(createFetchPromise('gog', pageCache.storeUrls.gog, (html) => {
                    const jsonldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
                    if (jsonldMatch) {
                        for (const block of jsonldMatch) {
                            if (block.includes('ratingValue') || block.includes('aggregateRating')) {
                                const content = block.replace(/<script[^>]*>/, '').replace(/<\/script>/, '');
                                const parsed = JSON.parse(content);
                                const items = Array.isArray(parsed) ? parsed : [parsed];
                                for (const item of items) {
                                    if (item.aggregateRating && item.aggregateRating.ratingValue) {
                                        const rating = parseFloat(item.aggregateRating.ratingValue);
                                        if (rating > 0) {
                                            return {
                                                ratingValue: rating,
                                                reviewCount: parseInt(item.aggregateRating.reviewCount || item.aggregateRating.ratingCount || 0, 10),
                                                maxRating: 5
                                            };
                                        }
                                    }
                                }
                            }
                        }
                    }
                    return null;
                }));
            }

            if (!pageCache.xboxPromise && pageCache.storeUrls.xbox) {
                // Fallback for cases where Xbox widget is entirely disabled but URL is present
                promises.push(createFetchPromise('xbox', pageCache.storeUrls.xbox, (html) => {
                    const xboxRatingValue = html.match(/<meta[^>]+itemprop="ratingValue"[^>]+content="([\d.]+)"/i) || html.match(/ratingValue["':\s]+([\d.]+)/i) || html.match(/"averageRating":([\d.]+)/i) || html.match(/averageRating["':\s]+([\d.]+)/i);
                    const xboxRatingCount = html.match(/<meta[^>]+itemprop="ratingCount"[^>]+content="(\d+)"/i) || html.match(/ratingCount["':\s]+(\d+)/i);
                    if (xboxRatingValue) {
                        const rating = parseFloat(xboxRatingValue[1]);
                        if (rating > 0) {
                            return {
                                ratingValue: rating,
                                reviewCount: xboxRatingCount ? parseInt(xboxRatingCount[1], 10) : 0,
                                maxRating: 5
                            };
                        }
                    }
                    return null;
                }));
            }

            if (pageCache.storeUrls.playstation) {
                promises.push(createFetchPromise('playstation', pageCache.storeUrls.playstation, (html) => {
                    const psScore = html.match(/"averageRating":([\d.]+)/) || html.match(/"score":([\d.]+)/) || html.match(/"ratingValue":"?([\d.]+)"?/);
                    const psCount = html.match(/"totalRatingsCount":(\d+)/) || html.match(/"count":(\d+)/) || html.match(/"reviewCount":(\d+)/);
                    if (psScore) {
                        const rating = parseFloat(psScore[1]);
                        if (rating > 0) {
                            return {
                                ratingValue: rating,
                                reviewCount: psCount ? parseInt(psCount[1], 10) : 0,
                                maxRating: 5
                            };
                        }
                    }
                    return null;
                }));
            }

            await Promise.allSettled(promises);

            // Extract Backloggd's own rating directly from the current page's JSON-LD — zero network cost!
            try {
                const ldScript = document.querySelector('script[type="application/ld+json"]');
                if (ldScript) {
                    const ldData = JSON.parse(ldScript.textContent);
                    if (ldData && ldData['@type'] === 'AggregateRating' && ldData.ratingValue && ldData.ratingCount) {
                        const rv = parseFloat(ldData.ratingValue);
                        const rc = parseInt(ldData.ratingCount, 10);
                        if (rv > 0 && rc > 0) {
                            results['backloggd'] = {
                                ratingValue: parseFloat(rv.toFixed(2)),
                                reviewCount: rc,
                                maxRating: 5,
                                url: window.location.href
                            };
                            Logger.success('Consensus', 'Backloggd rating extracted from page JSON-LD:', results['backloggd']);
                        }
                    }
                }
            } catch (e) {
                Logger.warn('Consensus', "⚠️ Could not extract Backloggd rating from JSON-LD:", e);
            }

            // Wait for Steam Promise to ensure we can pull from pageCache.steam directly!
            if (pageCache.steamPromise) {
                Logger.debug('Consensus', 'Awaiting steamPromise to pull Steam rating silently...');
                await pageCache.steamPromise;
                if (pageCache.steam && pageCache.steam !== 'error' && pageCache.steam.api) {
                    const { total_positive, total_reviews } = pageCache.steam.api;
                    if (total_reviews > 0) {
                        const pct = (total_positive / total_reviews) * 100;
                        results['steam'] = {
                            ratingValue: parseFloat(pct.toFixed(1)),
                            reviewCount: total_reviews,
                            maxRating: 100,
                            url: pageCache.steamAppId ? `https://store.steampowered.com/app/${pageCache.steamAppId}` : ''
                        };
                        Logger.success('Consensus', 'Steam successfully extracted silently from cache:', results['steam']);
                    }
                }
            }

            // Wait for Xbox Promise to pull Xbox rating silently!
            if (pageCache.xboxPromise) {
                Logger.debug('Consensus', 'Awaiting xboxPromise to pull Xbox rating silently...');
                const xboxResult = await pageCache.xboxPromise;
                if (xboxResult && xboxResult !== 'error' && xboxResult !== 'disabled') {
                    if (xboxResult.rating && xboxResult.reviewCount > 0) {
                        results['xbox'] = {
                            ratingValue: xboxResult.rating,
                            reviewCount: xboxResult.reviewCount,
                            maxRating: 5,
                            url: xboxResult.url || ''
                        };
                        Logger.success('Consensus', 'Xbox successfully extracted silently from cache:', results['xbox']);
                    }
                }
            }

            // Wait for Metacritic Promise to pull Metascore silently!
            if (pageCache.mcPromise) {
                Logger.debug('Consensus', 'Awaiting mcPromise to pull Metacritic rating silently...');
                const mcResult = await pageCache.mcPromise;
                Logger.debug('Consensus', 'Metacritic raw result:', mcResult);
                if (mcResult && mcResult !== 'error' && mcResult.critic && mcResult.critic !== 'N/A') {
                    if (mcResult.critic === 'TBD' && mcResult.user === 'TBD') {
                        Logger.warn('Consensus', 'Metacritic result has both Critic and User as TBD. Skipping.');
                    } else {
                        results['metacritic'] = {
                            critic: mcResult.critic === 'TBD' ? 'TBD' : parseFloat(mcResult.critic),
                            user: mcResult.user && mcResult.user !== 'N/A' ? (mcResult.user === 'TBD' ? 'TBD' : parseFloat(mcResult.user)) : null,
                            maxRating: 100,
                            url: mcResult.url || ''
                        };
                        Logger.success('Consensus', 'Metacritic successfully extracted silently from cache:', results['metacritic']);
                    }
                } else {
                    Logger.warn('Consensus', 'Metacritic result had no usable critic score. Fields:', mcResult ? Object.keys(mcResult) : 'null');
                }
            }

            // Wait for OpenCritic Promise to pull score silently!
            if (pageCache.ocPromise) {
                Logger.debug('Consensus', 'Awaiting ocPromise to pull OpenCritic rating silently...');
                const ocResult = await pageCache.ocPromise;
                Logger.debug('Consensus', 'OpenCritic raw result:', ocResult);
                if (ocResult && ocResult !== 'error' && ocResult.score && ocResult.score !== 'TBD') {
                    results['opencritic'] = {
                        score: ocResult.score === 'TBD' ? 'TBD' : parseFloat(ocResult.score),
                        recommended: ocResult.recommended === 'TBD' ? 'TBD' : parseFloat(ocResult.recommended),
                        maxRating: 100,
                        url: ocResult.url || ''
                    };
                    Logger.success('Consensus', 'OpenCritic successfully extracted silently from cache:', results['opencritic']);
                } else {
                    Logger.warn('Consensus', 'OpenCritic result had no usable score. Fields:', ocResult ? Object.keys(ocResult) : 'null');
                }
            }

            // Kickstart mobile fetchers if widgets are disabled but they exist
            if (pageCache.storeUrls && pageCache.storeUrls.apple && !pageCache.appstorePromise) {
                SCRAPER_REGISTRY.appstore.fetch(gameName);
            }
            if (pageCache.googlePlayAppId && !pageCache.googleplayPromise) {
                SCRAPER_REGISTRY.googleplay.fetch(gameName);
            }

            // Wait for App Store Promise silently!
            if (pageCache.appstorePromise) {
                Logger.debug('Consensus', 'Awaiting appstorePromise to pull App Store rating silently...');
                const appStoreResult = await pageCache.appstorePromise;
                if (appStoreResult && appStoreResult !== 'error' && appStoreResult.rating) {
                    results['appstore'] = {
                        ratingValue: parseFloat(appStoreResult.rating),
                        reviewCount: parseInt(appStoreResult.reviews, 10) || 0,
                        maxRating: 5,
                        url: appStoreResult.url || ''
                    };
                    Logger.success('Consensus', 'App Store successfully extracted silently from cache:', results['appstore']);
                }
            }

            // Wait for Google Play Promise silently!
            if (pageCache.googleplayPromise) {
                Logger.debug('Consensus', 'Awaiting googleplayPromise to pull Play Store rating silently...');
                const playResult = await pageCache.googleplayPromise;
                if (playResult && playResult !== 'error' && playResult.rating) {
                    results['googleplay'] = {
                        ratingValue: parseFloat(playResult.rating),
                        reviewCount: parseInt(playResult.reviewsCount || 0, 10),
                        maxRating: 5,
                        url: playResult.url || ''
                    };
                    Logger.success('Consensus', 'Google Play successfully extracted silently from cache:', results['googleplay']);
                }
            }

            if (Object.keys(results).length > 0) {
                Logger.success('Global Consensus Scraper', "Final Data extracted:", results);
                resolve(results);
            } else {
                Logger.error('Consensus', 'All scrapers returned null or failed.');
                resolve('error');
            }
        });
    }

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') mainExecutor();
    });

    window.addEventListener('DOMContentLoaded', mainExecutor);
    mainExecutor();
})();

