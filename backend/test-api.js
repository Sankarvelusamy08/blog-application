/**
 * Automated Test Suite for BlogSpace Backend REST APIs (MongoDB + Mongoose)
 * Tests database connectivity, secure user credentials, JWT auth, blog CRUD,
 * ownership authorization, likes, and comments.
 */

process.env.USE_MEMORY_DB = process.env.USE_MEMORY_DB || "true";

const http = require("http");
const app = require("./server");
const { connectDatabase, disconnectDatabase, getDatabaseStatus } = require("./config/database");
const { seedDatabase } = require("./storage/seed");

const PORT = 5099; // Test port
let server;

function request(options, postData) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: PORT,
        ...options
      },
      (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          try {
            const parsed = body ? JSON.parse(body) : null;
            resolve({ status: res.statusCode, headers: res.headers, body: parsed });
          } catch (_e) {
            resolve({ status: res.statusCode, headers: res.headers, raw: body });
          }
        });
      }
    );

    req.on("error", reject);

    if (postData) {
      req.write(typeof postData === "string" ? postData : JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTests() {
  console.log("==========================================");
  console.log("🧪 Starting BlogSpace MongoDB API Test Suite");
  console.log("==========================================\n");

  await connectDatabase();
  await seedDatabase();
  server = app.listen(PORT);

  let passed = 0;
  let failed = 0;

  function assert(condition, testName, detail = "") {
    if (condition) {
      console.log(`✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${testName} - ${detail}`);
      failed++;
    }
  }

  try {
    // Test 1: API Health & Database Connection Status
    const resHealth = await request({ path: "/api/health", method: "GET" });
    const dbStatus = getDatabaseStatus();
    assert(
      resHealth.status === 200 &&
        resHealth.body?.status === "healthy" &&
        resHealth.body?.database?.connected === true &&
        dbStatus.connected === true,
      "GET /api/health - MongoDB Connected & Healthy",
      JSON.stringify(resHealth.body)
    );

    // Test 2: User Registration (Password hashed & omitted from response)
    const testEmail = `test_${Date.now()}@test.com`;
    const regPayload = {
      name: "Alex Dev",
      email: testEmail,
      password: "securePassword123",
      confirmPassword: "securePassword123",
      role: "Full Stack Engineer"
    };

    const resReg = await request(
      {
        path: "/api/auth/register",
        method: "POST",
        headers: { "Content-Type": "application/json" }
      },
      regPayload
    );
    assert(
      resReg.status === 201 &&
        resReg.body?.success === true &&
        Boolean(resReg.body?.token) &&
        resReg.body?.user?.password === undefined,
      "POST /api/auth/register - Register New User & Omit Password",
      JSON.stringify(resReg.body)
    );

    const authToken = resReg.body?.token;
    const authUserId = resReg.body?.user?.id;

    // Test 3: Duplicate Registration Validation (Should fail with 409)
    const resDup = await request(
      {
        path: "/api/auth/register",
        method: "POST",
        headers: { "Content-Type": "application/json" }
      },
      regPayload
    );
    assert(
      resDup.status === 409 && resDup.body?.success === false,
      "POST /api/auth/register - Duplicate Email Check",
      JSON.stringify(resDup.body)
    );

    // Test 4: User Login with newly created user
    const resLogin = await request(
      {
        path: "/api/auth/login",
        method: "POST",
        headers: { "Content-Type": "application/json" }
      },
      { email: testEmail, password: "securePassword123" }
    );
    assert(
      resLogin.status === 200 &&
        resLogin.body?.success === true &&
        resLogin.body?.user?.email === testEmail &&
        resLogin.body?.user?.password === undefined,
      "POST /api/auth/login - Login with Hashed Credentials",
      JSON.stringify(resLogin.body)
    );

    // Test 5: Default Evaluator Login (Seeded into MongoDB)
    const resDefaultLogin = await request(
      {
        path: "/api/auth/login",
        method: "POST",
        headers: { "Content-Type": "application/json" }
      },
      { email: "sankar@blogspace.dev", password: "password123" }
    );
    assert(
      resDefaultLogin.status === 200 && resDefaultLogin.body?.success === true,
      "POST /api/auth/login - Seeded Evaluator Account Login",
      JSON.stringify(resDefaultLogin.body)
    );
    const otherToken = resDefaultLogin.body?.token;

    // Test 6: Verify Auth Profile with Token (GET /api/auth/me)
    const resMe = await request({
      path: "/api/auth/me",
      method: "GET",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    assert(
      resMe.status === 200 &&
        resMe.body?.user?.name === "Alex Dev" &&
        resMe.body?.user?.password === undefined,
      "GET /api/auth/me - Verify JWT Protected Route",
      JSON.stringify(resMe.body)
    );

    // Test 7: Get All Blogs from MongoDB
    const resBlogs = await request({ path: "/api/blogs", method: "GET" });
    assert(
      resBlogs.status === 200 &&
        Array.isArray(resBlogs.body?.data) &&
        resBlogs.body?.data.length >= 6,
      "GET /api/blogs - Retrieve Seeded Blogs from MongoDB",
      `Found ${resBlogs.body?.count} blogs`
    );

    // Test 8: Unauthenticated Blog Create Rejected (401)
    const newBlogPayload = {
      title: "Building Resilient REST APIs with MongoDB and Express",
      category: "Web Dev",
      tags: ["NodeJS", "MongoDB", "Express"],
      content: `In modern full-stack development, designing modular RESTful APIs with MongoDB is foundational.

## Key Principles
1. Resource-based URI hierarchy
2. Appropriate HTTP status codes
3. Mongoose schema validation and centralized error handling
4. Stateless authentication with JWT`,
      coverImage:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80"
    };

    const resUnauthCreate = await request(
      {
        path: "/api/blogs",
        method: "POST",
        headers: { "Content-Type": "application/json" }
      },
      newBlogPayload
    );
    assert(
      resUnauthCreate.status === 401 && resUnauthCreate.body?.success === false,
      "POST /api/blogs - Reject Unauthenticated Creation (401)",
      JSON.stringify(resUnauthCreate.body)
    );

    // Test 9: Authenticated Blog Creation
    const resCreateBlog = await request(
      {
        path: "/api/blogs",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        }
      },
      newBlogPayload
    );
    assert(
      resCreateBlog.status === 201 &&
        resCreateBlog.body?.success === true &&
        resCreateBlog.body?.data?.title === newBlogPayload.title,
      "POST /api/blogs - Create and Store Story in MongoDB",
      JSON.stringify(resCreateBlog.body)
    );

    const createdPostId = resCreateBlog.body?.data?.id;
    const createdPostSlug = resCreateBlog.body?.data?.slug;

    // Test 10: Get Single Blog by MongoDB ID & Slug
    const resSingleBlog = await request({
      path: `/api/blogs/${createdPostId}`,
      method: "GET"
    });
    const resSlugBlog = await request({
      path: `/api/blogs/${createdPostSlug}`,
      method: "GET"
    });
    assert(
      resSingleBlog.status === 200 &&
        resSingleBlog.body?.data?.id === createdPostId &&
        resSlugBlog.status === 200 &&
        resSlugBlog.body?.data?.views > resSingleBlog.body?.data?.views,
      "GET /api/blogs/:id - Retrieve Story by ID/Slug & Increment Views",
      JSON.stringify(resSingleBlog.body)
    );

    // Test 11: Like Blog Post
    const resLike = await request({
      path: `/api/blogs/${createdPostId}/like`,
      method: "POST"
    });
    assert(
      resLike.status === 200 && resLike.body?.success === true && resLike.body?.likes >= 1,
      "POST /api/blogs/:id/like - Like Article in MongoDB",
      JSON.stringify(resLike.body)
    );

    // Test 12: Add Comment to Blog Post
    const resComment = await request(
      {
        path: `/api/blogs/${createdPostId}/comments`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        }
      },
      { text: "Fantastic architecture overview! Loving the MongoDB persistence." }
    );
    assert(
      resComment.status === 201 &&
        resComment.body?.success === true &&
        resComment.body?.data?.name === "Alex Dev",
      "POST /api/blogs/:id/comments - Add Authenticated Comment",
      JSON.stringify(resComment.body)
    );

    // Test 13: Update Blog Post (Owner only)
    const resUpdate = await request(
      {
        path: `/api/blogs/${createdPostId}`,
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        }
      },
      { title: "Building Resilient REST APIs with MongoDB, Mongoose & Express" }
    );
    assert(
      resUpdate.status === 200 &&
        resUpdate.body?.data?.title ===
          "Building Resilient REST APIs with MongoDB, Mongoose & Express",
      "PUT /api/blogs/:id - Update Story by Owner",
      JSON.stringify(resUpdate.body)
    );

    // Test 14: Search & Category Filters
    const resFiltered = await request({
      path: "/api/blogs?category=Web%20Dev&search=MongoDB",
      method: "GET"
    });
    assert(
      resFiltered.status === 200 &&
        Array.isArray(resFiltered.body?.data) &&
        resFiltered.body?.data.some((p) => p.id === createdPostId),
      "GET /api/blogs?category=...&search=... - Filter & Search Blogs",
      JSON.stringify(resFiltered.body)
    );

    // Test 15: Draft Creation, ?mine=true, ?noView=true, and PATCH Update
    const resDraft = await request(
      {
        path: "/api/blogs",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        }
      },
      {
        title: "Draft Architecture Notes",
        category: "Technology",
        content: "Internal draft content before publishing.",
        status: "Draft"
      }
    );
    const draftId = resDraft.body?.data?.id;
    const resPublicList = await request({ path: "/api/blogs", method: "GET" });
    const resMineList = await request({
      path: "/api/blogs?mine=true",
      method: "GET",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    const resNoView = await request({
      path: `/api/blogs/${draftId}?noView=true`,
      method: "GET",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    const resPatchDraft = await request(
      {
        path: `/api/blogs/${draftId}`,
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        }
      },
      { status: "Published" }
    );
    await request({
      path: `/api/blogs/${draftId}`,
      method: "DELETE",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    assert(
      resDraft.status === 201 &&
        resDraft.body?.data?.status === "Draft" &&
        !resPublicList.body?.data?.some((p) => p.id === draftId) &&
        resMineList.body?.data?.some((p) => p.id === draftId) &&
        resNoView.status === 200 &&
        resNoView.body?.data?.views === 1 &&
        resPatchDraft.status === 200 &&
        resPatchDraft.body?.data?.status === "Published",
      "POST/GET/PATCH Draft Workflow (?mine=true, ?noView=true, PATCH)",
      JSON.stringify({ draftId, views: resNoView.body?.data?.views })
    );

    // Test 16: Protected Dashboard & User-Scoped Blogs Routes
    const resUnauthMy = await request({ path: "/api/blogs/my", method: "GET" });
    const resUnauthDash = await request({ path: "/api/dashboard", method: "GET" });
    const resUnauthMineQuery = await request({ path: "/api/blogs?mine=true", method: "GET" });
    const resMyBlogs = await request({
      path: "/api/blogs/my",
      method: "GET",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    const resDashboard = await request({
      path: "/api/dashboard",
      method: "GET",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    assert(
      resUnauthMy.status === 401 &&
        resUnauthDash.status === 401 &&
        resUnauthMineQuery.status === 401 &&
        resMyBlogs.status === 200 &&
        resMyBlogs.body?.data?.length === 1 &&
        resMyBlogs.body?.data?.every((p) => p.author?.userId === authUserId) &&
        resDashboard.status === 200 &&
        resDashboard.body?.stats?.totalPosts === 1 &&
        resDashboard.body?.user?.id === authUserId,
      "GET /api/blogs/my & /api/dashboard - Protect Private Routes & Return Only User Blogs",
      JSON.stringify({
        unauth: [resUnauthMy.status, resUnauthDash.status, resUnauthMineQuery.status],
        myCount: resMyBlogs.body?.data?.length
      })
    );

    // Test 17: Update User Profile (PUT /api/auth/me) & Sync Author Info
    const resUpdateProfile = await request(
      {
        path: "/api/auth/me",
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        }
      },
      {
        name: "Alex Architect",
        role: "Staff Platform Engineer",
        bio: "Designing secure distributed blogging platforms."
      }
    );
    const resPostAfterProfile = await request({
      path: `/api/blogs/${createdPostId}?noView=true`,
      method: "GET"
    });
    assert(
      resUpdateProfile.status === 200 &&
        resUpdateProfile.body?.user?.name === "Alex Architect" &&
        resUpdateProfile.body?.user?.role === "Staff Platform Engineer" &&
        resPostAfterProfile.body?.data?.author?.name === "Alex Architect",
      "PUT /api/auth/me - Update User Profile & Sync Author Attribution",
      JSON.stringify(resUpdateProfile.body)
    );

    // Test 18: Logout Endpoint (POST /api/auth/logout)
    const resUnauthLogout = await request({ path: "/api/auth/logout", method: "POST" });
    const resLogout = await request({
      path: "/api/auth/logout",
      method: "POST",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    assert(
      resUnauthLogout.status === 401 &&
        resLogout.status === 200 &&
        resLogout.body?.success === true,
      "POST /api/auth/logout - Protected Logout Confirmation",
      JSON.stringify(resLogout.body)
    );

    // Test 19: Cross-User Delete Rejected (403)
    const resForbiddenDelete = await request({
      path: `/api/blogs/${createdPostId}`,
      method: "DELETE",
      headers: { Authorization: `Bearer ${otherToken}` }
    });
    assert(
      resForbiddenDelete.status === 403 && resForbiddenDelete.body?.success === false,
      "DELETE /api/blogs/:id - Reject Non-Owner Deletion (403)",
      JSON.stringify(resForbiddenDelete.body)
    );

    // Test 15: Delete Blog Post by Owner
    const resDelete = await request({
      path: `/api/blogs/${createdPostId}`,
      method: "DELETE",
      headers: { Authorization: `Bearer ${authToken}` }
    });
    assert(
      resDelete.status === 200 && resDelete.body?.success === true,
      "DELETE /api/blogs/:id - Delete Story by Owner",
      JSON.stringify(resDelete.body)
    );

    console.log("\n==========================================");
    console.log(`📊 Test Results: ${passed} Passed, ${failed} Failed`);
    console.log("==========================================\n");

    if (failed > 0) {
      process.exitCode = 1;
    }
  } catch (err) {
    console.error("Test Suite Execution Error:", err);
    process.exitCode = 1;
  } finally {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await disconnectDatabase();
  }
}

runTests();
