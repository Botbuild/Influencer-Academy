const storageKey = "influencer-academy:progress:v1";
const today = new Date().toISOString().slice(0, 10);

const lessons = [
  {
    id: "audience",
    title: "Understanding Your Audience",
    short: "Know who you are creating for before you plan what to post.",
    outcome: "Build a clear audience snapshot with interests, needs, and viewing habits.",
    blocks: [
      {
        heading: "Who are you creating for?",
        body: "A strong creator does not begin with a vague dream of more views. They begin by naming the people they want to help, entertain, teach, or inspire.",
        bullets: ["Describe the viewer's age range and experience level.", "Write what they already care about.", "Name the problem, curiosity, or feeling your content answers."]
      },
      {
        heading: "Audience research basics",
        body: "Research means listening before posting. Read comments, study questions in communities, notice what viewers replay, and compare how similar creators package the same topic.",
        bullets: ["Collect repeated questions from comments.", "Notice words your audience uses.", "Track formats that earn thoughtful responses."]
      },
      {
        heading: "Interests and demographics",
        body: "Demographics describe who someone is. Interests explain why they watch. Combine both to make content that feels specific without becoming narrow.",
        bullets: ["Demographic: teen gamer, beginner artist, student athlete.", "Interest: wants faster improvement, funny examples, low-budget tools.", "Content promise: what your viewer can expect from you every week."]
      }
    ],
    quiz: {
      question: "What is the best reason to define a target audience?",
      options: ["To make every post feel more relevant and useful", "To copy the biggest creator in your niche", "To avoid learning from analytics"],
      answer: 0
    },
    exercise: "Create one audience persona with a name, goal, favorite platform, biggest frustration, and one content idea that would help them."
  },
  {
    id: "brand",
    title: "Building a Personal Brand",
    short: "Make your channel memorable with a clear niche, style, and promise.",
    outcome: "Define a creator identity people can recognize across posts.",
    blocks: [
      {
        heading: "What makes a creator memorable?",
        body: "A memorable creator has a point of view. Viewers remember the mix of topic, tone, format, values, and visual signals.",
        bullets: ["Topic: what you talk about.", "Tone: how your content feels.", "Promise: why viewers should return."]
      },
      {
        heading: "Choosing a niche",
        body: "A niche is not a cage. It is a starting lane. Good niches combine what you care about, what you can keep making, and what a real audience wants.",
        bullets: ["Too broad: gaming.", "Clearer: cozy game reviews for busy students.", "Flexible: study, routines, and tools for creative teens."]
      },
      {
        heading: "Visual identity and consistency",
        body: "Colors, fonts, thumbnails, channel art, captions, and editing rhythm all teach viewers how to recognize you quickly.",
        bullets: ["Pick two or three repeatable colors.", "Use a consistent thumbnail structure.", "Keep your voice and values steady even as formats change."]
      }
    ],
    quiz: {
      question: "Which choice best describes a useful creator brand?",
      options: ["A recognizable promise, style, and point of view", "A random mix of whatever is trending", "A logo with no consistent content"],
      answer: 0
    },
    exercise: "Write a one-sentence brand promise: I create [type of content] for [audience] so they can [benefit]."
  },
  {
    id: "strategy",
    title: "Content Strategy",
    short: "Plan ideas with pillars, calendars, and a smart balance of trends and originality.",
    outcome: "Build a repeatable content plan instead of waiting for inspiration.",
    blocks: [
      {
        heading: "Planning content",
        body: "Planning protects creativity. When you know your next few posts, you can spend more energy making the idea better.",
        bullets: ["Keep a running idea bank.", "Batch similar tasks like scripting or thumbnail sketches.", "Plan around school, activities, and realistic energy."]
      },
      {
        heading: "Content pillars",
        body: "Pillars are the recurring categories your audience can expect. They make brainstorming easier and help your brand feel coherent.",
        bullets: ["Teach: tutorials, explainers, breakdowns.", "Connect: stories, behind-the-scenes, reactions.", "Entertain: challenges, experiments, formats with a twist."]
      },
      {
        heading: "Trends and originality",
        body: "A trend is useful when it supports your audience and brand. Add your angle, your example, or your format so the idea still belongs to you.",
        bullets: ["Ask why the trend works.", "Connect it to one content pillar.", "Change the hook, audience, or outcome."]
      }
    ],
    quiz: {
      question: "What is a content pillar?",
      options: ["A recurring category that guides your ideas", "A one-time viral sound", "A rule that stops experimentation"],
      answer: 0
    },
    exercise: "Choose three content pillars and plan one post for each pillar this week."
  },
  {
    id: "storytelling",
    title: "Storytelling and Engagement",
    short: "Use hooks, pacing, and audience participation to make content memorable.",
    outcome: "Shape videos so viewers know why to keep watching and how to respond.",
    blocks: [
      {
        heading: "Hooks and openings",
        body: "A hook creates a reason to watch now. It can be a question, promise, surprising result, clear challenge, or relatable problem.",
        bullets: ["Start with the result or tension.", "Cut slow setup.", "Make the viewer curious about the payoff."]
      },
      {
        heading: "Keeping viewers interested",
        body: "Retention comes from forward motion. Each moment should answer a question, raise a new one, reveal progress, or add personality.",
        bullets: ["Use clear steps.", "Show progress visually.", "Remove repeated points."]
      },
      {
        heading: "Encouraging engagement",
        body: "Good engagement prompts invite real opinions instead of empty comments. Ask viewers to choose, compare, share an example, or vote on the next experiment.",
        bullets: ["Ask one specific question.", "Respond to early comments.", "Turn audience questions into future posts."]
      }
    ],
    quiz: {
      question: "Which hook is strongest?",
      options: ["I tried three study setups to find the one that actually helped me focus", "Hey guys, welcome back to my channel", "This is a video"],
      answer: 0
    },
    exercise: "Rewrite a video idea with a stronger hook, three story beats, and one specific audience question."
  },
  {
    id: "presentation",
    title: "Thumbnails, Titles, and Presentation",
    short: "Improve click-through with clearer titles, stronger visuals, and better packaging.",
    outcome: "Package content so the viewer understands the value before clicking.",
    blocks: [
      {
        heading: "Thumbnail design principles",
        body: "Thumbnails need clarity at small sizes. Strong contrast, simple composition, expressive faces or objects, and one obvious idea usually beat clutter.",
        bullets: ["Use one main focal point.", "Make text short or skip it.", "Check the thumbnail at phone size."]
      },
      {
        heading: "Effective titles",
        body: "A title should create curiosity while staying honest. It tells the viewer what they will get and why it matters.",
        bullets: ["Name the outcome.", "Avoid vague titles.", "Pair title and thumbnail so they add different information."]
      },
      {
        heading: "Visual communication",
        body: "Presentation includes framing, lighting, captions, audio clarity, editing choices, and the first seconds of the video.",
        bullets: ["Clean audio beats fancy visuals.", "Use captions when they improve clarity.", "Keep visual style consistent with your brand."]
      }
    ],
    quiz: {
      question: "What is the main job of a thumbnail?",
      options: ["Communicate the video's idea quickly and clearly", "Include every detail from the video", "Hide what the video is about"],
      answer: 0
    },
    exercise: "Sketch two thumbnail concepts for the same video: one curiosity-based and one result-based."
  },
  {
    id: "consistency",
    title: "Growth Through Consistency",
    short: "Build long-term habits, learn from analytics, and improve one post at a time.",
    outcome: "Create a sustainable creator routine that survives busy weeks.",
    blocks: [
      {
        heading: "Long-term thinking",
        body: "Growth is easier to sustain when each post is practice. The goal is not instant fame. The goal is becoming more useful, original, and reliable.",
        bullets: ["Judge progress over months.", "Keep a realistic upload rhythm.", "Protect your health and school responsibilities."]
      },
      {
        heading: "Tracking improvement",
        body: "Track one or two signals at a time. Look for patterns in retention, comments, click-through, shares, and audience questions.",
        bullets: ["What made people click?", "Where did viewers stop watching?", "What should the next post test?"]
      },
      {
        heading: "Building habits",
        body: "Consistency is a workflow. Create repeatable times for brainstorming, scripting, recording, editing, publishing, and reviewing results.",
        bullets: ["Use templates for repeat formats.", "Plan smaller posts during busy weeks.", "Review every upload with one lesson learned."]
      }
    ],
    quiz: {
      question: "Which habit supports long-term creator growth?",
      options: ["Review each post and choose one thing to improve next time", "Delete every post that is not viral", "Change your niche every week"],
      answer: 0
    },
    exercise: "Design a weekly creator routine with one planning block, one production block, one editing block, and one review block."
  }
];

const badgeList = [
  ["first-step", "First Step", "Complete your first lesson."],
  ["quiz-sharp", "Quiz Sharp", "Answer three quizzes correctly."],
  ["brand-builder", "Brand Builder", "Complete the brand lesson."],
  ["planner", "Content Planner", "Save the content planner activity."],
  ["streak-3", "3-Day Streak", "Study on three different days."],
  ["graduate", "Academy Graduate", "Complete all lessons."]
];

const resources = [
  ["Audience Research Checklist", "A short checklist for finding viewer questions, interests, and content gaps."],
  ["Thumbnail Review Sheet", "A phone-size packaging check for focal point, contrast, emotion, and promise."],
  ["Content Calendar Template", "A weekly planning format for pillars, hooks, recording tasks, and review notes."],
  ["Analytics Reflection Guide", "Simple questions to turn watch time, comments, and clicks into next steps."]
];

const activities = {
  persona: {
    title: "Audience Persona Builder",
    intro: "Create a specific viewer profile so your ideas have someone real to serve.",
    fields: [
      ["name", "Persona name", "input", "Maya, 15"],
      ["platform", "Favorite platform", "select", ["YouTube", "TikTok", "Instagram", "Twitch", "Podcast"]],
      ["goal", "Viewer goal", "textarea", "What are they trying to learn, feel, or become?"],
      ["frustration", "Biggest frustration", "textarea", "What gets in their way?"],
      ["idea", "Helpful content idea", "textarea", "Write one video idea for this viewer."]
    ]
  },
  brand: {
    title: "Brand Identity Worksheet",
    intro: "Define the signals that make your content recognizable.",
    fields: [
      ["niche", "Niche", "input", "Budget fashion for creative teens"],
      ["promise", "Brand promise", "textarea", "I create... for... so they can..."],
      ["tone", "Tone", "select", ["Helpful", "Funny", "Calm", "Bold", "Curious"]],
      ["colors", "Visual colors", "input", "Red, aqua, warm yellow"],
      ["rules", "Consistency rules", "textarea", "What will stay consistent across videos?"]
    ]
  },
  planner: {
    title: "Content Planner",
    intro: "Plan a week of posts using pillars, hooks, and production tasks.",
    fields: [
      ["pillar", "Content pillar", "select", ["Teach", "Connect", "Entertain", "Review", "Behind the scenes"]],
      ["topic", "Post topic", "input", "How I plan videos after school"],
      ["hook", "Opening hook", "textarea", "Start with the first line viewers hear or see."],
      ["publish", "Publish day", "select", ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]],
      ["tasks", "Production tasks", "textarea", "Script, record, edit, thumbnail, upload."]
    ],
    badge: "planner"
  },
  thumbnail: {
    title: "Thumbnail Design Challenge",
    intro: "Practice packaging one idea in a clear, phone-size visual.",
    fields: [
      ["video", "Video idea", "input", "I tested three desk setups"],
      ["focus", "Main focal point", "input", "Messy desk vs focused desk"],
      ["emotion", "Emotion or contrast", "select", ["Surprise", "Before/after", "Mistake", "Challenge", "Result"]],
      ["words", "Thumbnail words", "input", "Too many?"],
      ["title", "Matching title", "textarea", "Write a title that adds context without repeating the thumbnail."]
    ]
  },
  story: {
    title: "Storytelling Exercise",
    intro: "Shape a video idea with a hook, three beats, and a viewer prompt.",
    fields: [
      ["hook", "Hook", "textarea", "What creates curiosity in the first five seconds?"],
      ["beat1", "Beat 1", "input", "Setup"],
      ["beat2", "Beat 2", "input", "Experiment or conflict"],
      ["beat3", "Beat 3", "input", "Result or lesson"],
      ["question", "Audience question", "textarea", "Ask one specific question viewers can answer."]
    ]
  }
};

const defaultState = {
  completed: [],
  quizCorrect: [],
  badges: [],
  worksheets: {},
  streak: 0,
  lastStudyDate: "",
  challengeJoined: false
};

let state = loadState();
let activeLesson = lessons[0].id;
let activeActivity = "persona";

const els = {
  navToggle: document.querySelector(".nav-toggle"),
  topNav: document.querySelector(".top-nav"),
  overviewProgress: document.querySelector("#overviewProgress"),
  completedCount: document.querySelector("#completedCount"),
  progressPercent: document.querySelector("#progressPercent"),
  progressMessage: document.querySelector("#progressMessage"),
  dashboardMeter: document.querySelector("#dashboardMeter"),
  streakCount: document.querySelector("#streakCount"),
  streakMessage: document.querySelector("#streakMessage"),
  nextLessonLabel: document.querySelector("#nextLessonLabel"),
  nextLessonButton: document.querySelector("#nextLessonButton"),
  badgeRow: document.querySelector("#badgeRow"),
  curriculumGrid: document.querySelector("#curriculumGrid"),
  lessonNav: document.querySelector("#lessonNav"),
  lessonPage: document.querySelector("#lessonPage"),
  activityTabs: [...document.querySelectorAll(".activity-tabs button")],
  activityPanel: document.querySelector("#activityPanel"),
  resourceGrid: document.querySelector("#resourceGrid"),
  certificateTitle: document.querySelector("#certificateTitle"),
  certificateCopy: document.querySelector("#certificateCopy"),
  certificateButton: document.querySelector("#certificateButton"),
  joinChallenge: document.querySelector("#joinChallenge"),
  toast: document.querySelector("#toast"),
  startLearning: document.querySelector("#startLearning")
};

function loadState() {
  try {
    return { ...structuredClone(defaultState), ...(JSON.parse(localStorage.getItem(storageKey)) || {}) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function percentComplete() {
  return Math.round((state.completed.length / lessons.length) * 100);
}

function lessonProgress(lesson) {
  let score = 0;
  if (state.quizCorrect.includes(lesson.id)) score += 50;
  if (state.completed.includes(lesson.id)) score += 50;
  return score;
}

function firstIncompleteLesson() {
  return lessons.find((lesson) => !state.completed.includes(lesson.id)) || lessons[lessons.length - 1];
}

function touchStudyStreak() {
  if (state.lastStudyDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.streak = state.lastStudyDate === yesterday ? state.streak + 1 : 1;
  state.lastStudyDate = today;
  if (state.streak >= 3) awardBadge("streak-3");
  saveState();
}

function awardBadge(id) {
  if (!state.badges.includes(id)) {
    state.badges.push(id);
    showToast(`Badge earned: ${badgeList.find((badge) => badge[0] === id)?.[1] || "New badge"}`);
  }
}

function maybeAwardBadges() {
  if (state.completed.length >= 1) awardBadge("first-step");
  if (state.quizCorrect.length >= 3) awardBadge("quiz-sharp");
  if (state.completed.includes("brand")) awardBadge("brand-builder");
  if (state.completed.length === lessons.length) awardBadge("graduate");
}

function renderAll() {
  maybeAwardBadges();
  renderDashboard();
  renderBadges();
  renderCurriculum();
  renderLessonNav();
  renderLesson(activeLesson);
  renderActivity(activeActivity);
  renderResources();
  renderCertificate();
  saveState();
}

function renderDashboard() {
  const percent = percentComplete();
  const next = firstIncompleteLesson();
  els.overviewProgress.textContent = `${percent}%`;
  els.completedCount.textContent = `${state.completed.length} / ${lessons.length}`;
  els.progressPercent.textContent = `${percent}%`;
  els.dashboardMeter.style.width = `${percent}%`;
  els.progressMessage.textContent = percent === 100 ? "Course complete. Keep refining your creator system." : "Next step: finish the recommended lesson.";
  els.streakCount.textContent = state.streak;
  els.streakMessage.textContent = state.streak ? "Your study habit is active." : "Complete a lesson to start a study streak.";
  els.nextLessonLabel.textContent = `Lesson ${lessons.indexOf(next) + 1}: ${next.title}`;
  els.nextLessonButton.onclick = () => openLesson(next.id);
}

function renderBadges() {
  els.badgeRow.innerHTML = badgeList.map(([id, name, description]) => {
    const earned = state.badges.includes(id);
    return `<span class="badge-pill ${earned ? "" : "locked"}" title="${description}"><span class="badge-dot"></span>${name}</span>`;
  }).join("");
}

function renderCurriculum() {
  els.curriculumGrid.innerHTML = lessons.map((lesson, index) => {
    const progress = lessonProgress(lesson);
    const complete = state.completed.includes(lesson.id);
    return `
      <article class="curriculum-card ${complete ? "complete" : ""}">
        <div class="curriculum-top">
          <span class="curriculum-index">${String(index + 1).padStart(2, "0")}</span>
          <span class="status-chip ${complete ? "done" : ""}">${complete ? "Complete" : `${progress}%`}</span>
        </div>
        <h3>${lesson.title}</h3>
        <p>${lesson.short}</p>
        <div class="progress-track"><span style="width:${progress}%"></span></div>
        <button type="button" class="text-button" data-open-lesson="${lesson.id}">${complete ? "Review Lesson" : "Start Lesson"}</button>
      </article>
    `;
  }).join("");
  els.curriculumGrid.querySelectorAll("[data-open-lesson]").forEach((button) => {
    button.addEventListener("click", () => openLesson(button.dataset.openLesson));
  });
}

function renderLessonNav() {
  els.lessonNav.innerHTML = lessons.map((lesson, index) => {
    const complete = state.completed.includes(lesson.id);
    return `
      <button type="button" class="lesson-link ${lesson.id === activeLesson ? "active" : ""} ${complete ? "complete" : ""}" data-lesson="${lesson.id}">
        <span class="lesson-number">${index + 1}</span>
        <span><strong>${lesson.title}</strong><small>${complete ? "Completed" : `${lessonProgress(lesson)}% complete`}</small></span>
        <span class="status-chip ${complete ? "done" : ""}">${complete ? "Done" : "Open"}</span>
      </button>
    `;
  }).join("");
  els.lessonNav.querySelectorAll("[data-lesson]").forEach((button) => {
    button.addEventListener("click", () => openLesson(button.dataset.lesson));
  });
}

function renderLesson(id) {
  const lesson = lessons.find((item) => item.id === id) || lessons[0];
  const complete = state.completed.includes(lesson.id);
  const quizDone = state.quizCorrect.includes(lesson.id);
  els.lessonPage.innerHTML = `
    <div class="lesson-hero">
      <div>
        <p class="eyebrow">Lesson ${lessons.indexOf(lesson) + 1}</p>
        <h2>${lesson.title}</h2>
        <p class="lesson-intro">${lesson.outcome}</p>
      </div>
      <button type="button" class="complete-button ${complete ? "done" : ""}" id="completeLesson">${complete ? "Completed" : "Mark Complete"}</button>
    </div>
    <div class="lesson-body">
      <div>
        ${lesson.blocks.map((block) => `
          <article class="content-block">
            <h3>${block.heading}</h3>
            <p>${block.body}</p>
            <ul>${block.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>
          </article>
        `).join("")}
      </div>
      <aside>
        <article class="quiz-card">
          <h3>Quiz</h3>
          <p>${lesson.quiz.question}</p>
          <div class="quiz-options">
            ${lesson.quiz.options.map((option, index) => `<button type="button" data-answer="${index}" ${quizDone ? "disabled" : ""}>${option}</button>`).join("")}
          </div>
          <p class="quiz-feedback">${quizDone ? "Correct answer saved." : "Choose the strongest answer."}</p>
        </article>
        <article class="exercise-card">
          <h3>Interactive Exercise</h3>
          <p>${lesson.exercise}</p>
          <div class="note-box">Use the worksheet section below to save your answer and turn this lesson into a real creator decision.</div>
        </article>
      </aside>
    </div>
  `;

  const quizButtons = [...els.lessonPage.querySelectorAll("[data-answer]")];
  const feedback = els.lessonPage.querySelector(".quiz-feedback");
  quizButtons.forEach((button) => {
    if (quizDone && Number(button.dataset.answer) === lesson.quiz.answer) button.classList.add("correct");
    button.addEventListener("click", () => {
      const choice = Number(button.dataset.answer);
      quizButtons.forEach((item) => item.disabled = true);
      if (choice === lesson.quiz.answer) {
        button.classList.add("correct");
        if (!state.quizCorrect.includes(lesson.id)) state.quizCorrect.push(lesson.id);
        feedback.textContent = "Correct. That creator thinking is getting sharper.";
        touchStudyStreak();
      } else {
        button.classList.add("incorrect");
        quizButtons[lesson.quiz.answer].classList.add("correct");
        feedback.textContent = "Close. The highlighted answer is the strongest strategy.";
      }
      renderAll();
    });
  });

  els.lessonPage.querySelector("#completeLesson").addEventListener("click", () => {
    if (!state.completed.includes(lesson.id)) {
      state.completed.push(lesson.id);
      touchStudyStreak();
      showToast(`Completed: ${lesson.title}`);
    }
    renderAll();
  });
}

function openLesson(id) {
  activeLesson = id;
  renderAll();
  document.querySelector("#course").scrollIntoView({ behavior: "smooth", block: "start" });
  els.lessonPage.focus({ preventScroll: true });
}

function renderActivity(id) {
  const activity = activities[id];
  const saved = state.worksheets[id] || {};
  els.activityTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.activity === id);
  });
  els.activityPanel.innerHTML = `
    <h3>${activity.title}</h3>
    <p>${activity.intro}</p>
    <form class="worksheet-grid" id="worksheetForm">
      ${activity.fields.map(([name, label, type, data]) => renderField(name, label, type, data, saved[name])).join("")}
      <div class="worksheet-actions field full">
        <button type="submit" class="primary-action button-action">Save Worksheet</button>
        <button type="button" class="secondary-action button-action" id="clearWorksheet">Clear</button>
      </div>
    </form>
    <div class="worksheet-output" id="worksheetOutput">${worksheetSummary(id)}</div>
  `;
  els.activityPanel.querySelector("#worksheetForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    state.worksheets[id] = Object.fromEntries(formData.entries());
    if (activity.badge) awardBadge(activity.badge);
    touchStudyStreak();
    showToast(`${activity.title} saved`);
    renderAll();
  });
  els.activityPanel.querySelector("#clearWorksheet").addEventListener("click", () => {
    state.worksheets[id] = {};
    saveState();
    renderActivity(id);
  });
}

function renderField(name, label, type, data, value = "") {
  if (type === "textarea") {
    return `<div class="field ${name === "goal" || name === "frustration" || name === "idea" || name === "rules" || name === "hook" || name === "tasks" || name === "title" || name === "question" ? "full" : ""}">
      <label for="${name}">${label}</label>
      <textarea id="${name}" name="${name}" placeholder="${data}">${value || ""}</textarea>
    </div>`;
  }
  if (type === "select") {
    return `<div class="field">
      <label for="${name}">${label}</label>
      <select id="${name}" name="${name}">
        ${data.map((option) => `<option ${value === option ? "selected" : ""}>${option}</option>`).join("")}
      </select>
    </div>`;
  }
  return `<div class="field">
    <label for="${name}">${label}</label>
    <input id="${name}" name="${name}" value="${value || ""}" placeholder="${data}">
  </div>`;
}

function worksheetSummary(id) {
  const saved = state.worksheets[id];
  if (!saved || !Object.values(saved).some(Boolean)) return "Saved worksheet answers will appear here.";
  return Object.entries(saved)
    .filter(([, value]) => value)
    .map(([key, value]) => `<strong>${labelize(key)}:</strong> ${value}`)
    .join("<br>");
}

function labelize(text) {
  return text.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
}

function renderResources() {
  els.resourceGrid.innerHTML = resources.map(([title, copy]) => `
    <article class="resource-card">
      <h3>${title}</h3>
      <p>${copy}</p>
      <a href="#activities">Open workspace</a>
    </article>
  `).join("");
}

function renderCertificate() {
  const complete = state.completed.length === lessons.length;
  els.certificateTitle.textContent = complete ? "Certificate unlocked" : "Certificate locked";
  els.certificateCopy.textContent = complete
    ? "You completed Influencer Academy. Your certificate recognizes strategy, creativity, consistency, and audience-first thinking."
    : "Complete all lessons and quizzes to unlock your Influencer Academy certificate.";
  els.certificateButton.textContent = complete ? "View Certificate" : "Check Certificate";
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 2600);
}

els.navToggle.addEventListener("click", () => {
  const expanded = els.navToggle.getAttribute("aria-expanded") === "true";
  els.navToggle.setAttribute("aria-expanded", String(!expanded));
  document.body.classList.toggle("menu-open", !expanded);
});

els.topNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.body.classList.remove("menu-open");
    els.navToggle.setAttribute("aria-expanded", "false");
  }
});

els.activityTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeActivity = tab.dataset.activity;
    renderActivity(activeActivity);
  });
});

els.joinChallenge.addEventListener("click", () => {
  state.challengeJoined = true;
  touchStudyStreak();
  showToast("7-Day Brand Builder Sprint added to your dashboard");
  saveState();
});

els.certificateButton.addEventListener("click", () => {
  if (state.completed.length === lessons.length) {
    showToast("Certificate ready: Influencer Academy graduate");
  } else {
    showToast(`${lessons.length - state.completed.length} lessons left before your certificate unlocks`);
  }
});

els.startLearning.addEventListener("click", () => {
  activeLesson = firstIncompleteLesson().id;
  renderAll();
});

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#lesson-", "");
  if (lessons.some((lesson) => lesson.id === hash)) openLesson(hash);
});

renderAll();
