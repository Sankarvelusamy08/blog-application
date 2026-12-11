/**
 * BlogSpace - High-End Technical Publishing Application
 * Enterprise-grade client state management, interactive telemetry,
 * markdown parsing, real-time filters, and theme switcher.
 */

// ==========================================
// 1. Demo Credentials & Offline Fallback Seed
// ==========================================
const DEMO_CREDENTIALS = {
  email: "sankar@blogspace.dev",
  password: "password123"
};

const INITIAL_POSTS = [
  {
    id: "post-1",
    title: "Mastering Modern CSS: Subgrid, Container Queries & Cascade Layers",
    slug: "mastering-modern-css",
    excerpt: "Explore next-generation CSS layout primitives that are completely redefining responsive web architecture in modern production browsers.",
    content: `CSS has undergone a monumental renaissance over the past few years. Features that once required heavy JavaScript polyfills or complex flexbox hacks can now be natively expressed with clean, declarative syntax.

## Why Container Queries Change Everything

For over a decade, web designers relied strictly on Media Queries tied to viewport width. But in component-based architectures, a card component doesn't care about the screen size—it cares about the size of its parent grid column!

\`\`\`css
@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
\`\`\`

With Container Queries, our components are truly autonomous, portable, and responsive anywhere they are mounted.

## The Power of Cascade Layers (@layer)

Managing specificity in large applications has historically caused specificity wars. By organizing your styles into explicit layers:

\`\`\`css
@layer reset, base, components, utilities;
\`\`\`

You gain predictable cascading behavior, regardless of file load order or selector depth. Dive in and start modernizing your stylesheet today!`,
    category: "Web Dev",
    tags: ["CSS", "Frontend", "Architecture"],
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Sankar Velusamy",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      role: "Principal Architect"
    },
    publishedAt: "Oct 14, 2026",
    readTime: "6 min read",
    views: 4280,
    likes: 184,
    status: "Published",
    comments: [
      { id: "c1", name: "David Chen", text: "Container queries have eliminated 80% of our layout JavaScript. Outstanding write-up!", date: "Oct 14, 2026" }
    ],
    featured: true
  },
  {
    id: "post-2",
    title: "The Architecture of Agentic AI: Autonomous Workflows in Modern Dev",
    slug: "architecture-of-agentic-ai",
    excerpt: "A deep dive into multi-agent coordination, deterministic tool execution, self-debugging loops, and long-context memory patterns.",
    content: `We are witnessing a profound transition from generative AI that merely autocompletes text to agentic AI that plans, executes, verifies, and self-corrects.

## The Core Triad of Agentic Systems

Autonomous agents thrive on three foundational capabilities:
1. **Tool Augmented Execution:** Interacting with real terminal environments, browsers, and external APIs.
2. **Reflective Self-Correction:** Analyzing test suites and compiler outputs to iterate on solutions without human intervention.
3. **Structured Long-Context Memory:** Maintaining persistent project knowledge items across sessions.

> "The true measure of developer productivity in this new era is not lines of code written, but orchestrating capable agents to build resilient systems."

Frontend developers who understand how to design ergonomic interfaces for agentic telemetry will lead the next generation of software engineering.`,
    category: "AI & ML",
    tags: ["AI", "Agents", "Architecture"],
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Dr. Sophia Vance",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      role: "AI Research Lead"
    },
    publishedAt: "Oct 12, 2026",
    readTime: "8 min read",
    views: 7120,
    likes: 429,
    status: "Published",
    comments: [],
    featured: false
  },
  {
    id: "post-3",
    title: "Designing High-End Dark Modes with Perceptual Contrast & Elevation",
    slug: "designing-high-end-dark-modes",
    excerpt: "Pure pitch black causes visual halation. Discover how subtle slate hues, surface luminescence, and elevation tokens create sublime UX.",
    content: `Dark mode is no longer an optional toggle—it's an essential accessibility feature. Yet many applications simply invert hex colors or set backgrounds to pure #000000.

### The Problem with Pure Black
Pure black against pure white creates extreme optical vibration (halation) that strains the human eye, particularly for users with astigmatism.

Instead, craft your dark palette with:
- Deep Slate or Obsidian backgrounds (e.g., #080b11 or #0e131f).
- Subtle surface luminescence rather than heavy drop shadows.
- Ambient radial glow meshes that provide depth without overwhelming content.

Test your interfaces across OLED screens and ambient light conditions to guarantee readability!`,
    category: "Design",
    tags: ["UI/UX", "DesignSystem", "Tokens"],
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      role: "VP of Product Design"
    },
    publishedAt: "Oct 10, 2026",
    readTime: "5 min read",
    views: 3410,
    likes: 215,
    status: "Published",
    comments: [],
    featured: false
  },
  {
    id: "post-4",
    title: "Vanilla JS Performance: Eliminating Abstraction Bloat at Scale",
    slug: "vanilla-js-performance",
    excerpt: "Why returning to fundamental DOM manipulation and native browser primitives can supercharge site speed and mental models.",
    content: `Modern frameworks are powerful, but mastering native JavaScript empowers you to understand what happens under the hood.

Every framework abstraction eventually translates into native DOM operations:
- DocumentFragment for zero-reflow batch DOM insertions
- Event Delegation on root containers for high-performance virtualized feeds
- IntersectionObserver for silky smooth lazy loading and scroll reveals

When you build with pure JavaScript, your bundle size is negligible, your execution speed is unmatched, and your web fundamentals become rock-solid.`,
    category: "Web Dev",
    tags: ["JavaScript", "Performance", "CoreWebVitals"],
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Sankar Velusamy",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      role: "Principal Architect"
    },
    publishedAt: "Oct 08, 2026",
    readTime: "7 min read",
    views: 5820,
    likes: 312,
    status: "Published",
    comments: [],
    featured: false
  },
  {
    id: "post-5",
    title: "Distributed Edge Computing: Moving Compute to the Speed of Light",
    slug: "distributed-edge-computing",
    excerpt: "How low-latency edge runtime environments and geo-replicated data caches are redefining global web response times.",
    content: `Latency is the silent killer of user engagement. Running compute at edge locations worldwide guarantees single-digit millisecond responses for users whether they are in Tokyo, London, or San Francisco.

Learn how edge middleware, global key-value caches, and distributed SQL databases work together in modern web development stacks to deliver instantaneous experiences.`,
    category: "Technology",
    tags: ["Cloud", "DevOps", "Edge"],
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      role: "VP of Engineering"
    },
    publishedAt: "Oct 04, 2026",
    readTime: "6 min read",
    views: 3950,
    likes: 188,
    status: "Published",
    comments: [],
    featured: false
  },
  {
    id: "post-6",
    title: "The 10 Habits of 10x Engineers in High-Velocity Startups",
    slug: "habits-10x-engineers",
    excerpt: "From deep work scheduling to asynchronous communication, discover how elite developers deliver immense business leverage.",
    content: `Being a high-impact developer isn't about typing faster or pulling all-nighters. It's about cognitive clarity, prioritization, and building durable leverage.

### 1. Protect Deep Work Blocks
Schedule unbroken 3-hour blocks where notifications are silenced and Slack is closed.

### 2. Bias Towards Fast Feedback Loops
Write unit tests, automated linting, and rapid hot reloading so your ideas can be verified in seconds, not minutes.

### 3. Clear Technical Writing
Document architectural decisions with lightweight ADRs (Architecture Decision Records). Clear writing precedes clear code.`,
    category: "Productivity",
    tags: ["Career", "Mindset", "Leadership"],
    coverImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Sankar Velusamy",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      role: "Principal Architect"
    },
    publishedAt: "Oct 01, 2026",
    readTime: "4 min read",
    views: 2840,
    likes: 164,
    status: "Published",
    comments: [],
    featured: false
  }
];

// ==========================================
// 2. Client State & Offline Cache Store
// ==========================================
function sanitizeUserForStorage(user) {
  if (!user || typeof user !== "object") return null;
  const { password: _removed, ...safeUser } = user;
  return safeUser;
}

const Storage = {
  getPosts: () => {
    const raw = localStorage.getItem("blogspace_posts_v2");
    if (!raw) {
      localStorage.setItem("blogspace_posts_v2", JSON.stringify(INITIAL_POSTS));
      return INITIAL_POSTS;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return INITIAL_POSTS;
    }
  },

  savePosts: (posts) => {
    localStorage.setItem("blogspace_posts_v2", JSON.stringify(posts));
  },

  getUser: () => {
    const raw = localStorage.getItem("blogspace_currentUser_v2");
    if (!raw) return null;
    try {
      const parsed = sanitizeUserForStorage(JSON.parse(raw));
      if (!parsed || !parsed.email) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  },

  setUser: (user) => {
    if (user) {
      localStorage.setItem(
        "blogspace_currentUser_v2",
        JSON.stringify(sanitizeUserForStorage(user))
      );
    } else {
      localStorage.removeItem("blogspace_currentUser_v2");
    }
  }
};

// ==========================================
// 3. Theme Manager
// ==========================================
const Theme = {
  init: () => {
    const savedTheme = localStorage.getItem("blogspace_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    Theme.updateButtonIcon(savedTheme);

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", Theme.toggle);
    }
  },

  toggle: () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("blogspace_theme", next);
    Theme.updateButtonIcon(next);
    showToast(`Switched to ${next.toUpperCase()} theme`, "info");
  },

  updateButtonIcon: (theme) => {
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.innerHTML = theme === "dark" 
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
      toggleBtn.setAttribute("title", `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`);
    }
  }
};

// ==========================================
// 4. Toast Notification Engine
// ==========================================
function showToast(message, type = "info") {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  let iconSvg = "";
  if (type === "success") {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  } else if (type === "error") {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
  } else {
    iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#818cf8" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
  }

  toast.innerHTML = `
    <span>${iconSvg}</span>
    <span style="font-weight: 600; font-size: 0.9rem;">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(12px) scale(0.96)";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ==========================================
// 5. Scroll Reading Progress Bar & Shortcut
// ==========================================
function setupGlobalEnhancements() {
  const progressBar = document.getElementById("readingProgressBar");
  if (progressBar) {
    window.addEventListener("scroll", () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      progressBar.style.width = `${scrolled}%`;
    });
  }

  // Ctrl + K or Cmd + K shortcut to focus search input
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      const searchInput = document.getElementById("homeSearchInput");
      if (searchInput) {
        e.preventDefault();
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => searchInput.focus(), 300);
      }
    }
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeUrl(url, fallback = "") {
  const value = String(url || "").trim();
  if (/^https?:\/\//i.test(value)) return value;
  return fallback;
}

function formatInlineMarkdown(text) {
  let out = escapeHtml(text);
  // Inline code
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Italic
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  // Safe links [label](https://...)
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_m, label, href) => {
    return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  return out;
}

function renderMarkdown(rawBody) {
  if (!rawBody) return "";
  const blocks = String(rawBody).split(/\n{2,}/);

  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";

      if (trimmed.startsWith("```")) {
        const code = trimmed.replace(/^```[a-zA-Z0-9_-]*\n?/, "").replace(/```$/, "").trim();
        return `<pre style="background: var(--bg-surface); padding: 1.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); overflow-x: auto; margin: 2rem 0; font-family: var(--font-mono); font-size: 0.95rem; line-height: 1.6;"><code>${escapeHtml(code)}</code></pre>`;
      }

      if (trimmed.startsWith("## ")) {
        return `<h2>${formatInlineMarkdown(trimmed.slice(3))}</h2>`;
      }

      if (trimmed.startsWith("### ")) {
        return `<h3>${formatInlineMarkdown(trimmed.slice(4))}</h3>`;
      }

      if (trimmed.startsWith("> ")) {
        const quoteText = trimmed
          .split("\n")
          .map((line) => line.replace(/^>\s?/, ""))
          .join(" ");
        return `<blockquote>${formatInlineMarkdown(quoteText)}</blockquote>`;
      }

      const lines = trimmed.split("\n");
      if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
        const items = lines
          .map((l) => `<li>${formatInlineMarkdown(l.trim().replace(/^[-*]\s+/, ""))}</li>`)
          .join("");
        return `<ul>${items}</ul>`;
      }

      if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
        const items = lines
          .map((l) => `<li>${formatInlineMarkdown(l.trim().replace(/^\d+\.\s+/, ""))}</li>`)
          .join("");
        return `<ol>${items}</ol>`;
      }

      // Handle paragraph followed by list or mixed lines gracefully
      return `<p>${lines.map((l) => formatInlineMarkdown(l)).join("<br />")}</p>`;
    })
    .join("");
}

// ==========================================
// 6. Navigation Bar & User Dropdown
// ==========================================
function setupNavbar() {
  const user = Storage.getUser();
  const navAuthContainer = document.getElementById("navAuthContainer");

  // Render and ping API Status Badge
  const navActions = document.querySelector(".nav-actions");
  if (navActions && !document.getElementById("apiStatusPill")) {
    const pill = document.createElement("div");
    pill.id = "apiStatusPill";
    pill.className = "api-status-pill";
    pill.innerHTML = `<span class="pulse-dot"></span><span>Connecting DB...</span>`;
    navActions.insertBefore(pill, navActions.firstChild);

    if (window.BlogAPI) {
      BlogAPI.checkHealth().then((health) => {
        if (health.online && !health.degraded && health.database?.connected) {
          const isMem = health.database?.mode === "mongodb-memory";
          pill.className = "api-status-pill";
          pill.innerHTML = `<span class="pulse-dot"></span><span>${isMem ? "DB: MongoDB (Dev)" : "DB: MongoDB Live"}</span>`;
          pill.title = `Connected to MongoDB (${health.database?.database || "blogspace"})`;
        } else if (health.online) {
          pill.className = "api-status-pill offline";
          pill.innerHTML = `<span class="pulse-dot"></span><span>DB: Disconnected</span>`;
          pill.title = "Server online but database connection is degraded.";
        } else {
          pill.className = "api-status-pill offline";
          pill.innerHTML = `<span class="pulse-dot"></span><span>API: Offline</span>`;
          pill.title = "Backend server offline. Run 'npm start' on port 5000.";
        }
      });
    }
  }

function performLogout(message = "Session ended. Redirecting...") {
  if (window.BlogAPI) BlogAPI.auth.logout();
  Storage.setUser(null);
  showToast(message, "info");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 550);
}

async function requireAuthenticatedSession() {
  const cachedUser = Storage.getUser();
  const token = window.BlogAPI ? BlogAPI.getToken() : null;

  if (!cachedUser || !token) {
    if (window.BlogAPI) BlogAPI.auth.logout();
    Storage.setUser(null);
    window.location.href = "login.html";
    return null;
  }

  if (window.BlogAPI) {
    try {
      const res = await BlogAPI.auth.getMe();
      if (res.success && res.user) {
        Storage.setUser(res.user);
        return res.user;
      }
      if (!res.offline && (res.status === 401 || res.status === 403)) {
        BlogAPI.auth.logout();
        Storage.setUser(null);
        showToast("Session expired. Please sign in again.", "error");
        setTimeout(() => {
          window.location.href = "login.html";
        }, 650);
        return null;
      }
    } catch (_err) {
      // Allow offline fallback when server is unreachable
    }
  }

  return cachedUser;
}

  if (navAuthContainer) {
    if (user) {
      const safeAvatar = sanitizeUrl(
        user.avatar,
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
      );
      navAuthContainer.innerHTML = `
        <div class="user-menu-wrapper">
          <button class="user-avatar-btn" id="userMenuToggle" aria-label="User Account Menu">
            <img src="${escapeHtml(safeAvatar)}" alt="${escapeHtml(user.name)}" class="avatar-img" />
            <span class="avatar-name">${escapeHtml(user.name.split(" ")[0])}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="user-dropdown" id="userDropdown">
            <div style="padding: 0.6rem 0.85rem 0.5rem;">
              <strong style="font-size: 0.925rem; display: block; color: var(--text-main);">${escapeHtml(user.name)}</strong>
              <span style="font-size: 0.8rem; color: var(--text-dim);">${escapeHtml(user.email)}</span>
            </div>
            <div class="dropdown-divider"></div>
            <a href="dashboard.html" class="dropdown-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
              <span>Analytics Dashboard</span>
            </a>
            <a href="dashboard.html#profileSection" class="dropdown-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <span>Author Profile</span>
            </a>
            <a href="create-blog.html" class="dropdown-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              <span>Article Studio</span>
            </a>
            <div class="dropdown-divider"></div>
            <button class="dropdown-item" id="logoutBtn" style="color: var(--accent-rose); width: 100%; border: none; background: transparent; cursor: pointer; text-align: left;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      `;

      const menuToggle = document.getElementById("userMenuToggle");
      const dropdown = document.getElementById("userDropdown");
      if (menuToggle && dropdown) {
        menuToggle.addEventListener("click", (e) => {
          e.stopPropagation();
          dropdown.classList.toggle("show");
        });

        document.addEventListener("click", () => dropdown.classList.remove("show"));
      }

      const logoutBtn = document.getElementById("logoutBtn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => performLogout());
      }
    } else {
      navAuthContainer.innerHTML = `
        <a href="login.html" class="btn btn-secondary btn-sm">Sign In</a>
        <a href="register.html" class="btn btn-primary btn-sm">Get Started</a>
      `;
    }
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
}

// ==========================================
// 7. Home Page Controller (index.html)
// ==========================================
function initHomePage() {
  let allPosts = [];
  let visiblePosts = [];
  let currentCategory = "All";
  let searchKeyword = "";
  let searchDebounceTimer = null;
  let activeRequestId = 0;

  const featuredCardWrap = document.getElementById("featuredPostContainer");
  const heroSpotlightCard = document.getElementById("heroSpotlightCard");
  const postsGrid = document.getElementById("postsGrid");
  const categoryPillsContainer = document.getElementById("categoryFilters");
  const searchInput = document.getElementById("homeSearchInput");
  const searchSubmitBtn = document.getElementById("searchSubmitBtn");
  const activeFiltersBar = document.getElementById("activeFiltersBar");

  if (postsGrid) {
    postsGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; padding: 3rem 1rem;">
        <p style="color: var(--text-dim);">Loading stories from database...</p>
      </div>
    `;
  }

  function renderHeroSpotlight(postsList) {
    if (!heroSpotlightCard || !postsList || postsList.length === 0) return;
    const spotlight = postsList.find((p) => p.featured) || postsList[0];
    const postKey = encodeURIComponent(spotlight.id || spotlight.slug);
    const coverImg = sanitizeUrl(
      spotlight.coverImage,
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80"
    );
    const avatarImg = sanitizeUrl(
      spotlight.author?.avatar,
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    );

    heroSpotlightCard.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
        <span class="badge badge-pink">🔥 Top Spotlight</span>
        <span style="font-size: 0.8rem; color: var(--text-dim);">Editor's Choice</span>
      </div>
      <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(spotlight.title)}" class="hero-widget-img" />
      <h3 style="font-size: 1.25rem; line-height: 1.35; margin-bottom: 0.75rem;">
        <a href="post.html?id=${postKey}">${escapeHtml(spotlight.title)}</a>
      </h3>
      <p style="color: var(--text-muted); font-size: 0.875rem; line-height: 1.6; margin-bottom: 1.25rem;">
        ${escapeHtml(spotlight.excerpt)}
      </p>
      <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
        <div class="author-block">
          <img src="${escapeHtml(avatarImg)}" alt="${escapeHtml(spotlight.author?.name || "Author")}" class="avatar-img" style="width: 28px; height: 28px;" />
          <span style="font-size: 0.85rem; font-weight: 600;">${escapeHtml(spotlight.author?.name || "BlogSpace Writer")}</span>
        </div>
        <a href="post.html?id=${postKey}" class="btn btn-primary btn-sm">Read Story →</a>
      </div>
    `;
  }

  function applyLocalFilter(sourcePosts) {
    return sourcePosts.filter((p) => {
      const matchCat =
        currentCategory === "All" ||
        (p.category || "").toLowerCase() === currentCategory.toLowerCase();
      const q = searchKeyword.toLowerCase();
      const matchSearch =
        !q ||
        (p.title || "").toLowerCase().includes(q) ||
        (p.excerpt || "").toLowerCase().includes(q) ||
        (p.author?.name || "").toLowerCase().includes(q) ||
        (Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(q)));
      return matchCat && matchSearch;
    });
  }

  function renderActiveFiltersBar(count) {
    if (!activeFiltersBar) return;
    const isFiltering = currentCategory !== "All" || Boolean(searchKeyword);
    if (!isFiltering) {
      activeFiltersBar.style.display = "none";
      activeFiltersBar.innerHTML = "";
      return;
    }

    const parts = [];
    if (currentCategory !== "All") {
      parts.push(`<span class="badge badge-cyan">Category: ${escapeHtml(currentCategory)}</span>`);
    }
    if (searchKeyword) {
      parts.push(`<span class="badge badge-pink">Search: "${escapeHtml(searchKeyword)}"</span>`);
    }

    activeFiltersBar.style.display = "flex";
    activeFiltersBar.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
        <span style="font-size: 0.875rem; color: var(--text-muted);">Showing <strong>${count}</strong> matching ${count === 1 ? "story" : "stories"}</span>
        ${parts.join("")}
      </div>
      <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Clear Filters</button>
    `;

    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        currentCategory = "All";
        searchKeyword = "";
        if (searchInput) searchInput.value = "";
        document.querySelectorAll(".category-btn").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-cat") === "All");
        });
        fetchAndRenderBlogs();
      });
    }
  }

  function fetchAndRenderBlogs() {
    const reqId = ++activeRequestId;
    const filters = {};
    if (currentCategory !== "All") filters.category = currentCategory;
    if (searchKeyword) filters.search = searchKeyword;

    if (window.BlogAPI) {
      BlogAPI.blogs
        .getAll(filters)
        .then((res) => {
          if (reqId !== activeRequestId) return;
          if (res.success && Array.isArray(res.data)) {
            visiblePosts = res.data;
            if (currentCategory === "All" && !searchKeyword) {
              allPosts = res.data;
              Storage.savePosts(allPosts);
              renderHeroSpotlight(allPosts);
            } else if (allPosts.length === 0 && res.data.length > 0) {
              renderHeroSpotlight(res.data);
            }
            renderBlogs(visiblePosts);
          } else if (res.offline) {
            if (allPosts.length === 0) allPosts = Storage.getPosts();
            renderHeroSpotlight(allPosts);
            renderBlogs(applyLocalFilter(allPosts));
          } else {
            showToast(res.message || "Failed to load blogs from database", "error");
            renderBlogs([]);
          }
        })
        .catch(() => {
          if (reqId !== activeRequestId) return;
          if (allPosts.length === 0) allPosts = Storage.getPosts();
          renderHeroSpotlight(allPosts);
          renderBlogs(applyLocalFilter(allPosts));
        });
    } else {
      if (allPosts.length === 0) allPosts = Storage.getPosts();
      renderHeroSpotlight(allPosts);
      renderBlogs(applyLocalFilter(allPosts));
    }
  }

  // Render Category Filter buttons
  const categories = ["All", "Web Dev", "Design", "AI & ML", "Technology", "Productivity"];
  if (categoryPillsContainer) {
    categoryPillsContainer.innerHTML = categories
      .map(
        (cat) => `
      <button class="category-btn ${cat === currentCategory ? "active" : ""}" data-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `
      )
      .join("");

    categoryPillsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".category-btn");
      if (!btn) return;
      document.querySelectorAll(".category-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-cat");
      fetchAndRenderBlogs();
    });
  }

  // Search Input & Button listeners (debounced database query + Enter/Click immediate)
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchKeyword = e.target.value.trim();
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        fetchAndRenderBlogs();
      }, 240);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        clearTimeout(searchDebounceTimer);
        searchKeyword = searchInput.value.trim();
        fetchAndRenderBlogs();
        if (postsGrid) {
          postsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  }

  if (searchSubmitBtn && searchInput) {
    searchSubmitBtn.addEventListener("click", () => {
      clearTimeout(searchDebounceTimer);
      searchKeyword = searchInput.value.trim();
      fetchAndRenderBlogs();
      if (postsGrid) {
        postsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function renderBlogs(filtered) {
    renderActiveFiltersBar(filtered.length);

    // Render Editorial Featured Post (when on All and not searching)
    if (featuredCardWrap) {
      const featured = allPosts.find((p) => p.featured) || allPosts[0];
      if (featured && currentCategory === "All" && !searchKeyword) {
        const featuredKey = encodeURIComponent(featured.id || featured.slug);
        const coverImg = sanitizeUrl(
          featured.coverImage,
          "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80"
        );
        const avatarImg = sanitizeUrl(
          featured.author?.avatar,
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
        );

        featuredCardWrap.style.display = "block";
        featuredCardWrap.innerHTML = `
          <div class="featured-card">
            <div class="featured-img-wrap">
              <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(featured.title)}" class="featured-img" loading="lazy" />
            </div>
            <div class="featured-content">
              <div class="card-meta">
                <span class="badge badge-pink">${escapeHtml(featured.category)}</span>
                <span style="font-size: 0.85rem; color: var(--text-dim);">${escapeHtml(featured.readTime)}</span>
              </div>
              <h2 class="featured-card-title">
                <a href="post.html?id=${featuredKey}">${escapeHtml(featured.title)}</a>
              </h2>
              <p class="featured-card-excerpt">${escapeHtml(featured.excerpt)}</p>
              
              <div style="display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 1.5rem; border-top: 1px solid var(--border-subtle);">
                <div class="author-block">
                  <img src="${escapeHtml(avatarImg)}" alt="${escapeHtml(featured.author?.name || "Author")}" class="avatar-img" />
                  <div class="author-info">
                    <h5>${escapeHtml(featured.author?.name || "BlogSpace Writer")}</h5>
                    <p>${escapeHtml(featured.publishedAt)} · ${escapeHtml(featured.author?.role || "Author")}</p>
                  </div>
                </div>

                <a href="post.html?id=${featuredKey}" class="btn btn-primary btn-sm" style="gap: 0.4rem;">
                  <span>Read Story</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </a>
              </div>
            </div>
          </div>
        `;
      } else {
        featuredCardWrap.style.display = "none";
      }
    }

    // Render Blog Posts Grid
    if (postsGrid) {
      if (filtered.length === 0) {
        postsGrid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🔍</div>
            <h3>No matching articles found</h3>
            <p style="color: var(--text-muted); margin-top: 0.5rem;">Try modifying your keyword query or switching topics.</p>
          </div>
        `;
        return;
      }

      postsGrid.innerHTML = filtered
        .map((post) => {
          const postKey = encodeURIComponent(post.id || post.slug);
          const coverImg = sanitizeUrl(
            post.coverImage,
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
          );
          const avatarImg = sanitizeUrl(
            post.author?.avatar,
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
          );

          return `
        <article class="blog-card" id="card-${escapeHtml(post.id)}">
          <div class="card-img-wrapper">
            <a href="post.html?id=${postKey}">
              <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(post.title)}" class="card-img" loading="lazy" />
            </a>
            <div class="card-badge-overlay">
              <span class="badge badge-cyan">${escapeHtml(post.category)}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="card-info-meta">
              <span>${escapeHtml(post.publishedAt)}</span>
              <span>•</span>
              <span>${escapeHtml(post.readTime)}</span>
            </div>
            <h3 class="blog-card-title">
              <a href="post.html?id=${postKey}">${escapeHtml(post.title)}</a>
            </h3>
            <p class="blog-card-excerpt">${escapeHtml(post.excerpt)}</p>
            <div class="card-footer">
              <div class="author-block">
                <img src="${escapeHtml(avatarImg)}" alt="${escapeHtml(post.author?.name || "Author")}" class="avatar-img" style="width: 30px; height: 30px;" />
                <span style="font-size: 0.85rem; font-weight: 600;">${escapeHtml(post.author?.name || "BlogSpace Writer")}</span>
              </div>
              <div class="card-actions-row">
                <button class="like-btn" data-id="${escapeHtml(post.id)}" onclick="handleLikeClick('${escapeHtml(post.id)}')" title="Endorse article">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                  <span class="like-count" id="like-${escapeHtml(post.id)}">${post.likes || 0}</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
        })
        .join("");
    }
  }

  fetchAndRenderBlogs();
}

// Global Like Handler
window.handleLikeClick = async function (postId) {
  const likeCountEl = document.getElementById(`like-${postId}`);
  const posts = Storage.getPosts();
  const post = posts.find((p) => p.id === postId);

  if (window.BlogAPI) {
    try {
      const res = await BlogAPI.blogs.like(postId);
      if (res.success && typeof res.likes === "number") {
        if (post) {
          post.likes = res.likes;
          Storage.savePosts(posts);
        }
        if (likeCountEl) {
          likeCountEl.textContent = res.likes;
          likeCountEl.parentElement.classList.add("liked");
        }
        showToast("Endorsed story!", "success");
        return;
      }
      if (!res.offline) {
        showToast(res.message || "Could not endorse story.", "error");
        return;
      }
    } catch (_e) {}
  }

  if (!post) return;
  post.likes = (post.likes || 0) + 1;
  Storage.savePosts(posts);
  if (likeCountEl) {
    likeCountEl.textContent = post.likes;
    likeCountEl.parentElement.classList.add("liked");
  }
  showToast("Endorsed story!", "success");
};

// ==========================================
// 8. Dashboard Page Controller (dashboard.html)
// ==========================================
async function initDashboardPage() {
  const authGate = document.getElementById("dashboardAuthGate");
  const dashboardContent = document.getElementById("dashboardContent");

  let user = await requireAuthenticatedSession();
  if (!user) return;

  if (authGate) authGate.style.display = "none";
  if (dashboardContent) dashboardContent.style.display = "block";

  function renderProfileCard(activeUser) {
    const greetingEl = document.getElementById("dashUserGreeting");
    if (greetingEl) {
      greetingEl.textContent = `Welcome back, ${activeUser.name.split(" ")[0]} 👋`;
    }

    const avatarImg = document.getElementById("profileAvatarImg");
    const nameEl = document.getElementById("profileName");
    const roleEl = document.getElementById("profileRoleBadge");
    const emailEl = document.getElementById("profileEmail");
    const bioEl = document.getElementById("profileBio");

    if (avatarImg) {
      avatarImg.src = sanitizeUrl(
        activeUser.avatar,
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
      );
      avatarImg.alt = activeUser.name;
    }
    if (nameEl) nameEl.textContent = activeUser.name;
    if (roleEl) roleEl.textContent = activeUser.role || "Software Engineer";
    if (emailEl) emailEl.textContent = activeUser.email;
    if (bioEl) bioEl.textContent = activeUser.bio || "Writing technical deep-dives on BlogSpace.";
  }

  renderProfileCard(user);

  const dashLogoutBtn = document.getElementById("dashLogoutBtn");
  if (dashLogoutBtn && !dashLogoutBtn.dataset.bound) {
    dashLogoutBtn.dataset.bound = "true";
    dashLogoutBtn.addEventListener("click", () => performLogout());
  }

  // Profile Edit Modal
  const editProfileModal = document.getElementById("editProfileModal");
  const openEditProfileBtn = document.getElementById("openEditProfileBtn");
  const closeEditProfileBtn = document.getElementById("closeEditProfileBtn");
  const cancelEditProfileBtn = document.getElementById("cancelEditProfileBtn");
  const editProfileForm = document.getElementById("editProfileForm");

  function openProfileModal() {
    if (!editProfileModal) return;
    document.getElementById("editProfileName").value = user.name || "";
    document.getElementById("editProfileRole").value = user.role || "";
    document.getElementById("editProfileAvatar").value = user.avatar || "";
    document.getElementById("editProfileBio").value = user.bio || "";
    editProfileModal.classList.add("open");
    editProfileModal.setAttribute("aria-hidden", "false");
  }

  function closeProfileModal() {
    if (!editProfileModal) return;
    editProfileModal.classList.remove("open");
    editProfileModal.setAttribute("aria-hidden", "true");
  }

  if (openEditProfileBtn && !openEditProfileBtn.dataset.bound) {
    openEditProfileBtn.dataset.bound = "true";
    openEditProfileBtn.addEventListener("click", openProfileModal);
  }
  if (closeEditProfileBtn && !closeEditProfileBtn.dataset.bound) {
    closeEditProfileBtn.dataset.bound = "true";
    closeEditProfileBtn.addEventListener("click", closeProfileModal);
  }
  if (cancelEditProfileBtn && !cancelEditProfileBtn.dataset.bound) {
    cancelEditProfileBtn.dataset.bound = "true";
    cancelEditProfileBtn.addEventListener("click", closeProfileModal);
  }
  if (editProfileModal && !editProfileModal.dataset.bound) {
    editProfileModal.dataset.bound = "true";
    editProfileModal.addEventListener("click", (e) => {
      if (e.target === editProfileModal) closeProfileModal();
    });
  }

  if (editProfileForm && !editProfileForm.dataset.bound) {
    editProfileForm.dataset.bound = "true";
    editProfileForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const saveBtn = document.getElementById("saveProfileBtn");
      const origText = saveBtn ? saveBtn.textContent : "Save Profile";
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "Saving...";
      }

      const payload = {
        name: document.getElementById("editProfileName").value.trim(),
        role: document.getElementById("editProfileRole").value.trim(),
        avatar: document.getElementById("editProfileAvatar").value.trim(),
        bio: document.getElementById("editProfileBio").value.trim()
      };

      if (window.BlogAPI) {
        const res = await BlogAPI.auth.updateProfile(payload);
        if (res.success && res.user) {
          user = res.user;
          Storage.setUser(user);
          renderProfileCard(user);
          setupNavbar();
          closeProfileModal();
          showToast("Profile updated successfully!", "success");
          fetchUserDashboardBlogs();
        } else {
          showToast(res.message || "Could not update profile.", "error");
        }
      }

      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = origText;
      }
    });
  }

  const dashSearchInput = document.getElementById("dashSearchInput");
  const dashCategoryFilter = document.getElementById("dashCategoryFilter");
  let allUserPosts = [];

  function renderMetricsAndTable(posts, serverStats = null) {
    // Strictly filter to only the logged-in user's own blogs
    const userPosts = posts.filter(
      (p) => p.author?.userId && user.id && p.author.userId === user.id
    );
    allUserPosts = userPosts;

    const totalPostsCount = serverStats ? serverStats.totalPosts : userPosts.length;
    const totalViewsCount = serverStats
      ? serverStats.totalViews
      : userPosts.reduce((acc, curr) => acc + (curr.views || 0), 0);
    const totalLikesCount = serverStats
      ? serverStats.totalLikes
      : userPosts.reduce((acc, curr) => acc + (curr.likes || 0), 0);
    const totalCommentsCount = serverStats
      ? serverStats.totalComments
      : userPosts.reduce((acc, curr) => acc + (curr.comments ? curr.comments.length : 0), 0);

    const statTotalPosts = document.getElementById("statTotalPosts");
    const statTotalViews = document.getElementById("statTotalViews");
    const statTotalLikes = document.getElementById("statTotalLikes");
    const statTotalComments = document.getElementById("statTotalComments");

    if (statTotalPosts) statTotalPosts.textContent = totalPostsCount;
    if (statTotalViews) statTotalViews.textContent = totalViewsCount.toLocaleString();
    if (statTotalLikes) statTotalLikes.textContent = totalLikesCount.toLocaleString();
    if (statTotalComments) statTotalComments.textContent = totalCommentsCount;

    renderTableRows(userPosts);
  }

  function renderTableRows(sourcePosts) {
    const query = dashSearchInput ? dashSearchInput.value.trim().toLowerCase() : "";
    const cat = dashCategoryFilter ? dashCategoryFilter.value : "All";

    const filteredPosts = sourcePosts.filter((p) => {
      const matchCat = cat === "All" || (p.category || "").toLowerCase() === cat.toLowerCase();
      const matchQuery =
        !query ||
        (p.title || "").toLowerCase().includes(query) ||
        (p.category || "").toLowerCase().includes(query) ||
        (Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(query)));
      return matchCat && matchQuery;
    });

    const tableBody = document.getElementById("dashboardPostsTableBody");
    if (tableBody) {
      if (allUserPosts.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="6" class="empty-state">
              <div class="empty-state-icon">✍️</div>
              <h4>You haven't published any stories yet</h4>
              <a href="create-blog.html" class="btn btn-primary btn-sm" style="margin-top: 1rem;">Start Your First Story</a>
            </td>
          </tr>
        `;
        return;
      }

      if (filteredPosts.length === 0) {
        tableBody.innerHTML = `
          <tr>
            <td colspan="6" class="empty-state">
              <div class="empty-state-icon">🔍</div>
              <h4>No stories match your filter</h4>
            </td>
          </tr>
        `;
        return;
      }

      tableBody.innerHTML = filteredPosts
        .map((post) => {
          const postKey = encodeURIComponent(post.id || post.slug);
          const coverImg = sanitizeUrl(
            post.coverImage,
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
          );
          const isDraft = post.status === "Draft";
          const statusClass = isDraft ? "badge-pink" : "badge-emerald";

          return `
        <tr id="row-${escapeHtml(post.id)}">
          <td>
            <div class="table-post-cell">
              <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(post.title)}" class="table-post-img" />
              <div>
                <a href="post.html?id=${postKey}" class="table-post-title">${escapeHtml(post.title)}</a>
                <span style="font-size: 0.8rem; color: var(--text-dim);">${escapeHtml(post.category)} · ${escapeHtml(post.readTime)}</span>
              </div>
            </div>
          </td>
          <td>
            <span class="badge ${statusClass}" style="font-size: 0.7rem; padding: 0.2rem 0.6rem;">${escapeHtml(post.status || "Published")}</span>
          </td>
          <td style="color: var(--text-muted); font-size: 0.875rem;">${escapeHtml(post.publishedAt)}</td>
          <td><strong>${(post.views || 0).toLocaleString()}</strong></td>
          <td><strong>${post.likes || 0}</strong></td>
          <td>
            <div class="action-buttons">
              <a href="post.html?id=${postKey}" class="btn btn-secondary btn-sm" title="View Story">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </a>
              <a href="create-blog.html?edit=${postKey}" class="btn btn-secondary btn-sm" title="Edit Story">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              </a>
              <button class="btn btn-danger btn-sm" onclick="handleDeletePost('${escapeHtml(post.id)}')" title="Delete Story">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
        })
        .join("");
    }
  }

  if (dashSearchInput && !dashSearchInput.dataset.bound) {
    dashSearchInput.dataset.bound = "true";
    dashSearchInput.addEventListener("input", () => renderTableRows(allUserPosts));
  }
  if (dashCategoryFilter && !dashCategoryFilter.dataset.bound) {
    dashCategoryFilter.dataset.bound = "true";
    dashCategoryFilter.addEventListener("change", () => renderTableRows(allUserPosts));
  }

  function fetchUserDashboardBlogs() {
    if (window.BlogAPI) {
      BlogAPI.blogs
        .getMine()
        .then((res) => {
          if (res.success && Array.isArray(res.data)) {
            renderMetricsAndTable(res.data, res.stats || null);
          } else if (res.status === 401) {
            BlogAPI.auth.logout();
            Storage.setUser(null);
            window.location.href = "login.html";
          } else if (res.offline) {
            renderMetricsAndTable(Storage.getPosts());
          } else {
            showToast(res.message || "Could not fetch your stories.", "error");
          }
        })
        .catch(() => {
          renderMetricsAndTable(Storage.getPosts());
        });
    } else {
      renderMetricsAndTable(Storage.getPosts());
    }
  }

  fetchUserDashboardBlogs();
}

window.handleDeletePost = async function (postId) {
  if (!confirm("Are you sure you want to delete this story?")) return;

  if (window.BlogAPI) {
    try {
      const res = await BlogAPI.blogs.delete(postId);
      if (res.success) {
        showToast("Story deleted from MongoDB", "info");
      } else if (!res.offline) {
        showToast(res.message || "Failed to delete story.", "error");
        return;
      }
    } catch (_e) {}
  }

  let posts = Storage.getPosts();
  posts = posts.filter((p) => p.id !== postId);
  Storage.savePosts(posts);

  const row = document.getElementById(`row-${postId}`);
  if (row) row.remove();
  setTimeout(() => initDashboardPage(), 300);
};

// ==========================================
// 9. Create & Edit Blog Controller (create-blog.html)
// ==========================================
async function initCreateBlogPage() {
  const user = await requireAuthenticatedSession();
  if (!user) return;

  const params = new URLSearchParams(window.location.search);
  const editId = params.get("edit");
  const isEditMode = Boolean(editId);

  const form = document.getElementById("createBlogForm");
  const titleInput = document.getElementById("blogTitleInput");
  const categorySelect = document.getElementById("blogCategorySelect");
  const tagsInput = document.getElementById("blogTagsInput");
  const coverUrlInput = document.getElementById("coverUrlInput");
  const imagePreview = document.getElementById("imagePreview");
  const contentInput = document.getElementById("blogContentInput");
  const previewTab = document.getElementById("tabPreview");
  const writeTab = document.getElementById("tabWrite");
  const editorArea = document.getElementById("editorArea");
  const livePreviewArea = document.getElementById("livePreviewArea");
  const wordCountEl = document.getElementById("wordCount");
  const readTimeEstEl = document.getElementById("readTimeEst");
  const editorPageTitle = document.getElementById("editorPageTitle");
  const editorPageSubtitle = document.getElementById("editorPageSubtitle");
  const publishBtn = document.getElementById("publishBtn");
  const publishBtnLabel = document.getElementById("publishBtnLabel");
  const saveDraftBtn = document.getElementById("saveDraftBtn");

  function updateWordStats() {
    if (!contentInput || !wordCountEl || !readTimeEstEl) return;
    const text = contentInput.value.trim();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 200));
    wordCountEl.textContent = words;
    readTimeEstEl.textContent = `${minutes} min`;
  }

  function updateCoverPreview(url) {
    if (!imagePreview) return;
    const trimmed = (url || "").trim();
    if (trimmed) {
      imagePreview.innerHTML = `<img src="${escapeHtml(trimmed)}" alt="Cover Preview" onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'preview-placeholder\\'>Failed to load image preview</span>'" />`;
    } else {
      imagePreview.innerHTML = `<span class="preview-placeholder">Image preview will appear here</span>`;
    }
  }

  // Word count & read time live updates
  if (contentInput) {
    contentInput.addEventListener("input", updateWordStats);
  }

  // Cover image real-time preview
  if (coverUrlInput) {
    coverUrlInput.addEventListener("input", (e) => {
      updateCoverPreview(e.target.value);
    });
  }

  // Prefill editor when in Edit Mode (?edit=<id>)
  if (isEditMode) {
    document.title = "Edit Story - BlogSpace";
    if (editorPageTitle) {
      editorPageTitle.innerHTML = `Edit <span class="gradient-text">Engineering Story</span>`;
    }
    if (editorPageSubtitle) {
      editorPageSubtitle.textContent =
        "Update your article content, tags, or publishing status in MongoDB.";
    }
    if (publishBtnLabel) {
      publishBtnLabel.textContent = "Update & Publish";
    }

    const populateFields = (post) => {
      if (titleInput) titleInput.value = post.title || "";
      if (categorySelect && post.category) categorySelect.value = post.category;
      if (tagsInput) {
        tagsInput.value = Array.isArray(post.tags) ? post.tags.join(", ") : "";
      }
      if (coverUrlInput && post.coverImage) {
        coverUrlInput.value = post.coverImage;
        updateCoverPreview(post.coverImage);
      }
      if (contentInput) {
        contentInput.value = post.content || "";
        updateWordStats();
      }
    };

    if (window.BlogAPI) {
      BlogAPI.blogs
        .getById(editId, { noView: true })
        .then((res) => {
          if (res.success && res.data) {
            const post = res.data;
            const isOwner =
              Boolean(post.author?.userId && user.id && post.author.userId === user.id);
            if (!isOwner) {
              showToast("You are not authorized to edit this story.", "error");
              setTimeout(() => (window.location.href = "dashboard.html"), 1000);
              return;
            }
            populateFields(post);
          } else if (res.offline) {
            const cached = Storage.getPosts().find(
              (p) => p.id === editId || p.slug === editId
            );
            if (cached) populateFields(cached);
          } else {
            showToast(res.message || "Could not load story for editing.", "error");
            setTimeout(() => (window.location.href = "dashboard.html"), 1100);
          }
        })
        .catch(() => {
          showToast("Failed to load story for editing.", "error");
        });
    }
  }

  // Tab switching
  if (writeTab && previewTab) {
    writeTab.addEventListener("click", () => {
      writeTab.classList.add("active");
      previewTab.classList.remove("active");
      editorArea.style.display = "block";
      livePreviewArea.style.display = "none";
    });

    previewTab.addEventListener("click", () => {
      previewTab.classList.add("active");
      writeTab.classList.remove("active");
      editorArea.style.display = "none";
      livePreviewArea.style.display = "block";

      const title = (titleInput && titleInput.value) || "Untitled Story";
      const rawBody =
        (contentInput && contentInput.value) || "Draft content will render here in real-time...";
      const formattedHtml = renderMarkdown(rawBody);

      livePreviewArea.innerHTML = `
        <h1 style="font-size: 2.3rem; margin-bottom: 1.5rem; letter-spacing: -0.03em;">${escapeHtml(title)}</h1>
        <div class="post-body">${formattedHtml}</div>
      `;
    });
  }

  // Toolbar formatting shortcuts
  window.insertFormatting = function (prefix, suffix = "") {
    if (!contentInput) return;
    const start = contentInput.selectionStart;
    const end = contentInput.selectionEnd;
    const selected = contentInput.value.substring(start, end);
    const replacement = prefix + (selected || "sample text") + suffix;
    contentInput.value =
      contentInput.value.substring(0, start) + replacement + contentInput.value.substring(end);
    contentInput.focus();
    contentInput.setSelectionRange(
      start + prefix.length,
      start + prefix.length + (selected ? selected.length : 11)
    );
    contentInput.dispatchEvent(new Event("input"));
  };

  async function submitStory(targetStatus) {
    const title = titleInput ? titleInput.value.trim() : "";
    const category = categorySelect ? categorySelect.value : "Web Dev";
    const tagsRaw = tagsInput ? tagsInput.value : "";
    const coverImage =
      (coverUrlInput && coverUrlInput.value.trim()) ||
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80";
    const content = contentInput ? contentInput.value.trim() : "";

    if (!title || !content) {
      showToast("Please provide both headline and story body", "error");
      return;
    }

    const tags = tagsRaw
      ? tagsRaw
          .split(",")
          .map((t) => t.trim().replace(/^#/, ""))
          .filter(Boolean)
      : [category];
    const readMinutes = Math.max(1, Math.ceil(content.split(/\s+/).length / 200));

    const origBtnHtml = publishBtn ? publishBtn.innerHTML : "";
    const origDraftText = saveDraftBtn ? saveDraftBtn.textContent : "";
    if (publishBtn) {
      publishBtn.disabled = true;
      publishBtn.innerHTML = `<span>${isEditMode ? "Saving Changes..." : "Publishing to Database..."}</span>`;
    }
    if (saveDraftBtn) {
      saveDraftBtn.disabled = true;
    }

    const postPayload = {
      title,
      content,
      category,
      tags,
      coverImage,
      status: targetStatus
    };

    let savedPost = null;

    if (window.BlogAPI) {
      try {
        const res = isEditMode
          ? await BlogAPI.blogs.update(editId, postPayload)
          : await BlogAPI.blogs.create(postPayload);

        if (res.success && res.data) {
          savedPost = res.data;
        } else if (!res.offline) {
          showToast(res.message || "Could not save story.", "error");
          if (publishBtn) {
            publishBtn.disabled = false;
            publishBtn.innerHTML = origBtnHtml;
          }
          if (saveDraftBtn) {
            saveDraftBtn.disabled = false;
            saveDraftBtn.textContent = origDraftText;
          }
          if (res.status === 401) {
            setTimeout(() => {
              window.location.href = "login.html";
            }, 1100);
          }
          return;
        }
      } catch (apiErr) {
        console.warn("API save failed, falling back to local:", apiErr);
      }
    }

    if (!savedPost) {
      const posts = Storage.getPosts();
      if (isEditMode) {
        const idx = posts.findIndex((p) => p.id === editId || p.slug === editId);
        if (idx !== -1) {
          posts[idx] = {
            ...posts[idx],
            title,
            content,
            category,
            tags,
            coverImage,
            status: targetStatus,
            readTime: `${readMinutes} min read`,
            excerpt: content.substring(0, 160).replace(/[#*`]/g, "") + "..."
          };
          savedPost = posts[idx];
        }
      }
      if (!savedPost) {
        savedPost = {
          id: "post-" + Date.now(),
          title,
          slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          excerpt: content.substring(0, 160).replace(/[#*`]/g, "") + "...",
          content,
          category,
          tags,
          coverImage,
          author: {
            userId: user.id,
            name: user.name,
            avatar: user.avatar,
            role: user.role || "Author"
          },
          publishedAt: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
          }),
          readTime: `${readMinutes} min read`,
          views: 1,
          likes: 0,
          status: targetStatus,
          comments: [],
          featured: false
        };
        posts.unshift(savedPost);
      }
      Storage.savePosts(posts);
    }

    if (targetStatus === "Draft") {
      showToast("📝 Draft saved to MongoDB!", "success");
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 750);
    } else {
      showToast(
        isEditMode ? "✅ Story updated in MongoDB!" : "🎉 Story published to MongoDB!",
        "success"
      );
      setTimeout(() => {
        window.location.href = `post.html?id=${encodeURIComponent(savedPost.id || savedPost.slug)}`;
      }, 800);
    }
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      await submitStory("Published");
    });
  }

  if (saveDraftBtn) {
    saveDraftBtn.addEventListener("click", async () => {
      await submitStory("Draft");
    });
  }
}

// ==========================================
// 10. Blog Detail Reader (post.html)
// ==========================================
function initPostDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const postId = params.get("id");
  const detailContainer = document.getElementById("postDetailContainer");
  const relatedSection = document.getElementById("relatedPostsSection");

  if (!postId) {
    if (detailContainer) {
      detailContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📄</div>
          <h2>No article selected</h2>
          <p style="color: var(--text-muted); margin: 0.75rem 0 1.5rem;">Choose an engineering story from the feed to read its full details.</p>
          <a href="index.html" class="btn btn-primary btn-sm">← Explore All Stories</a>
        </div>
      `;
    }
    return;
  }

  function renderNotFound(message) {
    if (detailContainer) {
      detailContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <h2>Story Not Found</h2>
          <p style="color: var(--text-muted); margin: 0.75rem 0 1.5rem;">${escapeHtml(message || "This article may have been moved or deleted.")}</p>
          <a href="index.html" class="btn btn-primary btn-sm">← Return to Articles</a>
        </div>
      `;
    }
  }

  function renderCommentsSection(post) {
    const comments = Array.isArray(post.comments) ? post.comments : [];
    const countEl = document.getElementById("commentsCountHeading");
    if (countEl) {
      countEl.textContent = `Community Discussion (${comments.length})`;
    }
    const listEl = document.getElementById("commentsList");
    if (listEl) {
      listEl.innerHTML =
        comments.length > 0
          ? comments
              .map(
                (c) => `
              <div class="comment-card">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                  <strong style="font-size: 0.95rem; color: var(--text-main);">${escapeHtml(c.name)}</strong>
                  <span style="font-size: 0.8rem; color: var(--text-dim);">${escapeHtml(c.date || "Just now")}</span>
                </div>
                <p style="font-size: 0.925rem; color: var(--text-muted); line-height: 1.6;">${escapeHtml(c.text)}</p>
              </div>
            `
              )
              .join("")
          : `<p style="color: var(--text-dim);">No discussions started yet. Be the first to share your perspective!</p>`;
    }
  }

  function renderRelatedPosts(currentPost) {
    if (!relatedSection || !window.BlogAPI) return;
    BlogAPI.blogs
      .getAll()
      .then((res) => {
        if (!res.success || !Array.isArray(res.data)) return;
        const related = res.data
          .filter((p) => p.id !== currentPost.id)
          .sort((a, b) => {
            const aSameCat = a.category === currentPost.category ? 1 : 0;
            const bSameCat = b.category === currentPost.category ? 1 : 0;
            return bSameCat - aSameCat;
          })
          .slice(0, 3);

        if (related.length === 0) return;

        relatedSection.style.display = "block";
        relatedSection.innerHTML = `
          <h3 style="font-size: 1.5rem;">More Engineering Stories</h3>
          <div class="related-posts-grid">
            ${related
              .map((p) => {
                const pKey = encodeURIComponent(p.id || p.slug);
                const cover = sanitizeUrl(
                  p.coverImage,
                  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
                );
                return `
                  <article class="blog-card">
                    <div class="card-img-wrapper" style="height: 160px;">
                      <a href="post.html?id=${pKey}">
                        <img src="${escapeHtml(cover)}" alt="${escapeHtml(p.title)}" class="card-img" loading="lazy" />
                      </a>
                      <div class="card-badge-overlay">
                        <span class="badge badge-cyan">${escapeHtml(p.category)}</span>
                      </div>
                    </div>
                    <div class="card-body" style="padding: 1.25rem;">
                      <div class="card-info-meta">
                        <span>${escapeHtml(p.publishedAt)}</span>
                        <span>•</span>
                        <span>${escapeHtml(p.readTime)}</span>
                      </div>
                      <h4 class="blog-card-title" style="font-size: 1.05rem;">
                        <a href="post.html?id=${pKey}">${escapeHtml(p.title)}</a>
                      </h4>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        `;
      })
      .catch(() => {});
  }

  function renderPost(post) {
    document.title = `${post.title} — BlogSpace`;
    if (!detailContainer) return;

    const currentUser = Storage.getUser();
    const isOwner =
      Boolean(
        currentUser &&
          post.author?.userId &&
          currentUser.id &&
          post.author.userId === currentUser.id
      );

    const formattedBody = renderMarkdown(post.content);
    const coverImg = sanitizeUrl(
      post.coverImage,
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
    );
    const avatarImg = sanitizeUrl(
      post.author?.avatar,
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    );
    const tags = Array.isArray(post.tags) ? post.tags : [];

    detailContainer.innerHTML = `
      <div class="post-header">
        <div style="display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1.25rem; flex-wrap: wrap;">
          <span class="badge badge-pink">${escapeHtml(post.category)}</span>
          <span style="font-size: 0.875rem; color: var(--text-dim);">${escapeHtml(post.publishedAt)} · ${escapeHtml(post.readTime)}</span>
        </div>

        <h1 class="post-title">${escapeHtml(post.title)}</h1>

        <div class="author-block" style="margin-top: 1.75rem;">
          <img src="${escapeHtml(avatarImg)}" alt="${escapeHtml(post.author?.name || "Author")}" class="avatar-img" style="width: 48px; height: 48px;" />
          <div class="author-info">
            <h5 style="font-size: 1.05rem;">${escapeHtml(post.author?.name || "BlogSpace Writer")}</h5>
            <p>${escapeHtml(post.author?.role || "Contributor")} · ${(post.views || 0).toLocaleString()} views</p>
          </div>
        </div>
      </div>

      <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(post.title)}" class="post-hero-image" />

      <div class="post-body">
        ${formattedBody}
      </div>

      ${
        tags.length > 0
          ? `<div class="post-tags-list">${tags
              .map((tag) => `<span class="post-tag-chip">#${escapeHtml(tag)}</span>`)
              .join("")}</div>`
          : ""
      }

      <!-- Interaction Bar -->
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 1.75rem 0; border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); margin: 3.5rem 0; flex-wrap: wrap; gap: 1rem;">
        <button class="btn btn-outline" id="postLikeBtn" style="gap: 0.6rem;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          <span id="postDetailLikeCount">${post.likes || 0}</span> Endorsements
        </button>

        <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
          <button class="btn btn-secondary btn-sm" id="sharePostBtn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            <span>Share Story</span>
          </button>
          ${
            isOwner
              ? `<a href="create-blog.html?edit=${encodeURIComponent(post.id || post.slug)}" class="btn btn-secondary btn-sm">Edit Story</a>
                 <button class="btn btn-danger btn-sm" id="deleteDetailPostBtn">Delete Story</button>`
              : ""
          }
        </div>
      </div>

      <!-- Comments Section -->
      <section class="comments-section">
        <h3 id="commentsCountHeading" style="font-size: 1.6rem; margin-bottom: 1.75rem;">Community Discussion (${post.comments ? post.comments.length : 0})</h3>
        
        <form id="commentForm" style="margin-bottom: 2.5rem;">
          <div class="form-group">
            <textarea id="commentInput" class="form-input" rows="3" placeholder="Share your architectural thoughts or feedback..." style="resize: vertical;" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Post Comment</button>
        </form>

        <div id="commentsList"></div>
      </section>
    `;

    renderCommentsSection(post);
    renderRelatedPosts(post);

    const shareBtn = document.getElementById("sharePostBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(window.location.href);
        showToast("Article URL copied to clipboard!", "success");
      });
    }

    const deleteDetailBtn = document.getElementById("deleteDetailPostBtn");
    if (deleteDetailBtn) {
      deleteDetailBtn.addEventListener("click", async () => {
        if (!confirm("Are you sure you want to delete this story?")) return;
        if (window.BlogAPI) {
          const res = await BlogAPI.blogs.delete(post.id);
          if (!res.success && !res.offline) {
            showToast(res.message || "Could not delete story.", "error");
            return;
          }
        }
        showToast("Story deleted.", "info");
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 500);
      });
    }

    // Like Button
    const postLikeBtn = document.getElementById("postLikeBtn");
    if (postLikeBtn) {
      postLikeBtn.addEventListener("click", async () => {
        if (window.BlogAPI) {
          try {
            const res = await BlogAPI.blogs.like(post.id);
            if (res.success && typeof res.likes === "number") {
              post.likes = res.likes;
              document.getElementById("postDetailLikeCount").textContent = post.likes;
              showToast("Endorsement registered!", "success");
              return;
            }
          } catch (_e) {}
        }

        post.likes = (post.likes || 0) + 1;
        document.getElementById("postDetailLikeCount").textContent = post.likes;
        showToast("Endorsement registered!", "success");
      });
    }

    // Comment Submission
    const commentForm = document.getElementById("commentForm");
    if (commentForm) {
      commentForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const inputEl = document.getElementById("commentInput");
        const text = inputEl.value.trim();
        if (!text) return;

        const activeUser = Storage.getUser() || { name: "Guest Engineer" };
        let savedComment = {
          id: "c-" + Date.now(),
          name: activeUser.name,
          text,
          date: "Just now"
        };

        if (window.BlogAPI) {
          try {
            const res = await BlogAPI.blogs.addComment(post.id, {
              text,
              name: activeUser.name
            });
            if (res.success && res.data) {
              savedComment = res.data;
            } else if (!res.offline) {
              showToast(res.message || "Could not submit comment.", "error");
              return;
            }
          } catch (_e) {}
        }

        if (!Array.isArray(post.comments)) post.comments = [];
        post.comments.push(savedComment);
        inputEl.value = "";
        renderCommentsSection(post);
        showToast("Comment submitted!", "success");
      });
    }
  }

  // Fetch live story directly from MongoDB via REST API
  if (window.BlogAPI) {
    BlogAPI.blogs
      .getById(postId)
      .then((res) => {
        if (res.success && res.data) {
          renderPost(res.data);
          return;
        }
        if (res.offline) {
          const cached = Storage.getPosts().find(
            (p) => p.id === postId || p.slug === postId || p.legacyId === postId
          );
          if (cached) {
            renderPost(cached);
          } else {
            renderNotFound("Backend is offline and story was not cached.");
          }
          return;
        }
        renderNotFound(res.message || "Article not found in database.");
      })
      .catch(() => {
        const cached = Storage.getPosts().find(
          (p) => p.id === postId || p.slug === postId || p.legacyId === postId
        );
        if (cached) {
          renderPost(cached);
        } else {
          renderNotFound("Unable to load article from database.");
        }
      });
  } else {
    const cached = Storage.getPosts().find(
      (p) => p.id === postId || p.slug === postId || p.legacyId === postId
    );
    if (cached) {
      renderPost(cached);
    } else {
      renderNotFound();
    }
  }
}

// ==========================================
// 11. Auth Pages Controller
// ==========================================
function initLoginPage() {
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const demoFillBtn = document.getElementById("demoFillBtn");
  const togglePassBtn = document.getElementById("togglePasswordBtn");

  if (demoFillBtn) {
    demoFillBtn.addEventListener("click", () => {
      emailInput.value = DEMO_CREDENTIALS.email;
      passwordInput.value = DEMO_CREDENTIALS.password;
      showToast("Evaluator credentials loaded", "info");
    });
  }

  if (togglePassBtn) {
    togglePassBtn.addEventListener("click", () => {
      const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
      passwordInput.setAttribute("type", type);
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const password = passwordInput.value.trim();

      const submitBtn = loginForm.querySelector("button[type='submit']");
      const origBtnText = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "Authenticating...";
      }

      if (window.BlogAPI) {
        try {
          const res = await BlogAPI.auth.login({ email, password });
          if (res.success && res.user) {
            Storage.setUser(res.user);
            showToast(`Welcome back, ${res.user.name}!`, "success");
            setTimeout(() => {
              window.location.href = "dashboard.html";
            }, 600);
            return;
          }
          showToast(
            res.offline
              ? "Server offline. Start the backend server with 'npm start'."
              : res.message || "Invalid email or password.",
            "error"
          );
        } catch (_err) {
          showToast("Authentication request failed.", "error");
        }
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnText;
      }
    });
  }
}

function initRegisterPage() {
  const registerForm = document.getElementById("registerForm");
  const nameInput = document.getElementById("regName");
  const emailInput = document.getElementById("regEmail");
  const passwordInput = document.getElementById("regPassword");
  const confirmPasswordInput = document.getElementById("regConfirmPassword");

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;

      if (password.length < 6) {
        showToast("Passphrase must be at least 6 characters", "error");
        return;
      }

      if (password !== confirmPassword) {
        showToast("Passphrases do not match", "error");
        return;
      }

      const submitBtn = registerForm.querySelector("button[type='submit']");
      const origBtnText = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "Creating Author Account...";
      }

      if (window.BlogAPI) {
        try {
          const res = await BlogAPI.auth.register({
            name,
            email,
            password,
            confirmPassword
          });

          if (res.success && res.user) {
            Storage.setUser(res.user);
            showToast("🎉 Author account registered in MongoDB!", "success");
            setTimeout(() => {
              window.location.href = "dashboard.html";
            }, 600);
            return;
          }
          showToast(
            res.offline
              ? "Server offline. Start the backend server with 'npm start'."
              : res.message || "Registration failed.",
            "error"
          );
        } catch (_err) {
          showToast("Registration request failed.", "error");
        }
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnText;
      }
    });
  }
}

// ==========================================
// 12. Application Bootstrap
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  Theme.init();
  setupGlobalEnhancements();
  setupNavbar();

  const path = window.location.pathname.toLowerCase();

  if (path.includes("dashboard")) {
    initDashboardPage();
  } else if (path.includes("create-blog")) {
    initCreateBlogPage();
  } else if (path.includes("login")) {
    initLoginPage();
  } else if (path.includes("register")) {
    initRegisterPage();
  } else if (path.includes("post")) {
    initPostDetailPage();
  } else {
    initHomePage();
  }
});
