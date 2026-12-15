// Ham dropdown menu
const hamMenu = document.querySelector("#ham-menu");
const hamElement = document.querySelector(".ham-element");
const menuLinks = document.querySelectorAll(".ham-element a")
// querySelector = getElementById (only works with IDs)
// but querySelector can select IDs, classes, tags, or any CSS selector.

hamMenu.addEventListener('click', () => {
    // addEventListener = when the event happens (click, mousemove, input, etc) then run the code
    hamMenu.classList.toggle('active');
    // classList lets you add, remove, or check classes easily.
    // toggle = If the element does not have the class active, it adds it. If have, then remove it
    hamElement.classList.toggle('active');
})

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamMenu.classList.remove('active');
        hamElement.classList.remove('active');
    });
});


// myPhoto
let myPhoto = document.querySelector("#myPhoto");

const description = ["Pattaya Beach", "Singapore", "The face suite", "Changi Airport", "MBS", "The face", "The face", "Velocity", "Dataran Merdeka", "Putrajaya", "Thailand"]

let pictureContainer = document.createElement('div');
pictureContainer.className = 'picture-container';

for (let index = 0; index < description.length; index++) {
    let path = `ivan${index}.jpg`;

    pictureContainer.innerHTML +=
        // innerHTML - puts HTML code inside an element
        `<div class="picture">
            <img src="img/${path}">
            <h4>${description[index]}</h4>
        </div>`;
}
// Duplicate pictures for seamless loop
pictureContainer.innerHTML += pictureContainer.innerHTML;
// Add container to myPhoto
myPhoto.appendChild(pictureContainer);


// Projects card auto-generate
const projectData = [
    {
        image: "img/linedup_project_flyer.png",
        details_img: "img/linedup_detailed_img.png",
        title: "LinedUp",
        description: "A mobile application that allows users to join virtual queues for various restaurants, improving the overall dining experience. The admin can manage the queue and monitor the restaurant's performance.",
        skills: ["React Native", "ExpressJS", "Typescript", "NodeJS", "PrismaORM", "PostgreSQL"],
        source: "https://github.com/ivpannn/LinedUp"
    },

    {
        image: "img/sidequest_project_flyer.png",
        details_img: "img/sidequest_project_flyer.png",
        title: "SideQuest",
        description: "A mobile application that allows users to host, participate, and discover in local events, fostering community engagement and social interaction.",
        skills: ["React Native", "TailwindCSS", "ExpressJS", "Typescript", "Socket.io", "PrismaORM", "SQLite", "React Native Maps"],
        source: ""
    },

    {
        image: "img/ecoquest-pjt.png",
        details_img: "img/ecoquest_detailed_img.png",
        title: "EcoQuest",
        description: "A web app project that enables users to track their contributions, earn rewards, and promotes environmental sustainability and awareness.",
        skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        source: "https://github.com/ivpannn/EcoQuest"
    },

    {
        image: "img/portfolio_flyer.png",
        details_img: "img/portfolio_flyer.png",
        title: "Portfolio Website",
        description: "A personal portfolio website to showcase my projects and skills. Built from scratch with no external frameworks.",
        skills: ["HTML", "CSS", "JavaScript"],
        source: "https://github.com/ivpannn/portfolio"
    },
];

const projectList = document.getElementById("project-card");
const projectCardDetails = document.getElementById("project-card-details");

projectData.forEach((pjt, i) => {
    const container = document.createElement("div");
    container.className = "projects";
    container.dataset.index = i; // Store the index of the project in a data attribute

    container.innerHTML = `
    <img src= "${pjt.image}" alt="${pjt.title}">
    <h4 class ="title">${pjt.title}</h4>
    <p class="description">${pjt.description}</p>
    <div class="skill-container">
        ${pjt.skills.map(skill =>
        `<span class="skills">${skill}</span>`
    ).join("")}
    </div>
`;
    projectList.appendChild(container);
});

// pop-up project card details
projectList.addEventListener("click", (event) => {
    const projectCard = event.target.closest(".projects");
    if (projectCard) {
        // const projectTitle = projectCard.querySelector(".title").textContent;
        const project = projectData[projectCard.dataset.index]; // Retrieve the project data using the stored index

        if (project) {
            const sourceLink = project.source ? `
                    <a href="${project.source}" target="_blank" rel="noreferrer" class="source-link">
                        <img src="img/github-svgrepo-com.svg" alt="View Source" class="source-icon">
                    </a>` : '';

            projectCardDetails.innerHTML = `
                <div class="project-details">
                    <button id="close-btn">&times;</button>
                    <h2>${project.title}</h2>
                    <img src="${project.details_img}" alt="${project.title}">
                    <p class="description">${project.description}</p>
                    <div class="skill-container">
                        ${project.skills.map(skill =>
                `<span class="skills">${skill}</span>`
            ).join("")}
                    </div>
                    ${sourceLink}
                </div>
            `;

            projectCardDetails.classList.add("active");
            document.body.classList.add("modal-open");
            document.documentElement.classList.add("modal-open");
        }
    }
});

projectCardDetails.addEventListener("click", (event) => {
    if (event.target.id === "close-btn" || event.target === projectCardDetails) {
        projectCardDetails.classList.remove("active");
        document.body.classList.remove("modal-open");
        document.documentElement.classList.remove("modal-open");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectCardDetails.classList.contains("active")) {
        projectCardDetails.classList.remove("active");
        document.body.classList.remove("modal-open");
        document.documentElement.classList.remove("modal-open");
    }
});

//Experiences auto-generate
const experienceData = [
    {
        company: "Telemarketing Specialist | Dream Houz sdn bhd | 2024",
        duration: "Part-time • May 2024 - Jul 2024 • 3 mos",
        achievements: [
            "✅ Assisted with both client communication and project coordination",
            "✅ Generated 5+ successful client conversions contributing to over RM100,000 in closed deals by identifying customer needs and tailoring communication strategies",
            "✅ Increased client engagement rate through structured outreach and follow-up processes, improving overall conversion effectiveness",
            "✅ Collaborated with team members to support sales pipeline tracking and client coordination, ensure timely deal progression"
        ],
        image: ["img/dreamhouz.png", "img/dreamhouz3.png", "img/dreamhouz2.png"],
        skills: ["Strategic communication", "Storytelling and presentation", "Behavior Analysis", "Tone Control"]
    },

    {
        company: "Event Operation Executive | Arcadia Solutions Sdn Bhd | 2025",
        duration: "Freelance • Oct 2025 - Dec 2025 • 3 mos",
        achievements: [
            "✅ Communicated effectively with guests and staff to provide support and information",
            "✅ Spearheaded face-to-face promotional activations and direct engagement initiatives to acquire and generate high-value user leads on-site",
            "✅ Managed end-to-end event operations, including setup, crowd control, and real-time problem-solving",
            "✅ Managed end-to-end event floor execution, ensuring smooth attendee flow and efficient post-event dismantling and teardown operations",
        ],
        image: ["img/concert.jpeg", "img/knorr3.png", "img/knorr2.jpeg"],
        skills: ["Product promotion", "Consumer engagement", "Booth operation"]
    },

    {
        company: "Cloud Engineer | ZStack Malaysia Sdn Bhd | 2026",
        duration: "Internship • Aug 2026 - Nov 2026 • 4 mos",
        achievements: [
            "✅ Led root-cause investigations, and resolved advanced cloud platform failures such as storage dependency hangs, host boot freezes (/vms_ds dependencies), multipath I/O (mpathl1) hangs, restoring product node availability, and HA communication issue",
            "✅ Co-facilitated remote and on-site partner enablement and product training session initiatives in Thailand and Malaysia, delivering technical platform training, managing WireGuard infrastructure, and analyzing survey metrics",
            "✅ Validated deep domain expertise by passing GTAC examinations across Network Fundamentals, Ceph Storage, Disaster Recovery, and Enterprise Cloud Infrastructure. ",
            "✅ Conducted structured POC (ZSphere and ZStack Cloud) and authored critical SOP documentations"
        ],
        image: ["img/ZStack logo.webp", "img/KLEC.jpeg", "img/zstack_office.jpeg"],
        skills: ["Virtualization", "Networking", "Hypervisor", "Cloud Infrastructure", "High Availability", "Disaster Recovery", "WireGuard VPN"]
    },
];

const experienceList = document.querySelector(".experience-list");

experienceData.forEach(exp => {
    const container = document.createElement("div");
    container.className = "experience";

    container.innerHTML = `
    <div class="info">
        <h2 class="info" id="intro">${exp.company}</h2>
        <h5 style="color: grey;">${exp.duration}</h5>
        <div class="experience-achievements">
            ${exp.achievements.map(achievement => `<p>${achievement}</p>`).join("")}
        </div>
        <div class="experience-image">
            ${exp.image.map(img => `<img src="${img}" >`).join("")}
        </div>
        <p class="skill-text">Skill gained : </p>
        <div class="experience-skill">
        ${exp.skills.map(skill => `
            <div class="skill-gained">
                    <p>${skill}</p>
            </div>
            `).join("")}
        </div>
    </div>
`;
    experienceList.appendChild(container);
});

// Edu-container auto generate
const educationData = [
    {
        institution: "Asia Pacific University",
        program: "Diploma in Software Engineering",
        achievements: [
            "A CGPA of 3.94 was maintained throughout the diploma studies",
            "4.0 GPA for my first, second, fourth, and fifth semesters",
            "Full-stack developer (Built mobile and web applications using modern technologies)",
            "Rust Malaysia Greet-Up Meetup"
        ]
    },

    {
        institution: "Sijil Pelajaran Malaysia - SMK Dato Onn",
        program: "Multimedia stream (SPM, Malaysia national examination)",
        achievements: [
            "Utilized Adobe Flash and Autodesk 3D software for the final-year project",
            "Best Subject Award - Multimedia Production (SPM, Malaysia national examination) and History (2022/2023)",
            "Basic in Microsoft Office Suite and graphic design software (e.g., Word, Excel, PowerPoint, Adobe Photoshop)",
            "Basic versatile animator in 2D and 3D animation techniques (e.g., Adobe Flash, Autodesk 3D)",
        ]
    },

    {
        institution: "Srinakorn Foundation School",
        program: "Private Education Institution in Hat Yai, Thailand",
        achievements: [
            "Completed 7 years of education up to Grade 4",
            "Possess the capability in speaking, reading, writing, and listening",
            "Able to communicate effectively in Thai language"
        ]
    }
];

const eduList = document.querySelector("#edu-list");

educationData.forEach(edu => {
    const container = document.createElement("div");
    container.className = "edu-container";

    container.innerHTML = `
    <h4>${edu.institution}</h4>
    <p>${edu.program}</p>
    <div class="edu-achievement">
        ${edu.achievements.map(item => `<p>- ${item}</p>`).join("")}
    </div>`;

    eduList.appendChild(container);
});

// ===== Luxury cursor trail =====
(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return; // touch / reduced-motion users keep the normal cursor

    // ---- tweak these ----
    const TRAIL_POINTS = 26;              // longer = longer tail
    const FOLLOW = 0.42;                  // 0-1: how tightly each point follows the previous one
    const RING_EASE = 0.16;               // lower = ring lags more
    const HEAD_WIDTH = 3.2;               // px thickness at the cursor
    const HEAD_RGB = [245, 241, 234];     // warm white
    const TAIL_RGB = [81, 156, 3];        // your green #519C03
    const INTERACTIVE = 'a, button, #ham-menu, .projects, .picture, .skill-item';

    const canvas = document.createElement('canvas');
    canvas.className = 'cursor-trail';
    const ctx = canvas.getContext('2d');
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.append(canvas, dot, ring);

    let w = 0, h = 0;
    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2); // crisp on retina, capped for speed
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const points = Array.from({ length: TRAIL_POINTS }, () => ({ x: -100, y: -100 }));
    let running = false;
    let snap = true;   // true = next move teleports the trail (avoids a streak from the old position)
    let last = 0;

    const mix = (a, b, t) => a + (b - a) * t;

    function frame(now) {
        // dt = 1 at 60fps, so 120/144Hz screens animate at the same speed
        const dt = Math.min((now - last) / 16.667, 3);
        last = now;
        const follow = 1 - Math.pow(1 - FOLLOW, dt);
        const ringK = 1 - Math.pow(1 - RING_EASE, dt);

        // each point chases the one before it; the first chases the mouse
        let target = mouse;
        let motion = 0;
        for (const p of points) {
            const dx = target.x - p.x;
            const dy = target.y - p.y;
            p.x += dx * follow;
            p.y += dy * follow;
            motion += Math.abs(dx) + Math.abs(dy);
            target = p;
        }

        motion += Math.abs(mouse.x - ringPos.x) + Math.abs(mouse.y - ringPos.y);
        ringPos.x += (mouse.x - ringPos.x) * ringK;
        ringPos.y += (mouse.y - ringPos.y) * ringK;
        ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

        // draw the tapered ribbon
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';
        for (let i = 1; i < points.length - 1; i++) {
            const t = 1 - i / points.length;      // 1 at the head -> 0 at the tail
            const a = Math.pow(t, 1.6);           // fades faster toward the tail
            const p0 = points[i - 1], p1 = points[i], p2 = points[i + 1];
            const r = Math.round(mix(TAIL_RGB[0], HEAD_RGB[0], t));
            const g = Math.round(mix(TAIL_RGB[1], HEAD_RGB[1], t));
            const b = Math.round(mix(TAIL_RGB[2], HEAD_RGB[2], t));

            ctx.beginPath();
            ctx.moveTo((p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
            ctx.quadraticCurveTo(p1.x, p1.y, (p1.x + p2.x) / 2, (p1.y + p2.y) / 2);

            ctx.strokeStyle = `rgba(${r},${g},${b},${a * 0.14})`;   // soft glow pass
            ctx.lineWidth = HEAD_WIDTH * t * 4;
            ctx.stroke();

            ctx.strokeStyle = `rgba(${r},${g},${b},${a * 0.9})`;    // crisp core pass
            ctx.lineWidth = Math.max(HEAD_WIDTH * t, 0.4);
            ctx.stroke();
        }

        if (motion > 0.2) {
            requestAnimationFrame(frame);
        } else {                       // everything has settled: stop the loop
            running = false;
            ctx.clearRect(0, 0, w, h);
        }
    }

    function start() {
        if (running) return;
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
    }

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;

        if (snap) {
            snap = false;
            ringPos.x = mouse.x;
            ringPos.y = mouse.y;
            points.forEach(p => { p.x = mouse.x; p.y = mouse.y; });
            document.documentElement.classList.add('has-custom-cursor'); // hides the system cursor
            dot.classList.add('is-visible');
            ring.classList.add('is-visible');
        }
        start();
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', () => {
        snap = true;
        dot.classList.remove('is-visible');
        ring.classList.remove('is-visible');
    });

    document.addEventListener('pointerover', (e) => {
        const hovering = e.target instanceof Element && !!e.target.closest(INTERACTIVE);
        ring.classList.toggle('is-hover', hovering);
        dot.classList.toggle('is-hover', hovering);
    });
    window.addEventListener('pointerdown', () => ring.classList.add('is-down'));
    window.addEventListener('pointerup', () => ring.classList.remove('is-down'));
})();