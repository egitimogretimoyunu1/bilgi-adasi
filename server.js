const express = require("express");
const session = require("express-session");
const crypto = require("crypto");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const dataModule = require("./questions");

const db = new DatabaseSync(path.join(__dirname, "bilgi-adasi.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    pass_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    grade INTEGER NOT NULL DEFAULT 5,
    avatar TEXT NOT NULL DEFAULT '🦊',
    owned TEXT NOT NULL DEFAULT '["🦊"]',
    xp INTEGER NOT NULL DEFAULT 0,
    coins INTEGER NOT NULL DEFAULT 20,
    day_streak INTEGER NOT NULL DEFAULT 1,
    last_login TEXT NOT NULL DEFAULT '',
    last_gift TEXT NOT NULL DEFAULT '',
    daily_done TEXT NOT NULL DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS topics (
    id TEXT PRIMARY KEY,
    subject TEXT NOT NULL,
    name TEXT NOT NULL,
    theme TEXT NOT NULL,
    grade INTEGER NOT NULL DEFAULT 5
  );

  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic_id TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'mc',
    level INTEGER NOT NULL DEFAULT 1,
    text TEXT NOT NULL,
    options TEXT NOT NULL DEFAULT '[]',
    answer TEXT NOT NULL,
    explain TEXT NOT NULL DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS progress (
    user_id INTEGER NOT NULL,
    topic_id TEXT NOT NULL,
    best INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, topic_id)
  );

  CREATE TABLE IF NOT EXISTS attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    topic_id TEXT NOT NULL,
    ok INTEGER NOT NULL,
    pts INTEGER NOT NULL DEFAULT 0,
    day TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS mistakes (
    user_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    PRIMARY KEY (user_id, question_id)
  );
`);

const SHOP = {
  "🐼": 30,
  "🦁": 50,
  "🦉": 75,
  "🦄": 120,
  "🤖": 150,
  "👑": 250
};

const today = () => new Date().toISOString().slice(0, 10);
const hashPass = (p) => crypto.createHash("sha256").update(String(p)).digest("hex");
const levelFromXp = (xp) => Math.max(1, Math.floor(xp / 100) + 1);
const parseJson = (s, fb) => {
  try { return JSON.parse(s); } catch { return fb; }
};

function seedIfEmpty() {
  const topicList = Array.isArray(dataModule?.topics) ? dataModule.topics : [];
  const questionList = Array.isArray(dataModule)
    ? dataModule
    : Array.isArray(dataModule?.questions)
    ? dataModule.questions
    : [];

  const tCount = db.prepare("SELECT COUNT(*) AS c FROM topics").get().c;
  if (tCount === 0 && topicList.length > 0) {
    const insT = db.prepare("INSERT OR IGNORE INTO topics (id, subject, name, theme, grade) VALUES (?, ?, ?, ?, ?)");
    for (const t of topicList) {
      insT.run(
        String(t.id),
        String(t.subject || "Genel"),
        String(t.name || t.topic || t.id),
        String(t.theme || t.subject || "Ünite"),
        Number(t.grade) || 5
      );
    }
  }

  const qCount = db.prepare("SELECT COUNT(*) AS c FROM questions").get().c;
  if (qCount === 0 && questionList.length > 0) {
    const fallbackTopic = topicList[0]?.id || "t5-mat-1";
    const insQ = db.prepare("INSERT INTO questions (topic_id, type, level, text, options, answer, explain) VALUES (?, ?, ?, ?, ?, ?, ?)");
    for (const q of questionList) {
      const opts = Array.isArray(q.options) ? q.options.map(String) : [];
      const text = String(q.text ?? q.question ?? "").trim();
      const rawAns = q.answer;
      const ans = typeof rawAns === "number" && opts[rawAns] !== undefined
        ? String(opts[rawAns])
        : String(rawAns ?? "");

      if (text) {
        insQ.run(
          String(q.topic_id || fallbackTopic),
          String(q.type || "mc"),
          Number(q.level) || 1,
          text,
          JSON.stringify(opts),
          ans,
          String(q.explain || "")
        );
      }
    }
  }
}
seedIfEmpty();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || "bilgi-adasi-gizli-anahtar",
  resave: false,
  saveUninitialized: false,
  cookie: { sameSite: "lax" }
}));
app.use(express.static(path.join(__dirname, "public")));

const games = new Map();

function buildUserPayload(userRow, gift = 0) {
  const allTopics = db.prepare("SELECT * FROM topics ORDER BY rowid ASC").all();
  const progRows = db.prepare("SELECT topic_id, best FROM progress WHERE user_id = ?").all(userRow.id);
  const bestMap = new Map(progRows.map((p) => [p.topic_id, p.best]));

  const gradeTopics = allTopics.filter((t) => Number(t.grade) === Number(userRow.grade));
  const pool = gradeTopics.length ? gradeTopics : allTopics;

  const topics = pool.map((t) => {
    const best = bestMap.get(t.id) || 0;
    return { ...t, best, open: true };
  });

  const bossOpen = topics.length > 0 && topics.every((t) => t.best >= 1);
  const mistakes = db.prepare("SELECT COUNT(*) AS c FROM mistakes WHERE user_id = ?").get(userRow.id).c;

  return {
    id: userRow.id,
    name: userRow.name,
    role: userRow.role,
    grade: userRow.grade,
    avatar: userRow.avatar,
    owned: parseJson(userRow.owned, ["🦊"]),
    shop: SHOP,
    xp: userRow.xp,
    level: levelFromXp(userRow.xp),
    coins: userRow.coins,
    dayStreak: userRow.day_streak,
    dailyDone: userRow.daily_done === today(),
    mistakes,
    topics,
    bossOpen,
    gift
  };
}

function getAuthedUser(req, res) {
  if (!req.session?.userId) {
    res.status(401).json({ error: "Oturum açman gerekiyor." });
    return null;
  }
  const u = db.prepare("SELECT * FROM users WHERE id = ?").get(req.session.userId);
  if (!u) {
    req.session.userId = null;
    res.status(401).json({ error: "Kullanıcı bulunamadı." });
    return null;
  }
  return u;
}

function pickQuestionsForGame(user, mode, topic) {
  let rows = [];
  if (mode === "mistakes") {
    rows = db.prepare(`
      SELECT q.* FROM mistakes m
      JOIN questions q ON q.id = m.question_id
      WHERE m.user_id = ?
      ORDER BY RANDOM() LIMIT 10
    `).all(user.id);
  } else if (topic) {
    rows = db.prepare("SELECT * FROM questions WHERE topic_id = ? ORDER BY RANDOM()").all(topic);
  } else if (mode === "boss") {
    rows = db.prepare("SELECT * FROM questions ORDER BY level DESC, RANDOM() LIMIT 8").all();
  } else {
    rows = db.prepare("SELECT * FROM questions ORDER BY RANDOM() LIMIT 10").all();
  }

  if (!rows.length) {
    rows = db.prepare("SELECT * FROM questions ORDER BY RANDOM() LIMIT 10").all();
  }

  if (mode === "endless" || mode === "time") {
    const expanded = [];
    while (expanded.length < 30 && rows.length) {
      for (const r of rows) expanded.push(r);
    }
    return expanded.slice(0, 30);
  }

  return rows.slice(0, mode === "boss" ? 8 : 10);
}

app.post("/api/register", (req, res) => {
  const name = String(req.body?.name || "").trim();
  const pass = String(req.body?.pass || "");
  const grade = Math.min(8, Math.max(5, Number(req.body?.grade) || 5));

  if (name.length < 2 || name.length > 16) {
    return res.status(400).json({ error: "Takma ad 2-16 karakter olmalı." });
  }
  if (pass.length < 4) {
    return res.status(400).json({ error: "Şifre en az 4 karakter olmalı." });
  }

  const exists = db.prepare("SELECT id FROM users WHERE LOWER(name) = LOWER(?)").get(name);
  if (exists) {
    return res.status(409).json({ error: "Bu takma ad zaten alınmış." });
  }

  const isFirst = db.prepare("SELECT COUNT(*) AS c FROM users").get().c === 0;
  const role = isFirst ? "admin" : "user";
  const d = today();

  const info = db.prepare(`
    INSERT INTO users (name, pass_hash, role, grade, last_login, last_gift)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(name, hashPass(pass), role, grade, d, d);

  req.session.userId = Number(info.lastInsertRowid);
  const created = db.prepare("SELECT * FROM users WHERE id = ?").get(req.session.userId);
  res.json(buildUserPayload(created, 0));
});

app.post("/api/login", (req, res) => {
  const name = String(req.body?.name || "").trim();
  const pass = String(req.body?.pass || "");
  const u = db.prepare("SELECT * FROM users WHERE LOWER(name) = LOWER(?)").get(name);

  if (!u || u.pass_hash !== hashPass(pass)) {
    return res.status(401).json({ error: "Takma ad veya şifre hatalı." });
  }

  const d = today();
  let gift = 0;
  let streak = u.day_streak;
  if (u.last_login !== d) {
    streak = u.last_login ? streak + 1 : 1;
    if (u.last_gift !== d) {
      gift = 15;
      db.prepare("UPDATE users SET coins = coins + ?, day_streak = ?, last_login = ?, last_gift = ? WHERE id = ?")
        .run(gift, streak, d, d, u.id);
    } else {
      db.prepare("UPDATE users SET day_streak = ?, last_login = ? WHERE id = ?")
        .run(streak, d, u.id);
    }
  }

  req.session.userId = u.id;
  const updated = db.prepare("SELECT * FROM users WHERE id = ?").get(u.id);
  res.json(buildUserPayload(updated, gift));
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.post("/api/me", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;
  res.json(buildUserPayload(u, 0));
});

app.post("/api/start", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;

  const mode = String(req.body?.mode || "classic");
  const topic = req.body?.topic ? String(req.body.topic) : null;
  const qs = pickQuestionsForGame(u, mode, topic);
  const id = crypto.randomUUID();

  const game = {
    id,
    userId: u.id,
    mode,
    topic,
    qs,
    idx: 0,
    correct: 0,
    wrong: 0,
    streak: 0,
    points: 0,
    lives: mode === "boss" ? 3 : null,
    deadline: mode === "time" ? Date.now() + 60_000 : null,
    finished: false
  };
  games.set(id, game);
  res.json({ id });
});

app.post("/api/next", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;

  const g = games.get(String(req.body?.id || ""));
  if (!g || g.userId !== u.id) {
    return res.status(404).json({ error: "Oyun bulunamadı." });
  }

  const timeExpired = g.deadline !== null && Date.now() >= g.deadline;
  const noLives = g.lives !== null && g.lives <= 0;
  const noQuestions = g.idx >= g.qs.length;

  if (g.finished || timeExpired || noLives || noQuestions) {
    if (!g.finished) {
      g.finished = true;
      if (g.mode === "classic" && g.topic) {
        const prev = db.prepare("SELECT best FROM progress WHERE user_id = ? AND topic_id = ?").get(u.id, g.topic)?.best || 0;
        if (g.correct > prev) {
          db.prepare("INSERT INTO progress (user_id, topic_id, best) VALUES (?, ?, ?) ON CONFLICT(user_id, topic_id) DO UPDATE SET best = excluded.best")
            .run(u.id, g.topic, g.correct);
        }
      }
      let bonus = 0;
      if (g.mode === "daily" && u.daily_done !== today()) {
        bonus = 30;
        db.prepare("UPDATE users SET coins = coins + ?, daily_done = ? WHERE id = ?").run(bonus, today(), u.id);
      } else if (g.mode === "boss" && !noLives) {
        bonus = 40;
        db.prepare("UPDATE users SET coins = coins + ? WHERE id = ?").run(bonus, u.id);
      }
      g.bonus = bonus;
    }

    const win = g.mode === "boss" ? !noLives : null;
    return res.json({
      done: true,
      win,
      correct: g.correct,
      wrong: g.wrong,
      points: g.points,
      bonus: g.bonus || 0
    });
  }

  const q = g.qs[g.idx];
  const opts = parseJson(q.options, []);
  const shownOpts = q.type === "order" ? [...opts].sort(() => Math.random() - 0.5) : opts;

  res.json({
    done: false,
    n: g.idx + 1,
    total: (g.mode === "endless" || g.mode === "time") ? null : g.qs.length,
    left: g.deadline !== null ? Math.max(0, Math.ceil((g.deadline - Date.now()) / 1000)) : null,
    lives: g.lives,
    level: Number(q.level) || 1,
    type: q.type,
    text: q.text,
    options: shownOpts
  });
});

app.post("/api/answer", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;

  const g = games.get(String(req.body?.id || ""));
  if (!g || g.userId !== u.id || g.finished || g.idx >= g.qs.length) {
    return res.status(400).json({ error: "Aktif soru bulunamadı." });
  }

  const q = g.qs[g.idx];
  g.idx += 1;

  const given = String(req.body?.answer ?? "").trim();
  const expected = String(q.answer ?? "").trim();
  const ok = given.toLocaleLowerCase("tr") === expected.toLocaleLowerCase("tr");

  const oldLevel = levelFromXp(u.xp);
  let pts = 0;

  if (ok) {
    g.correct += 1;
    g.streak += 1;
    pts = (Number(q.level) || 1) * 10 + Math.min(20, (g.streak - 1) * 3);
    g.points += pts;
    const coinGain = Math.max(2, Math.floor(pts / 5));
    db.prepare("UPDATE users SET xp = xp + ?, coins = coins + ? WHERE id = ?").run(pts, coinGain, u.id);
    db.prepare("DELETE FROM mistakes WHERE user_id = ? AND question_id = ?").run(u.id, q.id);
  } else {
    g.wrong += 1;
    g.streak = 0;
    if (g.lives !== null) g.lives = Math.max(0, g.lives - 1);
    if (g.mode === "endless") g.finished = true;
    db.prepare("INSERT OR IGNORE INTO mistakes (user_id, question_id) VALUES (?, ?)").run(u.id, q.id);
  }

  db.prepare("INSERT INTO attempts (user_id, question_id, topic_id, ok, pts, day) VALUES (?, ?, ?, ?, ?, ?)")
    .run(u.id, q.id, q.topic_id, ok ? 1 : 0, pts, today());

  const fresh = db.prepare("SELECT * FROM users WHERE id = ?").get(u.id);
  const newLevel = levelFromXp(fresh.xp);

  res.json({
    ok,
    answer: expected,
    explain: q.explain || "",
    pts,
    streak: g.streak,
    levelUp: newLevel > oldLevel ? newLevel : null
  });
});

app.post("/api/board", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;

  const period = String(req.body?.period || "week");
  const mine = Boolean(req.body?.mine);
  const daysBack = period === "month" ? 30 : period === "all" ? 3650 : 7;
  const cutoff = new Date(Date.now() - daysBack * 86400_000).toISOString().slice(0, 10);

  const sql = `
    SELECT u.name, u.avatar, u.grade, COALESCE(SUM(a.pts), 0) AS p
    FROM users u
    LEFT JOIN attempts a ON a.user_id = u.id AND a.day >= ?
    ${mine ? "WHERE u.grade = ?" : ""}
    GROUP BY u.id
    ORDER BY p DESC, u.xp DESC
    LIMIT 20
  `;
  const rows = mine
    ? db.prepare(sql).all(cutoff, u.grade)
    : db.prepare(sql).all(cutoff);

  res.json(rows.filter((r) => period === "all" || r.p > 0 || rows.length <= 5));
});

app.post("/api/stats", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;

  const total = db.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(ok), 0) AS ok FROM attempts WHERE user_id = ?").get(u.id);

  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(Date.now() - i * 86400_000).toISOString().slice(0, 10);
    const c = db.prepare("SELECT COUNT(*) AS n FROM attempts WHERE user_id = ? AND day = ?").get(u.id, d).n;
    days.push({ d, n: c });
  }

  const topics = db.prepare(`
    SELECT t.name, COUNT(*) AS n, COALESCE(SUM(a.ok), 0) AS ok
    FROM attempts a
    JOIN topics t ON t.id = a.topic_id
    WHERE a.user_id = ?
    GROUP BY t.id
    HAVING n > 0
    ORDER BY (CAST(ok AS REAL) / n) ASC
  `).all(u.id);

  res.json({ total, days, topics });
});

app.post("/api/shop", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;

  const item = String(req.body?.item || "");
  const owned = parseJson(u.owned, ["🦊"]);

  if (item === "🦊" || owned.includes(item)) {
    db.prepare("UPDATE users SET avatar = ? WHERE id = ?").run(item, u.id);
    return res.json({ ok: true });
  }

  const price = SHOP[item];
  if (!price) return res.status(400).json({ error: "Geçersiz ürün." });
  if (u.coins < price) return res.status(400).json({ error: "Yeterli altının yok." });

  owned.push(item);
  db.prepare("UPDATE users SET coins = coins - ?, owned = ?, avatar = ? WHERE id = ?")
    .run(price, JSON.stringify(owned), item, u.id);
  res.json({ ok: true });
});

app.post("/api/grade", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;
  const grade = Math.min(8, Math.max(5, Number(req.body?.grade) || 5));
  db.prepare("UPDATE users SET grade = ? WHERE id = ?").run(grade, u.id);
  res.json({ ok: true });
});

app.post("/api/remove", (req, res) => {
  const u = getAuthedUser(req, res);
  if (!u) return;
  const pass = String(req.body?.pass || "");
  if (u.pass_hash !== hashPass(pass)) {
    return res.status(401).json({ error: "Şifre yanlış." });
  }
  db.prepare("DELETE FROM attempts WHERE user_id = ?").run(u.id);
  db.prepare("DELETE FROM progress WHERE user_id = ?").run(u.id);
  db.prepare("DELETE FROM mistakes WHERE user_id = ?").run(u.id);
  db.prepare("DELETE FROM users WHERE id = ?").run(u.id);
  req.session.destroy(() => res.json({ ok: true }));
});

function requireAdmin(req, res) {
  const u = getAuthedUser(req, res);
  if (!u) return null;
  if (u.role !== "admin") {
    res.status(403).json({ error: "Bu işlem için yönetici yetkisi gerekli." });
    return null;
  }
  return u;
}

app.post("/api/a_list", (req, res) => {
  if (!requireAdmin(req, res)) return;
  const topics = db.prepare("SELECT * FROM topics ORDER BY rowid ASC").all();
  const topic = req.body?.topic ? String(req.body.topic) : topics[0]?.id;
  const questionsList = topic
    ? db.prepare("SELECT * FROM questions WHERE topic_id = ? ORDER BY id DESC").all(topic)
    : db.prepare("SELECT * FROM questions ORDER BY id DESC").all();
  const users = db.prepare("SELECT id, name, grade, xp, role FROM users ORDER BY xp DESC").all();
  res.json({ topics, questions: questionsList, users });
});

app.post("/api/a_save", (req, res) => {
  if (!requireAdmin(req, res)) return;
  const { id, topic, type, level, text, options, answer, explain } = req.body || {};
  if (!topic || !text || !answer) {
    return res.status(400).json({ error: "Konu, soru metni ve cevap zorunlu." });
  }
  const optsJson = JSON.stringify(Array.isArray(options) ? options : []);
  if (id) {
    db.prepare("UPDATE questions SET topic_id = ?, type = ?, level = ?, text = ?, options = ?, answer = ?, explain = ? WHERE id = ?")
      .run(topic, type || "mc", Number(level) || 1, text, optsJson, answer, explain || "", Number(id));
  } else {
    db.prepare("INSERT INTO questions (topic_id, type, level, text, options, answer, explain) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(topic, type || "mc", Number(level) || 1, text, optsJson, answer, explain || "");
  }
  res.json({ ok: true });
});

app.post("/api/a_del", (req, res) => {
  if (!requireAdmin(req, res)) return;
  db.prepare("DELETE FROM questions WHERE id = ?").run(Number(req.body?.id));
  res.json({ ok: true });
});

app.post("/api/a_topic", (req, res) => {
  if (!requireAdmin(req, res)) return;
  const { id, subject, name, theme, grade } = req.body || {};
  if (!id || !name) {
    return res.status(400).json({ error: "Konu kodu ve adı zorunlu." });
  }
  db.prepare("INSERT OR REPLACE INTO topics (id, subject, name, theme, grade) VALUES (?, ?, ?, ?, ?)")
    .run(String(id), String(subject || "Genel"), String(name), String(theme || "Ünite"), Number(grade) || 5);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Bilgi Adası hazır: http://localhost:${PORT}`);
});