const CONFIG = {
  // Change this date to your real conference date later if needed.
  // Format: YYYY-MM-DDTHH:mm:ss-04:00
  conferenceDate: "2027-04-17T08:00:00-04:00",

  // Paste your deployed Google Apps Script web app URL here.
  // Leave as "" and the form will stay in demo mode.
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbxgYDz55-x6qile65hNIK4VF-wzczrmvy4l-rc0zxvvZUrKiXIgy9H1N2mjdntAzCE/exec",

  conferenceName: "BMUN 2027",
  schoolName: "Beacon High School",
  location: "522 West 44th Street, NYC"
};

const OFFICERS = [
  {
    name: "Ava Martinez",
    role: "Secretary-General",
    bio: "Oversees conference vision, leadership, and delegate experience across BMUN 2027."
  },
  {
    name: "Ethan Chen",
    role: "Director-General",
    bio: "Coordinates logistics, execution, and conference-day operations to keep everything running smoothly."
  },
  {
    name: "Sofia Patel",
    role: "USG Committees",
    bio: "Designs committee experiences that are engaging, balanced, and competitive for all delegates."
  },
  {
    name: "Jordan Kim",
    role: "USG Delegates",
    bio: "Supports outreach, communication, and delegate preparation before and during the conference."
  }
];

const SCHEDULE = [
  {
    title: "Check-In & Registration",
    start: "08:00",
    end: "08:45",
    description: "Delegates arrive, receive materials, and check in at the registration desk."
  },
  {
    title: "Opening Ceremony",
    start: "09:00",
    end: "09:30",
    description: "Welcome remarks, conference overview, and announcements."
  },
  {
    title: "Committee Session I",
    start: "09:40",
    end: "11:20",
    description: "Opening speeches, agenda setting, and early moderated caucuses."
  },
  {
    title: "Lunch",
    start: "11:30",
    end: "12:15",
    description: "Lunch break for delegates and advisors."
  },
  {
    title: "Committee Session II",
    start: "12:25",
    end: "14:05",
    description: "Debate continues with bloc formation, working papers, and negotiation."
  },
  {
    title: "Committee Session III",
    start: "14:15",
    end: "15:20",
    description: "Resolution writing, final debate, and voting procedures."
  },
  {
    title: "Closing Ceremony & Awards",
    start: "15:40",
    end: "16:15",
    description: "Awards, final remarks, and conference close."
  }
];

const loader = document.getElementById("loader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const registrationForm = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const formMessage = document.getElementById("formMessage");
const revealItems = document.querySelectorAll(".reveal");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const scheduleList = document.getElementById("scheduleList");
const scheduleStatus = document.getElementById("scheduleStatus");
const scheduleNote = document.getElementById("scheduleNote");
const teamGrid = document.getElementById("teamGrid");

function setThemeFromStorage() {
  const savedTheme = localStorage.getItem("bmun-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeIcon.textContent = "☀️";
  } else {
    themeIcon.textContent = "🌙";
  }
}

function initLoader() {
  document.body.classList.add("no-scroll");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.remove("no-scroll");
    }, 1700);
  });
}

function initThemeToggle() {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("bmun-theme", isDark ? "dark" : "light");
    themeIcon.textContent = isDark ? "☀️" : "🌙";
  });
}

function initMenu() {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });

  window.addEventListener("click", (event) => {
    const clickedInsideNav = navLinks.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideNav && !clickedMenuButton) {
      navLinks.classList.remove("show");
    }
  });
}

function startCountdown() {
  const eventDate = new Date(CONFIG.conferenceDate).getTime();

  function updateCountdown() {
    const now = Date.now();
    const distance = eventDate - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const day = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hour = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minute = Math.floor((distance / (1000 * 60)) % 60);
    const second = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(day).padStart(2, "0");
    hoursEl.textContent = String(hour).padStart(2, "0");
    minutesEl.textContent = String(minute).padStart(2, "0");
    secondsEl.textContent = String(second).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function parseTimeToMinutes(timeString) {
  const [hours, minutes] = timeString.split(":").map(Number);
  return hours * 60 + minutes;
}

function getConferenceStatus() {
  const now = new Date();
  const eventDate = new Date(CONFIG.conferenceDate);

  const sameDate =
    now.getFullYear() === eventDate.getFullYear() &&
    now.getMonth() === eventDate.getMonth() &&
    now.getDate() === eventDate.getDate();

  if (now < eventDate) {
    return { label: "Upcoming", note: `${CONFIG.conferenceName} schedule preview` };
  }

  if (sameDate) {
    return { label: "Live", note: "Conference day is active right now" };
  }

  return { label: "Complete", note: "Conference day timeline archive" };
}

function renderSchedule() {
  const now = new Date();
  const eventDate = new Date(CONFIG.conferenceDate);
  const sameDate =
    now.getFullYear() === eventDate.getFullYear() &&
    now.getMonth() === eventDate.getMonth() &&
    now.getDate() === eventDate.getDate();

  const status = getConferenceStatus();
  scheduleStatus.textContent = status.label;
  scheduleNote.textContent = status.note;

  scheduleStatus.classList.remove("live");
  if (status.label === "Live") {
    scheduleStatus.classList.add("live");
  }

  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  scheduleList.innerHTML = SCHEDULE.map((item) => {
    const startMinutes = parseTimeToMinutes(item.start);
    const endMinutes = parseTimeToMinutes(item.end);
    const isActive = sameDate && currentMinutes >= startMinutes && currentMinutes < endMinutes;

    return `
      <article class="schedule-item ${isActive ? "active" : ""}">
        <div class="schedule-time">${item.start} – ${item.end}</div>
        <div class="schedule-content">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
        <div class="schedule-badge ${isActive ? "live" : ""}">
          ${isActive ? "Live Now" : "Scheduled"}
        </div>
      </article>
    `;
  }).join("");
}

function avatarDataURI(name, accent1, accent2) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${accent1}" />
          <stop offset="100%" stop-color="${accent2}" />
        </linearGradient>
      </defs>
      <rect width="240" height="240" rx="120" fill="url(#g)" />
      <circle cx="120" cy="90" r="40" fill="rgba(255,255,255,0.22)" />
      <path d="M50 210c10-42 42-66 70-66s60 24 70 66" fill="rgba(255,255,255,0.22)" />
      <text
        x="50%"
        y="53%"
        dominant-baseline="middle"
        text-anchor="middle"
        font-family="Inter, Arial, sans-serif"
        font-size="56"
        font-weight="800"
        fill="white"
      >
        ${initials}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderTeam() {
  const colors = [
    ["#2d6cff", "#6f52ff"],
    ["#00a5ff", "#18c6bc"],
    ["#6f52ff", "#9c7dff"],
    ["#2d6cff", "#18c6bc"]
  ];

  teamGrid.innerHTML = OFFICERS.map((officer, index) => {
    const [c1, c2] = colors[index % colors.length];
    const avatar = avatarDataURI(officer.name, c1, c2);

    return `
      <article class="team-card reveal">
        <img src="${avatar}" alt="${officer.name}" class="team-avatar" />
        <span class="team-role">${officer.role}</span>
        <h3>${officer.name}</h3>
        <p class="team-bio">${officer.bio}</p>
      </article>
    `;
  }).join("");
}

function initRevealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

function initTiltCards() {
  const cards = document.querySelectorAll(".tilt-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateY = ((x / rect.width) - 0.5) * 8;
      const rotateX = ((y / rect.height) - 0.5) * -8;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

async function submitToGoogleSheets(payload) {
  if (!CONFIG.googleScriptUrl) {
    return { ok: true, demo: true };
  }

  const response = await fetch(CONFIG.googleScriptUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  return result;
}

function initRegistrationForm() {
  registrationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = {
      conference: CONFIG.conferenceName,
      submittedAt: new Date().toISOString(),
      name: document.getElementById("name").value.trim(),
      school: document.getElementById("school").value.trim(),
      email: document.getElementById("email").value.trim(),
      experience: document.getElementById("experience").value,
      committee: document.getElementById("committee").value,
      role: document.getElementById("role").value,
      message: document.getElementById("message").value.trim()
    };

    if (
      !formData.name ||
      !formData.school ||
      !formData.email ||
      !formData.experience ||
      !formData.committee ||
      !formData.role
    ) {
      formMessage.textContent = "Please fill in all required fields.";
      formMessage.style.color = "var(--danger)";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
    formMessage.textContent = "Sending your registration...";
    formMessage.style.color = "var(--text-muted)";

    try {
      const result = await submitToGoogleSheets(formData);

      if (result.ok) {
        if (result.demo) {
          formMessage.textContent =
            `Demo mode: ${formData.name}, your BMUN 2027 registration looks good. Connect Google Sheets when you're ready.`;
        } else {
          formMessage.textContent =
            `Thank you, ${formData.name}! Your BMUN 2027 registration was submitted successfully.`;
        }

        formMessage.style.color = "var(--success)";
        registrationForm.reset();
      } else {
        throw new Error(result.error || "Submission failed.");
      }
    } catch (error) {
      formMessage.textContent =
        "There was a problem submitting the form. Check your Google Apps Script URL and try again.";
      formMessage.style.color = "var(--danger)";
      console.error(error);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Registration";
    }
  });
}

setThemeFromStorage();
initLoader();
initThemeToggle();
initMenu();
startCountdown();
renderSchedule();
setInterval(renderSchedule, 60000);
renderTeam();
initRegistrationForm();

window.addEventListener("load", () => {
  initRevealOnScroll();
  initTiltCards();
});