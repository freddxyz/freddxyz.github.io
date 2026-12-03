// Edit project descriptions, implementation details, dates, and links here.
const projectDetails = {
    opticWithRangefinder: {
        description: 'Optical device that combines a laser rangefinder with an IMU to provide accurate targeting at any distance or orientation. ',
        implementationDetails: '100mm focal length plano convex lens from EISCO used as the collimator, plus an acrylic combiner. 940nm IR Rangefinder ~30m range with UART. ESP32 main computer with wifi OTA updates while the device is assembled. I tested multiple films / coatings for the combiner to try to minimize reflections while getting the best clarity out of the display.',
        date: '2025',
        link: ''
    },
    ubnlPipSat: {
        description: 
            'PIP-SAT is a project by the University at Buffalo Nanosatellite Laboratory to develop a 3U cubesat designed ' +
            'to test the effects of LEO radiation on the performance of an NVIDIA Jetson. From late 2025 to December 2026, ' +
            'I served as the Flight Software Lead for the mission.',
        implementationDetails: 'Flight computer software written in C, using the NASA Core Flight System (cFS) framework. NVIDIA Jetson software is written in Rust. Flight Computer and payload communicate over Ethernet, with UART for debug. ',
        date: '2025-Present',
        link: ''
    },
    goalsTrackerBwt: {
        description: 'Project ATD (Anti Tech Debt) is a goals tracker designed around the idea that leaving small task undone causes casdading effects that hurt your long term goals. While building a task-management app is a cliche, ATD provides comprehensive insights and analytics, along with a dynamic task scheduler that helps you get back on track quickly when you fall behind. In popular apps like Todoist, your schedule falls apart when you forget to maintain it regularly.',
        implementationDetails: 'React + TypeScript frontend, with Node.js backend and SQLite database. Self-hosted LLM API for filling out task fields with natural language input.',
        date: '2026-Present',
        link: ''
    },
    avionicsbay2: {
        description: 'In my freshman year of college, I helped the UB SEDS rocket team with the development of firmware in C for their avionics bay. I worked mainly on writing code to communicate with the ground station over RF, and connecting multiple flight computer boards together with the CAN protocol.',
        implementationDetails: 'Firmware written in C for STM32G4 based flight computer boards. CAN protocol used for communication between boards and UART was used for communication with the radio module for ground station comms.',
        date: '2024-2025',
        link: ''
    },
    robot2: {
        description: "Led the software team for FRC 6423 (Ward Melville Iron Patriots) during the 2023 and 2024 competition seasons. Helped our team implement a swerve drive system for our robot and experimented with computer vision for autonomous routines.",
        implementationDetails: 'Software written in Java using the WPILib library.',
        date: '2022-2024',
        link: ''
    },
    foethumbnail: {
        description: 'A story driven looter-shooter build on Roblox that is made to mimic the mechanics and progression of Destiny 1 and 2 while having the mysterious and somewhat dark atmosphere and world design of Roblox RPG games like Pilgrammed.',
        implementationDetails: 'Build in Luau on Roblox studio. Custom FPS mechanics and animation system. Custom map zoning system with randomly spawning enemies of various difficulty levels and loot drops.',
        date: '2020-Present',
        link: 'https://www.roblox.com/games/5477980027/Fate-of-Exodus'
    },
    collisionDetection: {
        description: 'A Three.js demonstration of collision detection using the separating axis theorem. I did this as a learning exercise while trying to build my own 3D web game from scratch.',
        implementationDetails: 'Built in Javascript using the Three.js library.',
        date: '2021',
        link: 'https://www.youtube.com/watch?v=cL9GHcJ6FrU'
    },
    planegame: {
        description: 'A simple dogfighting game built with Three.js for web that me and my friends would play in school.',
        implementationDetails: 'Javascript + Three.js',
        date: '2022',
        link: ''
    },
    topdownshooter: {
        description: 'A top-down multiplayer shooter game I built in middle school for my friends to play in class. Shared it over USB sticks.',
        implementationDetails: 'JavaScript, Firebase',
        date: '2020',
        link: ''
    },
    FortressWarfarethumb: {
        description: 'The first large coding project I ever worked on. Fortress Warfare was a Roblox game where competing teams would work to raid each other\'s bases, stealing weapons and vehicles. I built a custom airplane system, weapons system, and progression for the game.',
        implementationDetails: 'Luau on Roblox studio.',
        date: '2018-2021',
        link: 'https://www.roblox.com/games/2593053649/Fortress-Warfare'
    },
    castleBombing: {
        description: 'The first game I ever made while learning how to code. The player wins by dodging bombs that fall from the sky for 30 seconds.',
        implementationDetails: 'Luau on Roblox studio.',
        date: '2018',
        link: 'https://www.roblox.com/games/1320789304/The-Great-Castle-Bombing'
    }
};
