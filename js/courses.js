/* ==========================================================================
   ENGLISH LIFE - COURSES DATA, FILTERING, SEARCH & MODAL
   ========================================================================== */

const COURSES_DATA = [
  {
    id: "english",
    category: "languages",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    tracks: ["General English", "Beginner to Advanced", "IELTS Preparation", "Speaking Club"],
    uz: {
      name: "Ingliz tili",
      desc: "Boshlang'ich darajadan Advanced va xalqaro IELTS imtihonlarigacha mukammal tayyorgarlik.",
      level: "Beginner – Advanced",
      duration: "3 – 9 oy",
      details: "General English, grammatika, akademik yozuv, IELTS tayyorlov va jonli Speaking Club mashg'ulotlarini o'z ichiga oladi."
    },
    ru: {
      name: "Английский язык",
      desc: "Комплексная подготовка от начального уровня до Advanced и международного экзамена IELTS.",
      level: "Beginner – Advanced",
      duration: "3 – 9 мес.",
      details: "Включает General English, грамматику, подготовку к IELTS и регулярный разговорный клуб Speaking Club."
    },
    en: {
      name: "English Language",
      desc: "Comprehensive training from Beginner to Advanced levels and international IELTS preparation.",
      level: "Beginner – Advanced",
      duration: "3 – 9 Months",
      details: "Covers General English, grammar, academic writing, IELTS Preparation, and interactive Speaking Club sessions."
    }
  },
  {
    id: "arabic",
    category: "languages",
    image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80",
    tracks: ["Beginner to Advanced", "Reading and Writing", "Grammar"],
    uz: {
      name: "Arab tili",
      desc: "Arab alifbosidan boshlab erkin o'qish, yozish va mukammal grammatika qoidalari.",
      level: "Beginner – Advanced",
      duration: "4 – 8 oy",
      details: "O'qish va yozish ko'nikmalari, sarf va nahv (grammatika) hamda og'zaki nutq amaliyoti."
    },
    ru: {
      name: "Арабский язык",
      desc: "Обучение с алфавита до уверенного чтения, письма и глубокого понимания грамматики.",
      level: "Beginner – Advanced",
      duration: "4 – 8 мес.",
      details: "Навыки чтения и письма, классическая и современная грамматика, разговорная практика."
    },
    en: {
      name: "Arabic Language",
      desc: "Structured learning from the alphabet to fluent reading, writing, and core Arabic grammar.",
      level: "Beginner – Advanced",
      duration: "4 – 8 Months",
      details: "Focuses on Reading and Writing fundamentals, structured Grammar, and practical comprehension."
    }
  },
  {
    id: "it",
    category: "it",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    tracks: ["HTML & CSS", "JavaScript", "Python", "Web Development"],
    uz: {
      name: "IT va Dasturlash",
      desc: "Zamonaviy veb-saytlar yaratish, JavaScript va Python dasturlash tillarini amaliy o'rganish.",
      level: "Noldan Pro gacha",
      duration: "4 – 8 oy",
      details: "HTML & CSS, zamonaviy JavaScript, Python asoslari va real loyihalar asosida Web Development."
    },
    ru: {
      name: "IT и Программирование",
      desc: "Практическое изучение веб-разработки, современного JavaScript и языка программирования Python.",
      level: "С нуля до Pro",
      duration: "4 – 8 мес.",
      details: "HTML & CSS, JavaScript, основы Python и полноценная веб-разработка с созданием портфолио."
    },
    en: {
      name: "IT & Programming",
      desc: "Hands-on training in modern web development, JavaScript, and Python programming.",
      level: "Beginner – Intermediate",
      duration: "4 – 8 Months",
      details: "Covers HTML & CSS, JavaScript, Python fundamentals, and full-cycle Web Development projects."
    }
  },
  {
    id: "japanese",
    category: "languages",
    image: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=800&q=80",
    tracks: ["Beginner Japanese", "JLPT Preparation"],
    uz: {
      name: "Yapon tili",
      desc: "Hiragana, Katakana, Kanji yozuvlari va xalqaro JLPT imtihonlariga tizimli tayyorgarlik.",
      level: "N5 – N2 (JLPT)",
      duration: "6 – 12 oy",
      details: "Boshlang'ich yapon tili, muloqot madaniyati va JLPT daraja imtihonlariga maxsus tayyorlov."
    },
    ru: {
      name: "Японский язык",
      desc: "Изучение Хираганы, Катаканы, Кандзи и системная подготовка к экзамену JLPT.",
      level: "N5 – N2 (JLPT)",
      duration: "6 – 12 мес.",
      details: "Японский язык для начинающих, грамматика и подготовка к международному экзамену JLPT."
    },
    en: {
      name: "Japanese Language",
      desc: "Master Hiragana, Katakana, Kanji, and prepare systematically for JLPT certification.",
      level: "Beginner – JLPT",
      duration: "6 – 12 Months",
      details: "Includes Beginner Japanese foundations, conversational practice, and structured JLPT Preparation."
    }
  },
  {
    id: "german",
    category: "languages",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
    tracks: ["Beginner to Advanced", "Grammar and Speaking"],
    uz: {
      name: "Nemis tili",
      desc: "Germaniyada o'qish va ishlashni maqsad qilganlar uchun A1 dan C1 gacha intensiv kurslar.",
      level: "A1 – C1",
      duration: "4 – 10 oy",
      details: "Nemis tili grammatikasi, jonli so'zlashuv amaliyoti va xalqaro sertifikat imtihonlariga tayyorgarlik."
    },
    ru: {
      name: "Немецкий язык",
      desc: "Интенсивные курсы от A1 до C1 для учёбы, карьеры и жизни в Германии.",
      level: "A1 – C1",
      duration: "4 – 10 мес.",
      details: "Грамматика немецкого языка, разговорная практика и подготовка к языковым экзаменам."
    },
    en: {
      name: "German Language",
      desc: "Structured courses from A1 to C1 designed for academic and career opportunities.",
      level: "Beginner – Advanced",
      duration: "4 – 10 Months",
      details: "Focuses on comprehensive German Grammar and Speaking fluency across all CEFR levels."
    }
  },
  {
    id: "russian",
    category: "languages",
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&w=800&q=80",
    tracks: ["General Russian", "Speaking Practice"],
    uz: {
      name: "Rus tili",
      desc: "Kundalik va akademik muloqotda ravon so'zlashish hamda to'g'ri yozish ko'nikmalari.",
      level: "Boshlang'ich – Yuqori",
      duration: "3 – 6 oy",
      details: "General Russian kursi, so'z boyligini oshirish va erkin muloqot (Speaking Practice) darslari."
    },
    ru: {
      name: "Русский язык",
      desc: "Развитие грамотной устной и письменной речи для учёбы, работы и повседневного общения.",
      level: "Начальный – Продвинутый",
      duration: "3 – 6 мес.",
      details: "Общий курс русского языка (General Russian) и интенсивная разговорная практика."
    },
    en: {
      name: "Russian Language",
      desc: "Build confident communication skills in both everyday conversation and formal Russian.",
      level: "Beginner – Advanced",
      duration: "3 – 6 Months",
      details: "Combines General Russian grammar with interactive Speaking Practice sessions."
    }
  },
  {
    id: "korean",
    category: "languages",
    image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=800&q=80",
    tracks: ["Beginner to Advanced", "TOPIK Preparation"],
    uz: {
      name: "Koreys tili",
      desc: "Hangul alifbosidan boshlab Janubiy Koreya universitetlari uchun TOPIK tayyorlov kurslari.",
      level: "TOPIK I – II",
      duration: "4 – 9 oy",
      details: "Boshlang'ich koreys tili, tinglab tushunish, o'qish va TOPIK imtihonlariga maxsus tayyorgarlik."
    },
    ru: {
      name: "Корейский язык",
      desc: "От изучения алфавита Хангыль до успешной сдачи международного экзамена TOPIK.",
      level: "TOPIK I – II",
      duration: "4 – 9 мес.",
      details: "Курсы от начального до продвинутого уровня и специализированная подготовка к TOPIK."
    },
    en: {
      name: "Korean Language",
      desc: "Learn Hangul and advance through structured levels toward official TOPIK certification.",
      level: "Beginner – Advanced",
      duration: "4 – 9 Months",
      details: "Includes Beginner to Advanced Korean tracks and targeted TOPIK Preparation."
    }
  },
  {
    id: "mathematics",
    category: "science",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    tracks: ["School Mathematics", "Advanced Mathematics"],
    uz: {
      name: "Matematika",
      desc: "Maktab dasturini mustahkamlash, mantiqiy fikrlash va oliy o'quv yurtlariga tayyorgarlik.",
      level: "Maktab – Abituriyent",
      duration: "3 – 9 oy",
      details: "Maktab matematikasi, algebra, geometriya va chuqurlashtirilgan (Advanced) matematika kurslari."
    },
    ru: {
      name: "Математика",
      desc: "Углублённое изучение школьной программы, развитие логики и подготовка к поступлению в вузы.",
      level: "Школьный – Продвинутый",
      duration: "3 – 9 мес.",
      details: "Школьная математика, алгебра, геометрия и курс углублённой математики."
    },
    en: {
      name: "Mathematics",
      desc: "Strengthen core analytical skills from school curriculum to advanced university entrance prep.",
      level: "School – Advanced",
      duration: "3 – 9 Months",
      details: "Covers School Mathematics foundations as well as Advanced Mathematics problem-solving."
    }
  }
];

let activeCategory = "all";
let searchQuery = "";

function renderCourses() {
  const grid = document.getElementById("coursesGrid");
  if (!grid) return;

  const lang = typeof getCurrentLanguage === "function" ? getCurrentLanguage() : "uz";
  const dict = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[lang]) ? TRANSLATIONS[lang] : {};

  const filtered = COURSES_DATA.filter(course => {
    const matchesCategory = activeCategory === "all" || course.category === activeCategory;
    const content = course[lang] || course.en;
    const haystack = (content.name + " " + content.desc + " " + course.tracks.join(" ")).toLowerCase();
    const matchesSearch = haystack.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted); padding: 2rem;">No matching courses found.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(course => {
    const content = course[lang] || course.en;
    const tracksHtml = course.tracks.map(t => `<span class="track-pill">${t}</span>`).join("");

    return `
      <article class="course-card">
        <div class="course-img-wrap">
          <img src="${course.image}" alt="${content.name}" loading="lazy">
          <span class="course-tag">${content.level}</span>
        </div>
        <div class="course-body">
          <h3>${content.name}</h3>
          <p class="course-desc">${content.desc}</p>
          <div class="course-tracks">${tracksHtml}</div>
          <div class="course-meta">
            <span><i class="fa-regular fa-clock"></i> ${content.duration}</span>
            <span><i class="fa-solid fa-layer-group"></i> ${content.level}</span>
          </div>
          <button class="btn btn-outline btn-sm" onclick="openCourseModal('${course.id}')">
            ${dict.btn_learn_more || "Learn More"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function openCourseModal(courseId) {
  const modal = document.getElementById("courseModal");
  if (!modal) return;

  const course = COURSES_DATA.find(c => c.id === courseId);
  if (!course) return;

  const lang = typeof getCurrentLanguage === "function" ? getCurrentLanguage() : "uz";
  const content = course[lang] || course.en;
  const dict = (typeof TRANSLATIONS !== "undefined" && TRANSLATIONS[lang]) ? TRANSLATIONS[lang] : {};

  document.getElementById("modalCourseTitle").textContent = content.name;
  document.getElementById("modalCourseDesc").textContent = content.details;
  document.getElementById("modalCourseMeta").textContent = `${content.level} • ${content.duration}`;
  document.getElementById("modalCourseTracks").innerHTML = course.tracks
    .map(t => `<span class="track-pill">${t}</span>`)
    .join("");

  const enrollBtn = document.getElementById("modalEnrollBtn");
  enrollBtn.textContent = dict.btn_enroll_course || "Enroll Now";
  enrollBtn.onclick = () => {
    closeCourseModal();
    const courseSelect = document.getElementById("regCourse");
    if (courseSelect) {
      courseSelect.value = course.id;
      document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `contact.html?course=${course.id}`;
    }
  };

  modal.classList.add("open");
}

function closeCourseModal() {
  document.getElementById("courseModal")?.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCourses();

  // Category buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter");
      renderCourses();
    });
  });

  // Search input
  const searchInput = document.getElementById("courseSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderCourses();
    });
  }

  // Close modal on backdrop click
  const modal = document.getElementById("courseModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCourseModal();
    });
  }
});