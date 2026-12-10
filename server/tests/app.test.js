const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const mongoose = require("mongoose");

const app = require("../app");
const Budget = require("../models/Budget");
const Expense = require("../models/Expense");
const Notification = require("../models/Notification");
const { registerUser, loginUser } = require("../controllers/authController");
const { updateBudget, deleteBudget } = require("../controllers/budgetController");
const { markAsRead, deleteNotification } = require("../controllers/notificationController");
const { updateExpense } = require("../controllers/expenseController");

function createMockRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

function requestJson(server, method, path) {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: addr.port,
        path,
        method,
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          resolve({
            status: res.statusCode,
            body: data ? JSON.parse(data) : null,
          });
        });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

test("API health, root, 404, and auth guard endpoints behave properly", async () => {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });

  try {
    const root = await requestJson(server, "GET", "/");
    assert.equal(root.status, 200);
    assert.equal(root.body.success, true);

    const health = await requestJson(server, "GET", "/api/health");
    assert.equal(health.status, 200);
    assert.equal(health.body.status, "ok");

    const notFound = await requestJson(server, "GET", "/api/does-not-exist");
    assert.equal(notFound.status, 404);
    assert.equal(notFound.body.success, false);

    const unauthExpenses = await requestJson(server, "GET", "/api/expenses");
    assert.equal(unauthExpenses.status, 401);

    const unauthBudget = await requestJson(server, "GET", "/api/budget");
    assert.equal(unauthBudget.status, 401);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("authController validates required fields and password length before hashing", async () => {
  const resMissing = createMockRes();
  await registerUser({ body: { name: "Test", email: "a@b.com" } }, resMissing);
  assert.equal(resMissing.statusCode, 400);

  const resShort = createMockRes();
  await registerUser(
    { body: { name: "Test", email: "a@b.com", password: "123" } },
    resShort
  );
  assert.equal(resShort.statusCode, 400);
  assert.match(resShort.body.message, /6 characters/);

  const resLoginMissing = createMockRes();
  await loginUser({ body: { email: "a@b.com" } }, resLoginMissing);
  assert.equal(resLoginMissing.statusCode, 400);
});

test("budgetController enforces ownership (IDOR protection) and validates ObjectId & limit", async () => {
  const ownerId = new mongoose.Types.ObjectId();
  const attackerId = new mongoose.Types.ObjectId();
  const budgetId = new mongoose.Types.ObjectId().toString();

  const origFindById = Budget.findById;
  Budget.findById = async () => ({
    _id: budgetId,
    user: ownerId,
    limit: 5000,
  });

  try {
    const invalidIdRes = createMockRes();
    await updateBudget(
      { params: { id: "bad-id" }, body: { limit: 1000 }, user: { _id: ownerId } },
      invalidIdRes
    );
    assert.equal(invalidIdRes.statusCode, 400);

    const invalidLimitRes = createMockRes();
    await updateBudget(
      { params: { id: budgetId }, body: { limit: 0 }, user: { _id: ownerId } },
      invalidLimitRes
    );
    assert.equal(invalidLimitRes.statusCode, 400);

    const forbiddenUpdateRes = createMockRes();
    await updateBudget(
      { params: { id: budgetId }, body: { limit: 1000 }, user: { _id: attackerId } },
      forbiddenUpdateRes
    );
    assert.equal(forbiddenUpdateRes.statusCode, 403);

    const forbiddenDeleteRes = createMockRes();
    await deleteBudget(
      { params: { id: budgetId }, user: { _id: attackerId } },
      forbiddenDeleteRes
    );
    assert.equal(forbiddenDeleteRes.statusCode, 403);
  } finally {
    Budget.findById = origFindById;
  }
});

test("notificationController enforces ownership on markAsRead and deleteNotification", async () => {
  const ownerId = new mongoose.Types.ObjectId();
  const attackerId = new mongoose.Types.ObjectId();
  const notifId = new mongoose.Types.ObjectId().toString();

  const origFindById = Notification.findById;
  Notification.findById = async () => ({
    _id: notifId,
    user: ownerId,
    isRead: false,
  });

  try {
    const readRes = createMockRes();
    await markAsRead(
      { params: { id: notifId }, user: { _id: attackerId } },
      readRes
    );
    assert.equal(readRes.statusCode, 403);

    const delRes = createMockRes();
    await deleteNotification(
      { params: { id: notifId }, user: { _id: attackerId } },
      delRes
    );
    assert.equal(delRes.statusCode, 403);
  } finally {
    Notification.findById = origFindById;
  }
});

test("expenseController whitelists update fields and blocks mass assignment of user", async () => {
  const ownerId = new mongoose.Types.ObjectId();
  const attackerId = new mongoose.Types.ObjectId();
  const expenseId = new mongoose.Types.ObjectId().toString();

  const origFindById = Expense.findById;
  const origFindByIdAndUpdate = Expense.findByIdAndUpdate;
  const origNotificationCreate = Notification.create;
  let capturedUpdate = null;

  Expense.findById = async () => ({
    _id: expenseId,
    user: ownerId,
    title: "Lunch",
  });

  Expense.findByIdAndUpdate = async (_id, update) => {
    capturedUpdate = update;
    return { _id: expenseId, user: ownerId, title: update.title || "Lunch" };
  };

  Notification.create = async (doc) => doc;

  try {
    const res = createMockRes();
    await updateExpense(
      {
        params: { id: expenseId },
        body: { title: "Dinner", user: attackerId, amount: 250 },
        user: { _id: ownerId },
      },
      res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(capturedUpdate.title, "Dinner");
    assert.equal(capturedUpdate.amount, 250);
    assert.equal(capturedUpdate.user, undefined);
  } finally {
    Expense.findById = origFindById;
    Expense.findByIdAndUpdate = origFindByIdAndUpdate;
    Notification.create = origNotificationCreate;
  }
});
