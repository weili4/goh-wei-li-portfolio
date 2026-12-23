// how to edit your portfolio content
// edit any text inside the quotes below and save the file
// set visible to false on any project timeline item or skill group to hide it without deleting it
// set featured to true on up to three projects to show them on the home page
// to add a new item copy an existing block inside the square brackets and change the values
// this file uses plain javascript so it works when opened locally and on github pages

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Goh Wei Li',
    brandRole: 'Game Design & Code',
    role: 'Game Development & Technology Student',
    pageTitle: 'Goh Wei Li | Game Design and Programming',
    bio: 'Year 2 student at Nanyang Polytechnic focused on game design and gameplay programming. I build gameplay systems, levels, and shaders, and worked on a Meta Quest VR title released on the Meta Store.',
    aboutLead: 'I focus on game design and gameplay programming, with attention to game feel and how players read and interact with systems. Former ITE Top Student, now studying at Nanyang Polytechnic.',
    availability: 'Open to game design and programming internships, team collaborations, and game jams.',
    location: 'Yishun, Singapore',
    timezone: 'Asia/Singapore',
    timezoneLabel: 'SGT',
    achievements: [
      'Meta Quest Store Release',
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
        description: "Cumulative GPA 3.88. Director's List for Sem 2 2025/26 and Sem 1 2026/27.",
        distinctions: '6 Distinctions: DX1135 Game Project Management, DX1137 CG Simulation Project, DX1226 2D Game Engine Application, DX1227 Gameplay Programming, DX1228 Game Physics Programming, DX1231 2D Game Project.'
      },
      {
        visible: true,
        current: false,
        year: '2023 - 2024',
        title: 'Vthere Studios, Game Developer Intern',
        description: 'Worked on The Mysterious Case of the Stolen Artefact (Meta Quest). Coded core VR interactions and NPC systems in Unity using Agile and Plastic SCM, integrated rigged 3D characters and baked lighting with artists, and optimised scenes for Meta Quest 3.'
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
        description: 'Coursera certification covering networking, systems administration, and troubleshooting.'
      }
    ],

    skills: [
      {
        visible: true,
        group: 'Engines & Graphics',
        items: ['Unity 6', 'URP', 'Unreal Engine 5', 'OpenGL', 'HLSL / ShaderLab', 'Blender']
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
    { id: 'shaders-cpp', label: 'Shaders & C++' },
    { id: 'level-design', label: 'Level Design' }
  ],

  projects: [
    {
      id: 'vthere-vr',
      visible: true,
      featured: true,
      featuredTag: 'Shipped VR',
      sides: 12,
      thumb: 'assets/media/thumb-vthere.svg',
      categories: ['vr', 'gameplay'],
      status: 'Shipped',
      title: 'The Mysterious Case of the Stolen Artefact',
      summary: 'Meta Quest VR museum mystery game built during internship at Vthere Studios.',
      role: 'VR Programmer Intern',
      stack: 'Unity, C#, Meta Quest 3, Plastic SCM',
      year: '2023 - 2024',
      goal: 'Rebuild core VR gameplay from an early prototype into a stable, comfortable Meta Quest title ready for release.',
      built: [
        'Teleport anchor system for guided room movement',
        'NPC movement and pathing across museum exhibits',
        'NPC head and eye rotation tracking toward the player',
        'Scene transitions and Meta Quest 3 scene optimisation',
        'Integration of rigged 3D characters and baked lighting with artists'
      ],
      notBuilt: 'VR locomotion rig, non-UI dialogue backend, and lip sync used Unity Asset Store packages. 3D art and character assets were created by Vthere Studios colleagues.',
      link: {
        label: 'Meta Quest Store',
        url: 'https://www.meta.com/experiences/mysterious-case-of-the-stolen-artefact/8685800541517208/'
      },
      media: []
    },
    {
      id: 'nyp-cloud-game',
      visible: true,
      featured: true,
      featuredTag: 'Unity 6',
      sides: 9,
      thumb: 'assets/media/thumb-cloud.svg',
      categories: ['gameplay'],
      status: 'Public Repo',
      title: 'NYP Cloud Computing Game',
      summary: 'Unity 6 WebGL game for NYP Open House 2027 backed by Cloud Run and Vertex AI.',
      role: 'Gameplay Programmer & Designer',
      stack: 'Unity 6, C#, WebGL, Git',
      year: 'Nov 2026 - Jan 2027',
      goal: 'Create snappy browser-playable minigames and responsive game feel for prospective students visiting Open House.',
      built: [
        'Cut the Wires, a 5-level Bezier puzzle minigame',
        'Dialogue system, camera shakes, cutscenes, minimap, and NPC AI',
        '128x128 blinking pixel-art character portraits',
        'WebGL build integration with team Git workflow'
      ],
      notBuilt: 'Cloud Run hosting and Vertex AI backend services were built with teammates in the NYP Cloud Computing Club.',
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/NYPCloudComputingGame/NYPCloudComputingGame'
      },
      media: []
    },
    {
      id: '2d-game-dx1231',
      visible: true,
      featured: true,
      featuredTag: 'Unity / ShaderLab',
      sides: 8,
      thumb: 'assets/media/thumb-2d.svg',
      categories: ['gameplay', 'shaders-cpp'],
      status: 'Public Repo',
      title: '2D Game Project (DX1231)',
      summary: 'Multi-character 2D platformer with modular enemy AI and custom hit-flash shader.',
      role: 'Gameplay & Systems Programmer',
      stack: 'Unity 6, C#, ShaderLab, Audacity',
      year: 'Aug 2026',
      goal: 'Keep combat feedback readable, enemy behaviour modular, and level pacing tight across a team sprint.',
      built: [
        'NPC AI state machines, dialogue system, and character abilities',
        'Loot drops and audio mixing using Audacity',
        'SpriteHitFlash.shader for clear hit feedback',
        'Multi-stage level design and task tracking via Trello and Git'
      ],
      notBuilt: 'Team coursework project for DX1231; other gameplay modules and art were shared with teammates.',
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/weili4/BOOM_TEAM_3_UNITY_WIU'
      },
      media: []
    },
    {
      id: 'cpp-tcp-chat',
      visible: true,
      featured: false,
      sides: 7,
      categories: ['shaders-cpp'],
      status: 'Private Repo',
      title: 'Multiplayer TCP Chat Server & Client',
      summary: 'Multi-threaded C++ Winsock server with persistent rooms and chunked image transfer.',
      role: 'Solo Developer',
      stack: 'C++, Winsock, Win32 Threads',
      year: '2026',
      goal: 'Handle multiple concurrent clients, room state, and binary file transfer reliably without race conditions.',
      built: [
        'CreateThread and select() networking loop with CRITICAL_SECTION locks',
        'Custom CPacket protocol supporting persistent rooms and room master controls',
        '60-second timed room invite flow',
        'Chunked hex PNG and JPG image transfer over TCP'
      ],
      notBuilt: 'Solo C++ coursework project; no third-party networking frameworks used.',
      link: null,
      linkNote: 'Code available on request while the repository is private.',
      media: []
    },
    {
      id: 'unity-shaders-fps',
      visible: true,
      featured: false,
      sides: 7,
      categories: ['shaders-cpp', 'gameplay'],
      status: 'Private Repo',
      title: 'Unity Toon Shaders & 3D FPS Systems',
      summary: 'Custom URP rendering showcase paired with a 5-weapon 3D FPS gameplay sandbox.',
      role: 'Solo Developer',
      stack: 'Unity, URP, HLSL, C#',
      year: '2026',
      goal: 'Write custom rendering passes from scratch and pair them with pooled, responsive FPS weapon mechanics.',
      built: [
        'Custom shaders: ToonShader, ShadowDepth, WaterShader, BackgroundShader, WireframeOverlay, TransparentShader',
        'ShadowMapRenderer.cs custom shadow depth pipeline',
        '5 weapons, ObjectPool.cs, weapon wheel, raycast shooting, and bullet holes',
        'Explosive barrels, destructible crates, and a shooting minigame'
      ],
      notBuilt: '3D environment and weapon meshes used standard coursework assets; all listed shaders and FPS C# scripts were written by me.',
      link: null,
      linkNote: 'Code available on request while the repositories are private.',
      media: []
    },
    {
      id: 'ue5-fps-level',
      visible: true,
      featured: false,
      sides: 6,
      categories: ['level-design'],
      status: 'Public Repo',
      title: 'UE5 FPS Level 4 Design',
      summary: 'First-person level layout focused on pacing, sightlines, and one-way unlockable flow.',
      role: 'Level Designer',
      stack: 'Unreal Engine 5',
      year: 'Aug 2026',
      goal: 'Guide players through combat and exploration using spatial layout cues instead of text popups.',
      built: [
        'Full level blockout, encounter pacing, and risk-reward resource rooms',
        'One-way unlockable door progression loop',
        'Fence boundaries and clear sightlines leading to the level exit'
      ],
      notBuilt: 'Built on the base Unreal Engine 5 FPS template for NYP Game Level Design coursework.',
      link: {
        label: 'GitHub Repository',
        url: 'https://github.com/kurocrowe/GLD_ASSIGNMENT_2'
      },
      media: []
    },
    {
      id: 'dash-and-dine',
      visible: true,
      featured: false,
      sides: 5,
      categories: ['gameplay'],
      status: 'App Project',
      title: 'Dash & Dine',
      summary: 'Android food ordering app built with Kotlin, Jetpack Compose, MVVM, and MockAPI.',
      role: 'Co-Developer (Pair)',
      stack: 'Kotlin, Jetpack Compose, MVVM, MockAPI',
      year: 'Dec 2026',
      goal: 'Make mobile checkout reliable against live inventory and price changes while keeping the UI clean.',
      built: [
        'Location handling fix and live sold-out or price-change cart validation',
        'Coupon application flow and persistent order history screen',
        'Full dark mode theme support across screens'
      ],
      notBuilt: 'Login and registration screens were built by my pair-programming teammate.',
      link: null,
      linkNote: 'Repository link omitted for privacy; details and walkthrough available on request.',
      media: []
    },
    {
      id: 'dungeon-game',
      visible: true,
      featured: false,
      sides: 5,
      categories: ['gameplay'],
      status: 'Playable',
      title: 'Dungeon Game',
      summary: 'Top-down Unity dungeon action game with playable itch.io build, GDD, and gameplay footage.',
      role: 'Game Designer & Programmer',
      stack: 'Unity, C#',
      year: '2024',
      goal: 'Ship a complete playable top-down loop from game design document through combat, enemies, and win state.',
      built: [
        'Top-down player controller, combat loop, and enemy encounters',
        'Game Design Document (GDD), gameplay pacing, and itch.io release build'
      ],
      notBuilt: '3D character models, animations, and environment props came from Mixamo and the Unity Asset Store.',
      link: {
        label: 'Play on itch.io',
        url: 'https://happytrickster.itch.io/top-down'
      },
      media: []
    },
    {
      id: 'opengl-pico8',
      visible: true,
      featured: false,
      sides: 4,
      categories: ['shaders-cpp', 'gameplay'],
      status: 'Private Repo',
      title: 'BoomTeam_WIU & HawkerHavoc',
      summary: 'Low-level C++/OpenGL graphics project and Lua PICO-8 retro arcade prototype.',
      role: 'Game Programmer',
      stack: 'C++, OpenGL, Lua, PICO-8',
      year: '2025 - 2026',
      goal: 'Build games closer to the metal without a full commercial engine, from custom OpenGL loops to tight PICO-8 constraints.',
      built: [
        'BoomTeam_WIU: C++ and OpenGL rendering and gameplay systems',
        'HawkerHavoc: fast-paced Lua gameplay loop inside PICO-8 token and sprite limits'
      ],
      notBuilt: 'Team coursework projects; codebases remain private until cleaned for public release.',
      link: null,
      linkNote: 'Code available on request while the repositories are private.',
      media: []
    }
  ]
};
