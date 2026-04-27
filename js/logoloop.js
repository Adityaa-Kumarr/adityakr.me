document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("logo-loop-container");
    if (!container) return;

    // List of premium Devicon SVG URLs for programming languages with mapping names
    const icons = [
        { name: "python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
        { name: "javascript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
        { name: "java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
        { name: "c++", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
        { name: "c", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
        { name: "react", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
        { name: "node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
        { name: "html5", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
        { name: "css3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
        { name: "android", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg" },
        { name: "firebase", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg" },
        { name: "firestore", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg" },
        { name: "mysql", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
        { name: "git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
        { name: "kotlin", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kotlin/kotlin-original.svg" },
        { name: "figma", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
        { name: "cloudinary", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudinary/cloudinary-original.svg" },
        { name: "dropbox api", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dropbox/dropbox-original.svg" },
        { name: "netlify", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg" }
    ];

    // Inject the CSS required for the marquee, edge fading, AND the new skill-pill icon effect
    const style = document.createElement("style");
    style.innerHTML = `
        #logo-loop-container {
            width: 100%;
            overflow: hidden;
            padding: 5px 0;
            background: transparent;
            position: relative;
            -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
            mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
        
        .logo-marquee {
            display: flex;
            width: max-content;
            animation: scroll-left 35s linear infinite;
        }

        .logo-marquee:hover {
            animation-play-state: paused;
        }
        
        .logo-marquee img {
            height: 32px;
            width: 32px;
            margin: 0 25px;
            object-fit: contain;
            filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.05));
            transition: all 0.3s ease;
        }

        .logo-marquee img:hover,
        .logo-marquee img.active-skill {
            transform: scale(1.25);
            filter: drop-shadow(0 0 15px rgba(66, 133, 244, 0.4));
        }
        
        @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-50%)); }
        }

        /* Skill Pill Icon Effect */
        .skill-pill {
            display: inline-flex;
            align-items: center;
            overflow: hidden;
            white-space: nowrap;
        }

        .skill-pill img.pill-icon {
            width: 0;
            height: 16px;
            margin-right: 0;
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            filter: drop-shadow(0 0 5px rgba(66, 133, 244, 0.3));
        }

        .skill-pill:hover img.pill-icon {
            width: 16px;
            margin-right: 8px;
            opacity: 1;
        }
    `;
    document.head.appendChild(style);

    // Build the marquee DOM structure
    const marquee = document.createElement("div");
    marquee.className = "logo-marquee";

    const allIcons = [...icons, ...icons]; // Duplicate for seamless loop

    allIcons.forEach(icon => {
        const img = document.createElement("img");
        img.src = icon.src;
        img.alt = icon.name;
        img.dataset.skill = icon.name.toLowerCase();
        marquee.appendChild(img);
    });

    container.appendChild(marquee);

    // Link Skill Pills to Marquee Icons and Inject Pill Icons
    const skillPills = document.querySelectorAll(".skill-pill");
    
    skillPills.forEach(pill => {
        const skillName = pill.textContent.trim().toLowerCase();
        const iconData = icons.find(i => i.name.toLowerCase() === skillName);

        if (iconData) {
            // Prepend the icon to the pill (hidden by default via CSS)
            const iconImg = document.createElement("img");
            iconImg.src = iconData.src;
            iconImg.className = "pill-icon";
            pill.prepend(iconImg);
        }

        pill.addEventListener("mouseenter", () => {
            const matchingIcons = marquee.querySelectorAll("img[data-skill='" + skillName + "']");
            matchingIcons.forEach(icon => icon.classList.add("active-skill"));
            marquee.style.animationPlayState = "paused";
        });

        pill.addEventListener("mouseleave", () => {
            const matchingIcons = marquee.querySelectorAll("img[data-skill='" + skillName + "']");
            matchingIcons.forEach(icon => icon.classList.remove("active-skill"));
            marquee.style.animationPlayState = "running";
        });
    });
});
