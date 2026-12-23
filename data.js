// how to edit your portfolio content
// edit any text inside the quotes below and save the file
// set visible to false on any project timeline item or skill group to hide it without deleting it
// set featured to true on up to three projects to show them on the home page
// sort date controls newest and oldest sorting using year and month like 2026 12
// relevance controls default sorting with higher numbers shown first
// this file uses plain javascript so it works when opened locally and on github pages

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Goh Wei Li',
    brandRole: 'Game Design & Code',
    role: 'Game Development & Technology Student',
    pageTitle: 'Goh Wei Li | Game Design and Programming',
    bio: 'Year 2 student at Nanyang Polytechnic studying Game Development & Technology. I focus on game design and gameplay programming, mostly building gameplay systems, level blockouts, NPC AI, and shaders. I also worked on a Meta Quest VR game that shipped on the Meta Store.',
    aboutLead: 'I like building gameplay systems, NPC AI, and level designs that feel good to play and make sense to the player. Former ITE Top Student, currently in Year 2 at Nanyang Polytechnic.',
    location: 'Yishun, Singapore',
    timezone: 'Asia/Singapore',
    timezoneLabel: 'SGT',
    achievements: [
      "NYP Director's List (x2)",
      'ITE Top Student'
    ]
  },

  contact: {
    email: 'gohweili280@gmail.com',
    phone: '+65 8889 5562',
    github: 'https://github.com/weili4',
    linkedin: 'https://www.linkedin.com/in/wei-li-goh-598117271/',
    resumePdf: 'assets/GohWeiLi_Resume.pdf'
  },

  about: {
    timeline: [
      {
        visible: true,
        current: true,
        year: '2025 - 2028',
        title: 'Nanyang Polytechnic, Diploma in Game Development & Technology',
        description: "3-year full-time diploma (C70). Cumulative GPA 3.88. Director's List for Sem 2 2025/26 and Sem 1 2026/27.",
        distinctions: '6 Distinctions: DX1135 Game Project Management, DX1137 CG Simulation Project, DX1226 2D Game Engine Application, DX1227 Gameplay Programming, DX1228 Game Physics Programming, DX1231 2D Game Project.'
      },
      {
        visible: true,
        current: false,
        year: '2024',
        title: 'Vthere Studios, Game Developer Intern',
        description: 'ITE internship working on The Mysterious Case of the Stolen Artefact for Meta Quest. I coded the teleport anchors, NPC movement and head/eye tracking, and scene transitions in Unity using Agile and Plastic SCM, and helped optimise scenes for Meta Quest 3.'
      },
      {
        visible: true,
        current: false,
        year: '2022 - 2025',
        title: 'ITE College Central, Higher Nitec in Immersive Applications & Game',
        description: 'GPA 3.9. Fast-tracked in 2.5 years and graduated as Top Student of the Course.'
      },
      {
        visible: true,
        current: false,
        year: '2023',
        title: 'Google IT Support Certificate',
        description: 'Coursera certificate covering networking, systems administration, and troubleshooting.'
      }
    ],

    skills: [
      {
        visible: true,
        group: 'Engines & Graphics',
        items: ['Unity 6', 'URP', 'Unreal Engine 5', 'OpenGL', 'HLSL / ShaderLab', 'PICO-8', 'Blender (basic)']
      },
      {
        visible: true,
        group: 'Programming',
        items: ['C#', 'C++', 'Kotlin', 'Jetpack Compose', 'Python', 'Lua', 'HTML / CSS / JS', 'SQL', 'Winsock / TCP']
      },
      {
        visible: true,
        group: 'Design & Workflow',
        items: ['Game Design', 'Level Design', 'Blockout', 'GDD', 'Git', 'Plastic SCM', 'Agile / Trello', 'Audacity']
      }
    ]
  },

  filters: [
    { id: 'all', label: 'All' },
    { id: 'gameplay', label: 'Gameplay' },
    { id: 'vr', label: 'VR' },
    { id: 'shaders-cpp', label: 'C++ & OpenGL' },
    { id: 'level-design', label: 'Level Design' }
  ],

  projects: [
    {
      id: 'vthere-vr',
      visible: true,
      featured: true,
      featuredTag: 'Shipped VR',
      relevance: 100,
      sortDate: '2024-12',
      sides: 12,
      thumb: 'assets/media/vthere-victoria.jpg',
      categories: ['vr', 'gameplay'],
      status: 'Shipped',
      title: 'The Mysterious Case of the Stolen Artefact',
      summary: 'Meta Quest VR museum mystery game I worked on during my ITE internship at Vthere Studios.',
      role: 'VR Programmer Intern',
      stack: 'Unity, C#, Meta Quest 3, Plastic SCM',
      year: '2024',
      overview: 'This was my ITE internship project at Vthere Studios. We had to turn an early VR prototype into a finished Meta Quest game for the Meta Store, and I handled the core VR interactions, NPC systems, and scene transitions.',
      built: [
        'Teleport anchor system for guided movement around the museum',
        'NPC movement and pathing across different exhibits',
        'NPC head and eye rotation tracking so characters look at the player',
        'Scene transitions and Meta Quest 3 scene optimisation',
        'Integrating rigged 3D characters and baked lighting with the artists'
      ],
      notBuilt: 'VR locomotion rig, non-UI dialogue backend, and lip sync came from Unity Asset Store packages. All 3D art and character models were made by colleagues at Vthere Studios.',
      link: {
        label: 'Meta Quest Store',
        url: 'https://www.meta.com/experiences/mysterious-case-of-the-stolen-artefact/8685800541517208/'
      },
      media: [
        { type: 'image', src: 'assets/media/vthere-victoria.jpg', caption: 'Victoria Dock scene in VR' },
        { type: 'image', src: 'assets/media/vthere-chinatown.jpg', caption: 'Chinatown exhibit scene' },
        { type: 'image', src: 'assets/media/vthere-bouncer.jpg', caption: 'NPC character with head and eye tracking' },
        { type: 'image', src: 'assets/media/vthere-guide.jpg', caption: 'Museum guide NPC waving with rigged animation' }
      ]
    },
    {
      id: 'nyp-cloud-game',
      visible: true,
      featured: true,
      featuredTag: 'Unity 6',
      relevance: 95,
      sortDate: '2026-12',
      sides: 9,
      thumb: 'assets/media/cloud-1.png',
      categories: ['gameplay'],
      status: 'Public Repo',
      title: 'NYP Cloud Computing Game',
      summary: 'Unity 6 WebGL game for NYP Open House 2027 backed by Cloud Run and Vertex AI.',
      role: 'Gameplay Programmer & Designer',
      stack: 'Unity 6, C#, WebGL, Git',
      year: 'Sep - Dec 2026',
      overview: 'A club project with the NYP Cloud Computing Club for NYP Open House 2027. We wanted a browser-playable game visitors could try right away, so I worked on the gameplay systems, minigame, dialogue, and overall game feel.',
      built: [
        'Cut the Wires, a 5-level Bezier puzzle minigame',
        'Dialogue system, camera shakes, cutscenes, minimap, and NPC AI',
        '128x128 blinking pixel-art character portraits',
        'WebGL build integration using our team Git workflow'
      ],
      notBuilt: 'Cloud Run hosting and Vertex AI backend services were built with teammates in the NYP Cloud Computing Club.',
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/NYPCloudComputingGame/NYPCloudComputingGame'
      },
      media: [
        { type: 'image', src: 'assets/media/cloud-1.png', caption: 'Main menu screen' },
        { type: 'image', src: 'assets/media/cloud-2.png', caption: 'Dialogue and character portrait' },
        { type: 'image', src: 'assets/media/cloud-3.png', caption: 'Main scene' },
        { type: 'image', src: 'assets/media/cloud-4.png', caption: 'Cut the Wires minigame' }
      ]
    },
    {
      id: '2d-game-dx1231',
      visible: true,
      featured: true,
      featuredTag: 'Unity 6',
      relevance: 90,
      sortDate: '2026-08',
      sides: 8,
      thumb: 'assets/media/2d-wiu-1.png',
      categories: ['gameplay'],
      status: 'Public Repo',
      title: '2D Game Project',
      summary: 'Team 2D platformer in Unity where you switch between characters with different abilities.',
      role: 'Gameplay & Systems Programmer',
      stack: 'Unity 6, C#, ShaderLab, Audacity',
      year: 'Aug 2026',
      overview: 'A team school project where we had to put everything we learned in Unity together. We went with a 2D platformer where you switch between different characters, each with their own abilities. I built the character switching and ability systems, helped with dialogue, and edited the game trailer.',
      built: [
        'Character switching system and character ability system',
        'Helped on the dialogue system, enemy AI state machines, and loot drops',
        'SpriteHitFlash.shader for hit feedback and audio mixing in Audacity',
        'Game trailer edited in Premiere Pro'
      ],
      notBuilt: 'Team coursework project. I did not make the inventory system, pickups, or the boss, and I did not make each character ability itself, only the ability system. Other gameplay modules, levels, and art were made by my teammates.',
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/weili4/BOOM_TEAM_3_UNITY_WIU'
      },
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/oPE5fhjjo04', caption: 'Game trailer' },
        { type: 'image', src: 'assets/media/2d-wiu-1.png', caption: 'Dialogue UI' },
        { type: 'image', src: 'assets/media/2d-wiu-2.png', caption: 'Level screenshot' },
        { type: 'image', src: 'assets/media/2d-wiu-3.png', caption: 'Barbara using the dash ability' }
      ]
    },
    {
      id: '3d-fps-systems',
      visible: true,
      featured: false,
      relevance: 86,
      sortDate: '2026-11',
      sides: 8,
      thumb: 'assets/media/fps-1.png',
      categories: ['gameplay'],
      status: 'Private Repo',
      title: '3D Game Engine Assignment 1',
      summary: 'Unity 3D FPS assignment with weapon switching, weapon wheel, combat tracker, and destructible props.',
      role: 'Solo Developer',
      stack: 'Unity, C#, Object Pooling',
      year: 'Oct - Nov 2026',
      overview: 'A solo 3D Game Engine assignment where I had to make a 3D FPS game with weapon switching. I coded all the gameplay systems including weapon animations, the weapon wheel, targets, a combat tracker, and explosive props.',
      built: [
        'Weapon animations, weapon wheel, and weapon switching',
        'ObjectPool.cs, raycast shooting, bullet holes, and shooting targets',
        'Combat tracker that counts damage dealt and kills during each combat session',
        'Damageable props like explosive barrels and destructible crates'
      ],
      notBuilt: '3D environment and weapon meshes used coursework assets. All C# gameplay scripts and animations were coded by me.',
      link: null,
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/6qrye-5PMmM', caption: 'Gameplay demonstration' },
        { type: 'image', src: 'assets/media/fps-1.png', caption: 'Crouching with the weapon' },
        { type: 'image', src: 'assets/media/fps-2.png', caption: 'Weapon wheel and switching' },
        { type: 'image', src: 'assets/media/fps-3.png', caption: 'Aiming with the bow weapon' }
      ]
    },
    {
      id: 'ue5-fps-level',
      visible: true,
      featured: false,
      relevance: 84,
      sortDate: '2026-07',
      sides: 7,
      thumb: 'assets/media/ue5-1.png',
      categories: ['level-design'],
      status: 'Public Repo',
      title: 'UE5 FPS Level Design Blockout',
      summary: 'First-person level blockout in Unreal Engine 5 focused on pacing, sightlines, and one-way flow.',
      role: 'Level Designer',
      stack: 'Unreal Engine 5',
      year: 'Jul 2026',
      overview: 'My second Game Level Design assignment in Unreal Engine 5. Our teacher gave us a base FPS template and we had to apply the level design concepts from class to build a full blockout with enemy encounters, pacing, and clear sightlines.',
      built: [
        'Full FPS level blockout, encounter pacing, and optional resource rooms',
        'One-way unlockable door loop and fence boundaries',
        'Enemy placement and a 17-minute commentary video walking through my design choices'
      ],
      notBuilt: 'Built on the base Unreal Engine 5 FPS template given in class for NYP Game Level Design.',
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/weili4/game-level-design-assn-2'
      },
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/--6IZebkc5s', caption: 'Level design walkthrough with commentary (17 min)' },
        { type: 'image', src: 'assets/media/ue5-1.png', caption: 'Full blockout overview' },
        { type: 'image', src: 'assets/media/ue5-2.png', caption: 'Curved hallway section of the blockout' },
        { type: 'image', src: 'assets/media/ue5-3.png', caption: 'Inside one section of the blockout' }
      ]
    },
    {
      id: 'pico8-level-design',
      visible: true,
      featured: false,
      relevance: 80,
      sortDate: '2026-06',
      sides: 6,
      thumb: 'assets/media/pico8-ld-1.png',
      categories: ['level-design'],
      status: 'Coursework',
      title: 'PICO-8 Platformer Level Design',
      summary: 'Platformer level blockout built on the Celeste PICO-8 template focusing purely on level design.',
      role: 'Level Designer',
      stack: 'PICO-8, Level Design',
      year: 'Jun 2026',
      overview: 'My first Game Level Design assignment. Our teacher gave us the Celeste template on PICO-8 so we could focus purely on level design, pacing, and teaching mechanics safely without touching movement code.',
      built: [
        'Full level layout and progression built around Celeste movement mechanics',
        '10-minute commentary video explaining every room and design decision'
      ],
      notBuilt: 'Used the Celeste PICO-8 template provided in class. I did not make the movement code or art assets.',
      link: null,
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/Q2lmfJV_DcA', caption: 'Level design commentary walkthrough (10 min)' },
        { type: 'image', src: 'assets/media/pico8-ld-1.png', caption: 'Level screenshot 1' },
        { type: 'image', src: 'assets/media/pico8-ld-2.png', caption: 'Level screenshot 2' },
        { type: 'image', src: 'assets/media/pico8-ld-3.png', caption: 'Level screenshot 3' }
      ]
    },
    {
      id: 'cpp-gameplay-ai',
      visible: true,
      featured: false,
      relevance: 82,
      sortDate: '2026-07',
      sides: 7,
      thumb: 'assets/media/gp-ai-1.png',
      categories: ['gameplay', 'shaders-cpp'],
      status: 'Private Repo',
      title: 'C++ & OpenGL NPC AI Projects',
      summary: 'Two pure C++ / OpenGL games (2D platformer and top-down) focused on NPC state machines and design.',
      role: 'Solo Developer',
      stack: 'C++, OpenGL, State Machines',
      year: 'May - Jul 2026',
      overview: 'Two Gameplay Programming assignments where I had to make games purely in C++ and OpenGL. The main focus was learning NPC AI state machines, inventory systems, and how to make NPCs feel smart on both the design and code sides.',
      built: [
        '2D platformer in pure C++ with NPC AI state machines and an inventory system',
        'Top-down OpenGL game focused on NPC behaviour and state machine design',
        'Two commentary videos walking through how I built them and why I made each choice'
      ],
      notBuilt: 'Built on the base C++ / OpenGL framework given in the NYP Gameplay Programming module.',
      link: null,
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/KPpdk33gRfs', caption: '2D platformer AI and inventory commentary' },
        { type: 'youtube', src: 'https://www.youtube.com/embed/LqjOKTeKlQs', caption: 'Top-down OpenGL NPC AI commentary' },
        { type: 'image', src: 'assets/media/gp-ai-1.png', caption: '2D platformer assignment screenshot' },
        { type: 'image', src: 'assets/media/gp-ai-2.png', caption: 'Top-down game screenshot' }
      ]
    },
    {
      id: 'boom-carnival',
      visible: true,
      featured: false,
      relevance: 78,
      sortDate: '2026-02',
      sides: 7,
      thumb: 'assets/media/boom-1.png',
      categories: ['shaders-cpp', 'gameplay'],
      status: 'Private Repo',
      title: 'Boom Carnival (OpenGL WIU)',
      summary: '4-scene minigame built purely in C++ and OpenGL (code only) for NYP first-semester WIU.',
      role: 'Gameplay & Graphics Programmer',
      stack: 'C++, OpenGL',
      year: 'Feb 2026',
      overview: 'A team WIU project in my first year at NYP where we had to build a 4-scene minigame purely in OpenGL using only code. I built the main carnival hub scene and helped a teammate with the golf scene.',
      built: [
        'Main hub scene with walking, platforming, speed boosts, jump boosts, picking up crates, and puzzles',
        'Helped a teammate on the golf minigame scene'
      ],
      notBuilt: 'Team WIU project. My teammates built the other three minigame scenes.',
      link: null,
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/flMXb1i-djc', caption: 'Boom Carnival trailer' },
        { type: 'image', src: 'assets/media/boom-1.png', caption: 'Main carnival scene' },
        { type: 'image', src: 'assets/media/boom-2.png', caption: 'Player on a platform with my dialogue UI at the bottom' },
        { type: 'image', src: 'assets/media/boom-3.png', caption: 'Crate puzzle section' }
      ]
    },
    {
      id: 'gladiator-arena',
      visible: true,
      featured: false,
      relevance: 70,
      sortDate: '2025-08',
      sides: 5,
      thumb: 'assets/media/gladiator-1.png',
      categories: ['gameplay', 'shaders-cpp'],
      status: 'Private Repo',
      title: 'Gladiator Arena (C++ Console RPG)',
      summary: 'Top-down exploration story game with turn-based combat built in C++ inside Command Prompt.',
      role: 'Dialogue & Systems Programmer',
      stack: 'C++, OOP, Data Structures',
      year: 'Aug 2025',
      overview: 'A team project in Year 1 at NYP where we had to use C++ OOP, data structures, and game design basics to build a game inside Command Prompt. We made a top-down exploration story game with turn-based combat.',
      built: [
        'Dialogue system and ASCII/console character sprites',
        'Linked the exploration and dialogue flow into the turn-based combat system'
      ],
      notBuilt: 'Team coursework project. My teammates built the turn-based combat and inventory systems.',
      link: null,
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/Ykp8eRIBFg0', caption: 'Gladiator Arena trailer' },
        { type: 'image', src: 'assets/media/gladiator-1.png', caption: 'Dialogue choice screen' },
        { type: 'image', src: 'assets/media/gladiator-2.png', caption: 'Dialogue and character sprites' },
        { type: 'image', src: 'assets/media/gladiator-3.png', caption: 'Turn-based combat screen' }
      ]
    },
    {
      id: 'dungeon-game',
      visible: true,
      featured: false,
      relevance: 68,
      sortDate: '2024-06',
      sides: 5,
      thumb: 'assets/media/dungeon-1.png',
      categories: ['gameplay', 'level-design'],
      status: 'Playable',
      title: 'Dungeon Game',
      summary: 'My first top-down Unity 3D game from ITE with an ability system, melee combo, and blockout level design.',
      role: 'Game Designer & Programmer',
      stack: 'Unity 3D, C#',
      year: '2024',
      overview: 'My first top-down game in Unity 3D during ITE. In this module I learned how to make proper level blockouts, code gameplay systems in Unity, and build a complete playable game loop from start to finish.',
      built: [
        'Top-down player controller, ability system, and melee combo system',
        'Level blockout, Game Design Document (GDD), and playable itch.io build'
      ],
      notBuilt: '3D character models, animations, and environment props came from Mixamo and the Unity Asset Store.',
      link: {
        label: 'Play on itch.io',
        url: 'https://happytrickstar.itch.io/top-down'
      },
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/AlQyQVL1N9k', caption: 'Game trailer' },
        { type: 'youtube', src: 'https://www.youtube.com/embed/UzA-3gDJHU0', caption: 'Full gameplay video' },
        { type: 'image', src: 'assets/media/dungeon-1.png', caption: 'Top-down dungeon gameplay' },
        { type: 'image', src: 'assets/media/dungeon-2.png', caption: 'Dark section of the level' }
      ]
    },
    {
      id: 'mobile-app-project',
      visible: true,
      featured: false,
      relevance: 64,
      sortDate: '2026-12',
      sides: 4,
      thumb: 'assets/media/mobile-app-1.png',
      categories: ['gameplay'],
      status: 'App Project',
      title: 'Mobile App Project',
      summary: 'Duo Android food ordering app built in Kotlin and Android Studio for my Mobile Game Programming module.',
      role: 'Co-Developer (Duo)',
      stack: 'Kotlin, Jetpack Compose, Android Studio, MVVM, MockAPI',
      year: 'Dec 2026',
      overview: 'A duo assignment for my Mobile Game Programming module where I learned Kotlin and Android Studio. My teammate and I decided to build a niche food ordering app similar to McDonalds and KFC. He handled login, logout, and checkout while I built everything else.',
      built: [
        'Menu browsing, item details, cart logic, and live sold-out or price-change checks',
        'Location handling fix, coupon flow, and order history screen',
        'Full dark mode support across the app'
      ],
      notBuilt: 'Login, logout, and checkout screens were built by my teammate.',
      link: null,
      linkNote: 'Repository link omitted for privacy.',
      media: [
        { type: 'image', src: 'assets/media/mobile-app-1.png', caption: 'App home and menu screen' },
        { type: 'image', src: 'assets/media/mobile-app-2.png', caption: 'Ordering and item details' },
        { type: 'image', src: 'assets/media/mobile-app-3.png', caption: 'Cart and app features' }
      ]
    },
    {
      id: 'cube-game-2',
      visible: true,
      featured: false,
      relevance: 58,
      sortDate: '2023-10',
      sides: 4,
      thumb: 'assets/media/cube-game-1.png',
      categories: ['gameplay'],
      status: 'Playable',
      title: 'Cube Game 2',
      summary: 'My first 2D Unity game from ITE, a platformer where you can modify gravity.',
      role: 'Solo Developer',
      stack: 'Unity 2D, C#, Premiere Pro',
      year: '2023',
      overview: 'My first 2D game made in Unity for an ITE Game Programming assignment. I built a platformer built around modifying gravity, and I also researched game trailer practices and edited a trailer for it in Premiere Pro.',
      built: [
        '2D platformer movement and gravity-modifying mechanics in Unity',
        'Playable itch.io release build and game trailer edited in Premiere Pro'
      ],
      notBuilt: 'Solo ITE coursework project. I did pretty much everything myself, and the assets are just squares.',
      link: {
        label: 'Play on itch.io',
        url: 'https://happytrickstar.itch.io/cube-game-2'
      },
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/XtBEuku_sYM', caption: 'Game trailer' },
        { type: 'image', src: 'assets/media/cube-game-1.png', caption: 'Gravity platformer gameplay' },
        { type: 'image', src: 'assets/media/cube-game-2.png', caption: 'Level layout and obstacles' },
        { type: 'image', src: 'assets/media/cube-game-3.png', caption: 'Game icon' }
      ]
    },
    {
      id: 'archers-curse',
      visible: true,
      featured: false,
      relevance: 54,
      sortDate: '2023-06',
      sides: 4,
      thumb: 'assets/media/archers-curse-1.png',
      categories: ['gameplay'],
      status: 'Playable',
      title: "Archer's Curse (Construct 3)",
      summary: 'Solo top-down game built in Construct 3 for my ITE Gamification Concept module.',
      role: 'Solo Developer',
      stack: 'Construct 3',
      year: '2023',
      overview: 'A solo top-down game I made in Construct 3 for my Gamification Concept module in ITE, applying the gamification and game loop ideas taught in class.',
      built: [
        'Top-down player controls, shooting mechanics, and game loop in Construct 3',
        'Playable itch.io release build and gameplay recording'
      ],
      notBuilt: 'Solo ITE coursework project. I did everything myself.',
      link: {
        label: 'Play on itch.io',
        url: 'https://happytrickstar.itch.io/archers-curse'
      },
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/8z_VZM2LDe4', caption: 'Gameplay video' },
        { type: 'image', src: 'assets/media/archers-curse-1.png', caption: 'Top-down Construct 3 gameplay' }
      ]
    },
    {
      id: 'agm-competition-2021',
      visible: true,
      featured: false,
      relevance: 50,
      sortDate: '2021-08',
      sides: 3,
      thumb: 'assets/media/agm-2021-1.png',
      categories: ['gameplay'],
      status: 'Gold Award',
      title: 'Kill The Virus (AGM Competition)',
      summary: 'Simple Scratch game made in Secondary 2 that won the Gold Award in the 2021 game making competition.',
      role: 'Solo Developer',
      stack: 'Scratch',
      year: '2021',
      overview: 'A simple game I made in Scratch during Secondary 2 for the 2021 game making competition, where it won the Gold Award.',
      built: [
        'Complete arcade game loop, scoring, and enemy waves in Scratch',
        'Playable Scratch build and gameplay video'
      ],
      notBuilt: 'Solo Secondary 2 competition entry.',
      link: {
        label: 'Play on Scratch',
        url: 'https://scratch.mit.edu/projects/566935032'
      },
      media: [
        { type: 'youtube', src: 'https://www.youtube.com/embed/N_kchslv8O0', caption: 'Gameplay video' },
        { type: 'image', src: 'assets/media/agm-2021-1.png', caption: 'Gameplay screen' },
        { type: 'image', src: 'assets/media/agm-2021-2.png', caption: 'Main menu screen' }
      ]
    }
  ]
};
