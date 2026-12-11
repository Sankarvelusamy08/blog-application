/**
 * BlogSpace REST API Client
 * Interfaces frontend pages with the Node.js / Express.js + MongoDB backend.
 * Provides resilient fallbacks and transparent JWT token authorization.
 */

(function () {
  const isDevStaticServer = ["5500", "5501", "3000", "8080", "4173", "5173"].includes(
    window.location.port
  );
  const isFileProtocol = window.location.protocol === "file:";
  const API_BASE =
    isFileProtocol || isDevStaticServer ? "http://localhost:5000/api" : "/api";

  const TOKEN_KEY = "blogspace_jwt_token";

  const BlogAPI = {
    baseUrl: API_BASE,

    // Token management
    getToken: () => localStorage.getItem(TOKEN_KEY),
    setToken: (token) => {
      if (token) {
        localStorage.setItem(TOKEN_KEY, token);
      } else {
        localStorage.removeItem(TOKEN_KEY);
      }
    },
    removeToken: () => localStorage.removeItem(TOKEN_KEY),

    /**
     * Unified HTTP Request Handler
     */
    async request(endpoint, options = {}) {
      const url = `${API_BASE}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
      const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
      };

      const token = BlogAPI.getToken();
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const config = {
        ...options,
        headers
      };

      try {
        const response = await fetch(url, config);
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          return {
            success: false,
            status: response.status,
            message: data.message || `Request failed with status ${response.status}`,
            data
          };
        }

        return {
          success: true,
          status: response.status,
          ...data
        };
      } catch (networkError) {
        console.warn(`[BlogAPI] Network error contacting ${url}:`, networkError.message);
        return {
          success: false,
          offline: true,
          message: "Backend server is currently offline. Ensure 'npm start' is running on port 5000."
        };
      }
    },

    /**
     * Health & Connectivity
     */
    async checkHealth() {
      try {
        const res = await fetch(`${API_BASE}/health`, { method: "GET" });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          return { online: true, ...data };
        }
        return { online: true, degraded: true, ...data };
      } catch (e) {
        return { online: false, error: e.message };
      }
    },

    /**
     * Authentication Endpoints
     */
    auth: {
      // POST /api/auth/register
      async register(userData) {
        const res = await BlogAPI.request("/auth/register", {
          method: "POST",
          body: JSON.stringify(userData)
        });

        if (res.success && res.token) {
          BlogAPI.setToken(res.token);
          if (res.user) {
            localStorage.setItem("blogspace_currentUser_v2", JSON.stringify(res.user));
          }
        }
        return res;
      },

      // POST /api/auth/login
      async login(credentials) {
        const res = await BlogAPI.request("/auth/login", {
          method: "POST",
          body: JSON.stringify(credentials)
        });

        if (res.success && res.token) {
          BlogAPI.setToken(res.token);
          if (res.user) {
            localStorage.setItem("blogspace_currentUser_v2", JSON.stringify(res.user));
          }
        }
        return res;
      },

      // GET /api/auth/me
      async getMe() {
        return await BlogAPI.request("/auth/me", { method: "GET" });
      },

      // PUT /api/auth/me
      async updateProfile(profileData) {
        const res = await BlogAPI.request("/auth/me", {
          method: "PUT",
          body: JSON.stringify(profileData)
        });
        if (res.success && res.user) {
          localStorage.setItem("blogspace_currentUser_v2", JSON.stringify(res.user));
        }
        return res;
      },

      // Client Logout
      async logout() {
        const token = BlogAPI.getToken();
        if (token) {
          BlogAPI.request("/auth/logout", { method: "POST" }).catch(() => {});
        }
        BlogAPI.removeToken();
        localStorage.removeItem("blogspace_currentUser_v2");
      }
    },

    /**
     * Private Dashboard Endpoints
     */
    dashboard: {
      // GET /api/dashboard
      async getOverview(filters = {}) {
        const queryParams = new URLSearchParams();
        if (filters.category && filters.category !== "All") {
          queryParams.append("category", filters.category);
        }
        if (filters.search) {
          queryParams.append("search", filters.search);
        }
        if (filters.status) {
          queryParams.append("status", filters.status);
        }
        const qs = queryParams.toString();
        return await BlogAPI.request(`/dashboard${qs ? `?${qs}` : ""}`, {
          method: "GET"
        });
      }
    },

    /**
     * Blog Endpoints
     */
    blogs: {
      // GET /api/blogs
      async getAll(filters = {}) {
        const queryParams = new URLSearchParams();
        if (filters.category && filters.category !== "All") {
          queryParams.append("category", filters.category);
        }
        if (filters.search) {
          queryParams.append("search", filters.search);
        }
        if (filters.author) {
          queryParams.append("author", filters.author);
        }
        if (filters.featured) {
          queryParams.append("featured", "true");
        }
        if (filters.status) {
          queryParams.append("status", filters.status);
        }
        if (filters.mine) {
          queryParams.append("mine", "true");
        }

        const qs = queryParams.toString();
        const endpoint = `/blogs${qs ? `?${qs}` : ""}`;
        return await BlogAPI.request(endpoint, { method: "GET" });
      },

      // GET /api/blogs/my (Authenticated User's Blogs Only)
      async getMine(filters = {}) {
        const queryParams = new URLSearchParams();
        if (filters.category && filters.category !== "All") {
          queryParams.append("category", filters.category);
        }
        if (filters.search) {
          queryParams.append("search", filters.search);
        }
        if (filters.status) {
          queryParams.append("status", filters.status);
        }
        const qs = queryParams.toString();
        return await BlogAPI.request(`/blogs/my${qs ? `?${qs}` : ""}`, {
          method: "GET"
        });
      },

      // GET /api/blogs/:id
      async getById(id, options = {}) {
        const qs = options.noView ? "?noView=true" : "";
        return await BlogAPI.request(`/blogs/${encodeURIComponent(id)}${qs}`, {
          method: "GET"
        });
      },

      // POST /api/blogs (Create Story)
      async create(blogData) {
        return await BlogAPI.request("/blogs", {
          method: "POST",
          body: JSON.stringify(blogData)
        });
      },

      // PUT /api/blogs/:id (Update Story)
      async update(id, blogData) {
        return await BlogAPI.request(`/blogs/${encodeURIComponent(id)}`, {
          method: "PUT",
          body: JSON.stringify(blogData)
        });
      },

      // POST /api/blogs/:id/like
      async like(id) {
        return await BlogAPI.request(`/blogs/${encodeURIComponent(id)}/like`, {
          method: "POST"
        });
      },

      // POST /api/blogs/:id/comments
      async addComment(id, commentData) {
        return await BlogAPI.request(`/blogs/${encodeURIComponent(id)}/comments`, {
          method: "POST",
          body: JSON.stringify(commentData)
        });
      },

      // DELETE /api/blogs/:id
      async delete(id) {
        return await BlogAPI.request(`/blogs/${encodeURIComponent(id)}`, {
          method: "DELETE"
        });
      }
    }
  };

  window.BlogAPI = BlogAPI;
})();
