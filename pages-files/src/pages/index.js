import { useState, useRef } from "react";
import { TASKS } from "../data/tasks";
import { CP_PROFILES, USER_PROFILE, SKILL_RADAR_DATA, EXPERIENCE, EDUCATION, ACHIEVEMENTS, LEADERBOARD } from "../data/profile";
import { FAQS, REVIEWS, STATS } from "../data/landing";

function Icon({ d, size }) {
  const s = size || 17;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function SectionDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "48px 0", opacity: 0.4 }}>
      <div style={{ width: 40, height: 1, background: "linear-gradient(90deg,transparent,#525252)" }} />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="4" width="12" height="12" rx="3" stroke="#6366f1" strokeWidth="1.5" opacity="0.6" />
        <rect x="7" y="7" width="6" height="6" rx="1.5" fill="#6366f1" opacity="0.3" />
      </svg>
      <div style={{ width: 40, height: 1, background: "linear-gradient(90deg,#525252,transparent)" }} />
    </div>
  );
}

function SkillRadar() {
  const skills = SKILL_RADAR_DATA;
  const s = 180, cx = s / 2, cy = s / 2, r = 65;
  const n = skills.length;
  const step = (2 * Math.PI) / n;
  const pts = skills.map((sk, i) => {
    const a = i * step - Math.PI / 2;
    const val = sk.value / 100;
    return {
      x: cx + r * val * Math.cos(a), y: cy + r * val * Math.sin(a),
      lx: cx + (r + 16) * Math.cos(a), ly: cy + (r + 16) * Math.sin(a),
      label: sk.name,
    };
  });
  const gridLevels = [0.25, 0.5, 0.75, 1];
  return (
    <svg viewBox={"0 0 " + s + " " + s} style={{ width: "100%", maxWidth: 180 }}>
      {gridLevels.map((l, i) => {
        const points = skills.map((_, j) => {
          const a = j * step - Math.PI / 2;
          return (cx + r * l * Math.cos(a)) + "," + (cy + r * l * Math.sin(a));
        }).join(" ");
        return <polygon key={i} points={points} fill="none" stroke="rgba(255,255,255,.04)" strokeWidth="1" />;
      })}
      {skills.map((_, i) => {
        const a = i * step - Math.PI / 2;
        return (
          <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(a)} y2={cy + r * Math.sin(a)} stroke="rgba(255,255,255,.04)" strokeWidth="1" />
        );
      })}
      <defs>
        <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <polygon points={pts.map((p) => p.x + "," + p.y).join(" ")} fill="url(#rg)" stroke="#6366f1" strokeWidth="1.5" opacity="0.9" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="2.5" fill="#818cf8" />
          <text x={p.lx} y={p.ly} fill="#71717a" fontSize="6.5" textAnchor="middle" dominantBaseline="middle">{p.label}</text>
        </g>
      ))}
    </svg>
  );
}

function ContribGrid() {
  const dataRef = useRef(null);
  if (!dataRef.current) {
    dataRef.current = Array.from({ length: 16 * 7 }, () => Math.random());
  }
  const data = dataRef.current;
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {Array.from({ length: 16 }).map((_, w) => (
        <div key={w} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Array.from({ length: 7 }).map((_, dd) => {
            const v = data[w * 7 + dd];
            const o = v < 0.3 ? 0.03 : v < 0.55 ? 0.15 : v < 0.8 ? 0.35 : 0.7;
            return (
              <div key={dd} style={{ width: 9, height: 9, borderRadius: 2, background: "rgba(99,102,241," + o + ")" }} />
            );
          })}
        </div>
      ))}
    </div>
  );
}

function getDiffColor(d) {
  if (d === "Easy") return "#34d399";
  if (d === "Medium") return "#fbbf24";
  return "#f87171";
}
function getDiffBg(d) {
  if (d === "Easy") return "rgba(52,211,153,.1)";
  if (d === "Medium") return "rgba(251,191,36,.1)";
  return "rgba(248,113,113,.1)";
}

export default function Home() {
  const [view, setView] = useState("landing");
  const [appTab, setAppTab] = useState("tasks");
  const [profileTab, setProfileTab] = useState("overview");
  const [diffFilter, setDiffFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [applied, setApplied] = useState({});
  const [saved, setSaved] = useState({});
  const [openFaq, setOpenFaq] = useState(null);
  const [notif, setNotif] = useState(null);

  const toast = (m) => { setNotif(m); setTimeout(() => setNotif(null), 2500); };

  const toggleApply = (id, e) => {
    if (e) e.stopPropagation();
    setApplied((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id]; else next[id] = true;
      toast(next[id] ? "Заявка отправлена!" : "Заявка отменена");
      return next;
    });
  };

  const toggleSave = (id, e) => {
    if (e) e.stopPropagation();
    setSaved((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id]; else next[id] = true;
      toast(next[id] ? "Сохранено" : "Убрано");
      return next;
    });
  };

  const filtered = TASKS.filter((t) => {
    if (diffFilter !== "All" && t.difficulty !== diffFilter) return false;
    if (typeFilter !== "All" && t.type !== typeFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.tech.some((te) => te.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  const NotifBar = () => {
    if (!notif) return null;
    return (
      <div className="notif">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        {notif}
      </div>
    );
  };

  /* ═══ LANDING ═══ */
  if (view === "landing") {
    return (
      <div>
        <style>{STYLES}</style>
        <nav className="nav">
          <div className="nav-inner">
            <div className="nav-logo" onClick={() => setView("landing")}>
              <div className="logo-mark">dp</div>DevPath
            </div>
            <div className="nav-links">
              <button className="nav-link" onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>О нас</button>
              <button className="nav-link" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>Возможности</button>
              <button className="nav-link" onClick={() => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })}>Отзывы</button>
              <button className="nav-link" onClick={() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })}>FAQ</button>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-outline" onClick={() => setView("app")}>Войти</button>
              <button className="btn-cta" onClick={() => setView("app")}>Начать бесплатно</button>
            </div>
          </div>
        </nav>

        <section className="hero" id="about">
          <div className="hero-glow" />
          <div className="container" style={{ position: "relative" }}>
            <h1><span className="grad-text">Реальный опыт</span><br />вместо замкнутого круга</h1>
            <p className="hero-sub">Для работы нужен опыт. Для опыта — работа. DevPath разрывает этот круг, давая IT-студентам задачи от реальных компаний Казахстана.</p>
            <div className="hero-actions">
              <button className="btn-cta" onClick={() => setView("app")} style={{ padding: "11px 28px", fontSize: 14 }}>Начать бесплатно</button>
              <button className="btn-outline" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })} style={{ padding: "11px 28px", fontSize: 14 }}>Узнать больше</button>
            </div>
            <div className="hero-tag">Открытая платформа · Бесплатно для разработчиков</div>
          </div>
        </section>

        <div className="container">
          <div className="stats-bar">
            {STATS.map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div className="stat-num grad-accent">{s.number}</div>
                <div className="stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <SectionDivider />

        <section className="section" id="features">
          <div className="container">
            <div className="section-eyebrow"><Icon d="M13 2L3 14h9l-1 8 10-12h-9l1-8" size={16} />Возможности</div>
            <div className="section-title"><span className="grad-text">Всё для старта карьеры</span></div>
            <div className="section-desc">Задачи от компаний, профиль-портфолио, аналитика роста.</div>
            <div className="bento">
              <div className="bento-card span2">
                <div className="bento-icon"><Icon d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></div>
                <div className="bento-title">Задачи от реальных компаний</div>
                <div className="bento-desc">Kaspi.kz, Kolesa Group, DAR, Halyk Bank — задачи основаны на реальных потребностях.</div>
                <div style={{ display: "flex", gap: 6, marginTop: 16, flexWrap: "wrap" }}>
                  {["Node.js", "React", "Go", "Python", "Flutter", "TypeScript"].map((t) => (<span key={t} className="tech">{t}</span>))}
                </div>
              </div>
              <div className="bento-card spanrow">
                <div className="bento-icon"><Icon d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /></div>
                <div className="bento-title">Профиль как портфолио</div>
                <div className="bento-desc">Привяжите LeetCode, Codeforces и AtCoder.</div>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                  {CP_PROFILES.map((c) => (
                    <div key={c.platform} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.04)" }}>
                      <div style={{ width: 28, height: 28, borderRadius: 6, background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#fff" }}>{c.icon}</div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{c.platform}</div>
                        <div style={{ fontSize: 10, color: "#52525b" }}>Rating {c.rating}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bento-card">
                <div className="bento-icon"><Icon d="M13 2L3 14h9l-1 8 10-12h-9l1-8" /></div>
                <div className="bento-title">XP и уровни</div>
                <div className="bento-desc">За каждую задачу начисляются XP.</div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>Уровень {USER_PROFILE.level}</span>
                    <span style={{ fontSize: 11, color: "#3f3f46", fontFamily: "'JetBrains Mono', monospace" }}>{USER_PROFILE.xp} / {USER_PROFILE.nextLevelXp}</span>
                  </div>
                  <div className="xp-bar"><div className="xp-fill" style={{ width: Math.round(USER_PROFILE.xp / USER_PROFILE.nextLevelXp * 100) + "%" }} /></div>
                </div>
              </div>
              <div className="bento-card">
                <div className="bento-icon"><Icon d="M12 20V10M18 20V4M6 20v-4" /></div>
                <div className="bento-title">Рейтинг и аналитика</div>
                <div className="bento-desc">Соревнуйтесь с другими, отслеживайте прогресс.</div>
                <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}><SkillRadar /></div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        <section className="section" style={{ padding: "40px 0" }}>
          <div className="container" style={{ maxWidth: 680, textAlign: "center" }}>
            <p style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.5 }}>
              <span style={{ color: "#52525b" }}>Большинство студентов тратят годы на теорию. </span>
              <span className="grad-text">DevPath даёт практику, которая заменяет стажировку — </span>
              <span className="grad-accent">задачи от компаний, верифицированный опыт, готовое портфолио.</span>
            </p>
          </div>
        </section>

        <SectionDivider />

        <section className="section" id="reviews">
          <div className="container">
            <div className="section-eyebrow"><Icon d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" size={16} />Отзывы</div>
            <div className="section-title"><span className="grad-text">Что говорят наши разработчики</span></div>
            <div className="section-desc">Истории тех, кто разорвал замкнутый круг.</div>
            <div className="reviews-grid">
              {REVIEWS.map((r, i) => (
                <div key={i} className="card review-card">
                  <div className="review-text">&ldquo;{r.text}&rdquo;</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="s-av">{r.avatar}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontSize: 11, color: "#52525b" }}>{r.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        <section className="section" id="faq">
          <div className="container" style={{ maxWidth: 680 }}>
            <div className="section-eyebrow"><Icon d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" size={16} />FAQ</div>
            <div className="section-title"><span className="grad-text">Частые вопросы</span></div>
            <div className="section-desc">Всё что нужно знать перед стартом.</div>
            {FAQS.map((f, i) => (
              <div key={i} className="faq-item" style={openFaq === i ? { borderColor: "rgba(99,102,241,.2)" } : {}}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {f.q}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525b" strokeWidth="2" style={{ transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform .2s", flexShrink: 0 }}>
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
                {openFaq === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        <section className="section" style={{ textAlign: "center", padding: "60px 0 100px" }}>
          <div className="container">
            <div className="section-title" style={{ marginBottom: 16 }}><span className="grad-text">Начните набирать опыт</span><br />прямо сейчас</div>
            <p style={{ fontSize: 15, color: "#52525b", marginBottom: 32, maxWidth: 400, margin: "0 auto 32px" }}>Зарегистрируйтесь и получите первую задачу за 5 минут.</p>
            <button className="btn-cta" onClick={() => setView("app")} style={{ padding: "12px 32px", fontSize: 15 }}>Создать аккаунт бесплатно</button>
          </div>
        </section>

        <footer className="footer">
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}>
              <div className="logo-mark" style={{ width: 24, height: 24, fontSize: 9, borderRadius: 6 }}>dp</div>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#a1a1aa" }}>DevPath</span>
            </div>
            <div style={{ fontSize: 12, color: "#3f3f46" }}>2026 DevPath. Платформа для развития IT-карьеры.</div>
          </div>
        </footer>
        <NotifBar />
      </div>
    );
  }

  /* ═══ APP ═══ */
  const sideItems = [
    { id: "tasks", label: "Задачи", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
    { id: "profile", label: "Профиль", icon: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 3a4 4 0 100 8 4 4 0 000-8" },
    { id: "progress", label: "Прогресс", icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8" },
    { id: "leaderboard", label: "Рейтинг", icon: "M12 20V10M18 20V4M6 20v-4" },
  ];

  return (
    <div>
      <style>{STYLES}</style>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <aside className="sidebar">
          <div style={{ padding: "0 16px 16px", display: "flex", alignItems: "center", gap: 9, borderBottom: "1px solid rgba(255,255,255,.04)", marginBottom: 6 }}>
            <div className="logo-mark" style={{ width: 28, height: 28, fontSize: 10, borderRadius: 7 }}>dp</div>
            <div>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#fafafa" }}>DevPath</span>
              <span style={{ display: "block", fontSize: 9.5, color: "#3f3f46", marginTop: -1 }}>Experience Platform</span>
            </div>
          </div>
          <div style={{ padding: "10px 10px 4px" }}>
            <div style={{ fontSize: 9.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".9px", color: "#3f3f46", padding: "0 8px", marginBottom: 4 }}>Платформа</div>
            {sideItems.map((it) => (
              <button key={it.id} className={"s-item" + (appTab === it.id ? " active" : "")} onClick={() => { setAppTab(it.id); setSelectedTask(null); }}>
                <Icon d={it.icon} />{it.label}
              </button>
            ))}
          </div>
          <div style={{ padding: "10px 10px 4px", marginTop: 8 }}>
            <div style={{ fontSize: 9.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".9px", color: "#3f3f46", padding: "0 8px", marginBottom: 4 }}>Другое</div>
            <button className="s-item" onClick={() => setView("landing")}>
              <Icon d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />На главную
            </button>
          </div>
          <div style={{ marginTop: "auto", padding: 10, borderTop: "1px solid rgba(255,255,255,.04)" }}>
            <button style={{ display: "flex", alignItems: "center", gap: 9, padding: 8, borderRadius: 9, cursor: "pointer", border: "none", background: "none", width: "100%", textAlign: "left" }} onClick={() => { setAppTab("profile"); setSelectedTask(null); }}>
              <div className="s-av">{USER_PROFILE.initials}</div>
              <div style={{ overflow: "hidden" }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: "#e4e4e7" }}>{USER_PROFILE.name}</div>
                <div style={{ fontSize: 10.5, color: "#3f3f46" }}>{USER_PROFILE.xp} XP · Lvl {USER_PROFILE.level}</div>
              </div>
            </button>
          </div>
        </aside>

        <main className="app-main">
          <div className="app-topbar">
            <span style={{ fontSize: 13.5, fontWeight: 600 }}>{(sideItems.find((s) => s.id === appTab) || {}).label}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {appTab === "tasks" && (
                <div className="search-box">
                  <Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" size={14} />
                  <input placeholder="Поиск задач..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: 28, maxWidth: 1100 }}>

            {/* TASKS */}
            {appTab === "tasks" && !selectedTask && (
              <div>
                <div className="grid-4" style={{ marginBottom: 24 }}>
                  {[{ v: "48", l: "Доступно" }, { v: String(USER_PROFILE.tasksCompleted), l: "Выполнено" }, { v: USER_PROFILE.xp.toLocaleString(), l: "Всего XP" }, { v: USER_PROFILE.successRate + "%", l: "Успешность" }].map((s, i) => (
                    <div key={i} className="card" style={{ padding: 18 }}>
                      <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -1, fontFamily: "'JetBrains Mono', monospace" }} className="grad-text">{s.v}</div>
                      <div style={{ fontSize: 11.5, color: "#3f3f46", marginTop: 2 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {["All", "Easy", "Medium", "Hard"].map((d) => (
                      <button key={d} className={"btn btn-ghost btn-sm" + (diffFilter === d ? " active" : "")} onClick={() => setDiffFilter(d)}>{d === "All" ? "Все" : d}</button>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {["All", "Backend", "Frontend", "Mobile", "Data"].map((t) => (
                      <button key={t} className={"btn btn-ghost btn-sm" + (typeFilter === t ? " active" : "")} onClick={() => setTypeFilter(t)}>{t === "All" ? "Все типы" : t}</button>
                    ))}
                  </div>
                </div>
                <div className="task-grid">
                  {filtered.map((task) => (
                    <div key={task.id} className="card task-card" onClick={() => setSelectedTask(task)}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                            <span className="badge" style={{ background: getDiffBg(task.difficulty), color: getDiffColor(task.difficulty) }}>{task.difficulty}</span>
                            <span style={{ fontSize: 10.5, color: "#3f3f46" }}>{task.type}</span>
                          </div>
                          <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.4 }}>{task.title}</div>
                        </div>
                        <button className="btn btn-ghost btn-sm" style={{ padding: 6 }} onClick={(e) => toggleSave(task.id, e)}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill={saved[task.id] ? "#6366f1" : "none"} stroke={saved[task.id] ? "#6366f1" : "currentColor"} strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" /></svg>
                        </button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 11.5, color: "#52525b" }}>
                        <span>{task.company}</span><span>{task.applicants} откликов</span><span>{task.deadline}</span>
                      </div>
                      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                        {task.tech.map((t) => (<span key={t} className="tech">{t}</span>))}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,.04)" }}>
                        <span className="xp">+{task.xp} XP</span>
                        <button className={"btn btn-sm " + (applied[task.id] ? "btn-ghost" : "btn-primary")} onClick={(e) => toggleApply(task.id, e)}>
                          {applied[task.id] ? "Отменить" : "Откликнуться"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TASK MODAL */}
            {selectedTask && appTab === "tasks" && (
              <div className="modal-overlay" onClick={() => setSelectedTask(null)}>
                <div className="modal" onClick={(e) => e.stopPropagation()}>
                  <div style={{ padding: "24px 24px 0" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ display: "flex", gap: 7, marginBottom: 8 }}>
                          <span className="badge" style={{ background: getDiffBg(selectedTask.difficulty), color: getDiffColor(selectedTask.difficulty) }}>{selectedTask.difficulty}</span>
                          <span className="badge" style={{ background: "rgba(255,255,255,.04)", color: "#71717a" }}>{selectedTask.type}</span>
                        </div>
                        <h2 style={{ fontSize: 19, fontWeight: 700 }}>{selectedTask.title}</h2>
                        <p style={{ fontSize: 12.5, color: "#52525b", marginTop: 3 }}>{selectedTask.company}</p>
                      </div>
                      <button className="btn btn-ghost btn-sm" style={{ padding: 6 }} onClick={() => setSelectedTask(null)}><Icon d="M6 18L18 6M6 6l12 12" size={16} /></button>
                    </div>
                  </div>
                  <div style={{ padding: "20px 24px 24px" }}>
                    <p style={{ fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.7, marginBottom: 18 }}>{selectedTask.desc}</p>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 18 }}>
                      {selectedTask.tech.map((t) => (<span key={t} className="tech">{t}</span>))}
                    </div>
                    <div className="grid-3" style={{ marginBottom: 18 }}>
                      {[{ v: "+" + selectedTask.xp, l: "XP" }, { v: selectedTask.applicants, l: "Откликов" }, { v: selectedTask.deadline, l: "Дедлайн" }].map((s, i) => (
                        <div key={i} className="card" style={{ padding: 14, textAlign: "center" }}>
                          <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "'JetBrains Mono',monospace" }} className="grad-text">{s.v}</div>
                          <div style={{ fontSize: 10.5, color: "#3f3f46", marginTop: 2 }}>{s.l}</div>
                        </div>
                      ))}
                    </div>
                    <button className={"btn " + (applied[selectedTask.id] ? "btn-ghost" : "btn-primary")} style={{ width: "100%" }} onClick={() => toggleApply(selectedTask.id)}>
                      {applied[selectedTask.id] ? "Отменить заявку" : "Откликнуться на задачу"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* PROFILE */}
            {appTab === "profile" && (
              <div>
                <div className="card">
                  <div style={{ padding: 28, display: "flex", gap: 24, alignItems: "flex-start" }}>
                    <div style={{ width: 76, height: 76, borderRadius: 16, background: "linear-gradient(135deg,#6366f1,#c084fc)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 26, color: "#fff", flexShrink: 0 }}>{USER_PROFILE.initials}</div>
                    <div style={{ flex: 1 }}>
                      <h1 style={{ fontSize: 22, fontWeight: 800 }}>{USER_PROFILE.name}</h1>
                      <div style={{ fontSize: 13, color: "#52525b", marginTop: 2 }}>{USER_PROFILE.role} · {USER_PROFILE.location}</div>
                      <div style={{ fontSize: 13.5, color: "#a1a1aa", marginTop: 10, lineHeight: 1.55, maxWidth: 480 }}>{USER_PROFILE.bio}</div>
                      <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                        <button className="btn btn-primary btn-sm" onClick={() => toast("Резюме скачивается...")}>Скачать резюме</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => toast("Ссылка скопирована!")}>Поделиться</button>
                      </div>
                    </div>
                  </div>
                  <div className="tab-bar">
                    {["overview", "resume", "activity"].map((t) => (
                      <button key={t} className={"tab" + (profileTab === t ? " active" : "")} onClick={() => setProfileTab(t)}>
                        {t === "overview" ? "Обзор" : t === "resume" ? "Резюме" : "Активность"}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ padding: "24px 0" }}>
                  {profileTab === "overview" && (
                    <div className="grid-2">
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 10 }}>Competitive Programming</div>
                        {CP_PROFILES.map((c) => (
                          <div key={c.platform} className="card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
                            <div style={{ width: 40, height: 40, borderRadius: 10, background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 12, color: "#fff", flexShrink: 0 }}>{c.icon}</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span style={{ fontWeight: 600, fontSize: 13 }}>{c.platform}</span>
                                <span className="badge" style={{ background: "rgba(99,102,241,.08)", color: "#a5b4fc", fontSize: 10.5 }}>{c.rank}</span>
                              </div>
                              <div style={{ fontSize: 11, color: "#3f3f46", marginTop: 2, fontFamily: "'JetBrains Mono',monospace" }}>@{c.handle}</div>
                              <div style={{ display: "flex", gap: 18, marginTop: 5, fontSize: 11, color: "#52525b" }}>
                                <span>Rating: <b style={{ color: "#a1a1aa" }}>{c.rating}</b></span>
                                <span>Solved: <b style={{ color: "#a1a1aa" }}>{c.solved}</b></span>
                              </div>
                            </div>
                          </div>
                        ))}
                        <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 20, marginBottom: 10 }}>Навыки</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                          {USER_PROFILE.skills.map((s) => (<span key={s} className="tech">{s}</span>))}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 10 }}>Радар навыков</div>
                        <div className="card" style={{ padding: 20, display: "flex", justifyContent: "center" }}><SkillRadar /></div>
                        <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 20, marginBottom: 10 }}>Активность</div>
                        <div className="card" style={{ padding: 14 }}><ContribGrid /></div>
                        <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 20, marginBottom: 10 }}>Прогресс</div>
                        <div className="card" style={{ padding: 14 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                            <span style={{ fontSize: 12, fontWeight: 600 }}>Уровень {USER_PROFILE.level}</span>
                            <span style={{ fontSize: 11, color: "#3f3f46", fontFamily: "'JetBrains Mono',monospace" }}>{USER_PROFILE.xp} / {USER_PROFILE.nextLevelXp} XP</span>
                          </div>
                          <div className="xp-bar"><div className="xp-fill" style={{ width: Math.round(USER_PROFILE.xp / USER_PROFILE.nextLevelXp * 100) + "%" }} /></div>
                        </div>
                      </div>
                    </div>
                  )}
                  {profileTab === "resume" && (
                    <div style={{ maxWidth: 640 }}>
                      <div style={{ marginBottom: 28 }}>
                        <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".7px", color: "#52525b", marginBottom: 10 }}>Опыт работы</h3>
                        {EXPERIENCE.map((e, i) => (
                          <div key={i} className="card" style={{ padding: "14px 16px", marginBottom: 6 }}>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <div><div style={{ fontSize: 14, fontWeight: 600 }}>{e.role}</div><div style={{ fontSize: 12, color: "#71717a", marginTop: 2 }}>{e.company}</div></div>
                              <span style={{ fontSize: 11, color: "#3f3f46", fontFamily: "'JetBrains Mono',monospace" }}>{e.period}</span>
                            </div>
                            <div style={{ fontSize: 12, color: "#52525b", marginTop: 6 }}>{e.desc}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginBottom: 28 }}>
                        <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".7px", color: "#52525b", marginBottom: 10 }}>Образование</h3>
                        {EDUCATION.map((e, i) => (
                          <div key={i} className="card" style={{ padding: "14px 16px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <div><div style={{ fontSize: 14, fontWeight: 600 }}>{e.degree}</div><div style={{ fontSize: 12, color: "#71717a", marginTop: 2 }}>{e.school}</div></div>
                              <span style={{ fontSize: 11, color: "#3f3f46", fontFamily: "'JetBrains Mono',monospace" }}>{e.period}</span>
                            </div>
                            <div style={{ fontSize: 12, color: "#52525b", marginTop: 6 }}>GPA: {e.gpa}</div>
                          </div>
                        ))}
                      </div>
                      <div>
                        <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".7px", color: "#52525b", marginBottom: 10 }}>Языки</h3>
                        <div className="card" style={{ padding: "14px 16px" }}>
                          <div style={{ display: "flex", gap: 20, fontSize: 13 }}>
                            {USER_PROFILE.languages.map((l) => (<span key={l.name}>{l.name} — <span style={{ color: "#52525b" }}>{l.level}</span></span>))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {profileTab === "activity" && (
                    <div style={{ maxWidth: 640 }}>
                      {[{ a: "Откликнулся", d: "REST API — Kolesa Group", t: "2ч", i: "→" }, { a: "Задача выполнена", d: "Auth сервис — DAR · +600 XP", t: "3д", i: "✓" }, { a: "LeetCode", d: "1847 (+23)", t: "5д", i: "↑" }, { a: "Задача выполнена", d: "React таблица — Kaspi.kz · +350 XP", t: "2н", i: "✓" }, { a: "Достижение", d: "«Серия из 5»", t: "2н", i: "★" }].map((a, i) => (
                        <div key={i} style={{ display: "flex", gap: 12, padding: "13px 0", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                          <div style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.05)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>{a.i}</div>
                          <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600 }}>{a.a}</div><div style={{ fontSize: 12, color: "#52525b", marginTop: 2 }}>{a.d}</div></div>
                          <span style={{ fontSize: 10.5, color: "#3f3f46", fontFamily: "'JetBrains Mono',monospace" }}>{a.t}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PROGRESS */}
            {appTab === "progress" && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Прогресс</h2>
                <div className="grid-3" style={{ marginBottom: 28 }}>
                  {SKILL_RADAR_DATA.map((s) => (
                    <div key={s.name} className="card" style={{ padding: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                        <span style={{ fontSize: 12.5, fontWeight: 600 }}>{s.name}</span>
                        <span style={{ fontSize: 11, color: "#3f3f46", fontFamily: "'JetBrains Mono',monospace" }}>{s.value}%</span>
                      </div>
                      <div className="xp-bar"><div className="xp-fill" style={{ width: s.value + "%" }} /></div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Достижения</div>
                <div className="grid-4">
                  {ACHIEVEMENTS.map((a, i) => (
                    <div key={i} className="card" style={{ padding: 16, opacity: a.unlocked ? 1 : 0.35, textAlign: "center" }}>
                      <div style={{ fontSize: 26, marginBottom: 6 }}>{a.emoji}</div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 2 }}>{a.title}</div>
                      <div style={{ fontSize: 10.5, color: "#52525b" }}>{a.desc}</div>
                      {a.unlocked && <div style={{ fontSize: 9.5, color: "#34d399", marginTop: 6, fontWeight: 600 }}>Получено</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LEADERBOARD */}
            {appTab === "leaderboard" && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 24 }}>Рейтинг</h2>
                <div className="card" style={{ overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "48px 1fr 90px 70px 70px", padding: "11px 20px", borderBottom: "1px solid rgba(255,255,255,.04)", fontSize: 10.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".5px", color: "#3f3f46" }}>
                    <span>#</span><span>Разработчик</span><span>XP</span><span>Задач</span><span>Уровень</span>
                  </div>
                  {LEADERBOARD.map((u, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "48px 1fr 90px 70px 70px", padding: "13px 20px", borderBottom: "1px solid rgba(255,255,255,.04)", alignItems: "center", background: u.me ? "rgba(99,102,241,.04)" : "transparent" }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: i < 3 ? "#fafafa" : "#52525b", fontFamily: "'JetBrains Mono',monospace" }}>
                        {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                        <div className="s-av" style={{ width: 28, height: 28, fontSize: 10, background: u.me ? "linear-gradient(135deg,#6366f1,#c084fc)" : "#18181b" }}>{u.name.split(" ").map((w) => w[0]).join("")}</div>
                        <span style={{ fontSize: 13, fontWeight: u.me ? 700 : 500, color: u.me ? "#a5b4fc" : "#e4e4e7" }}>
                          {u.name}{u.me && <span style={{ fontSize: 9.5, color: "#6366f1", marginLeft: 4 }}>Вы</span>}
                        </span>
                      </div>
                      <span style={{ fontSize: 12.5, fontWeight: 600, fontFamily: "'JetBrains Mono',monospace", color: "#a1a1aa" }}>{u.xp}</span>
                      <span style={{ fontSize: 12.5, color: "#71717a" }}>{u.tasks}</span>
                      <span className="badge" style={{ background: "rgba(99,102,241,.06)", color: "#818cf8", fontSize: 10.5 }}>Lvl {u.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
      <NotifBar />
    </div>
  );
}

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { background: #050505; color: #e4e4e7; font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #27272a; border-radius: 10px; }
::selection { background: rgba(99,102,241,.3); }
.grad-text { background: linear-gradient(135deg, #f0f0f0, #a1a1aa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.grad-accent { background: linear-gradient(135deg, #818cf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
.nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 16px 0; background: rgba(5,5,5,.7); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,.04); }
.nav-inner { display: flex; align-items: center; justify-content: space-between; max-width: 1120px; margin: 0 auto; padding: 0 24px; }
.nav-logo { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 16px; color: #fafafa; cursor: pointer; }
.logo-mark { width: 32px; height: 32px; border-radius: 9px; background: linear-gradient(135deg, #6366f1, #8b5cf6); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; color: #fff; }
.nav-links { display: flex; align-items: center; gap: 6px; }
.nav-link { padding: 7px 14px; border-radius: 8px; font-size: 13px; font-weight: 500; color: #a1a1aa; cursor: pointer; border: none; background: none; font-family: inherit; transition: all .15s; }
.nav-link:hover { color: #e4e4e7; background: rgba(255,255,255,.04); }
.btn-cta { padding: 8px 20px; border-radius: 9px; font-size: 13px; font-weight: 600; color: #fff; background: linear-gradient(135deg, #6366f1, #7c3aed); border: none; cursor: pointer; font-family: inherit; transition: all .2s; box-shadow: 0 0 20px rgba(99,102,241,.15); }
.btn-cta:hover { transform: translateY(-1px); box-shadow: 0 4px 24px rgba(99,102,241,.3); }
.btn-outline { padding: 8px 20px; border-radius: 9px; font-size: 13px; font-weight: 600; color: #a1a1aa; background: none; border: 1px solid #27272a; cursor: pointer; font-family: inherit; transition: all .2s; }
.btn-outline:hover { border-color: #3f3f46; color: #e4e4e7; }
.hero { padding: 160px 0 100px; text-align: center; position: relative; overflow: hidden; }
.hero-glow { position: absolute; top: 50%; left: 50%; width: 600px; height: 600px; transform: translate(-50%, -60%); background: radial-gradient(circle, rgba(99,102,241,.08), transparent 70%); pointer-events: none; }
.hero h1 { font-size: 56px; font-weight: 900; letter-spacing: -2px; line-height: 1.05; margin-bottom: 20px; }
.hero-sub { font-size: 17px; color: #71717a; max-width: 520px; margin: 0 auto 36px; line-height: 1.6; }
.hero-actions { display: flex; gap: 12px; justify-content: center; }
.hero-tag { font-size: 12px; color: #52525b; margin-top: 14px; font-family: 'JetBrains Mono', monospace; }
.stats-bar { display: flex; justify-content: center; gap: 48px; padding: 40px 0; flex-wrap: wrap; }
.stat-num { font-size: 32px; font-weight: 900; letter-spacing: -1.5px; font-family: 'JetBrains Mono', monospace; }
.stat-lbl { font-size: 12px; color: #52525b; margin-top: 4px; font-weight: 500; }
.section { padding: 80px 0; }
.section-eyebrow { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; color: #6366f1; text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 16px; justify-content: center; }
.section-title { font-size: 38px; font-weight: 800; letter-spacing: -1.2px; text-align: center; margin-bottom: 12px; line-height: 1.15; }
.section-desc { font-size: 15px; color: #71717a; text-align: center; max-width: 480px; margin: 0 auto 48px; line-height: 1.6; }
.bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.bento-card { background: #0a0a0a; border: 1px solid rgba(255,255,255,.05); border-radius: 16px; padding: 28px; transition: all .3s; overflow: hidden; }
.bento-card:hover { border-color: rgba(255,255,255,.08); box-shadow: 0 8px 40px rgba(0,0,0,.4); }
.bento-card.span2 { grid-column: span 2; }
.bento-card.spanrow { grid-row: span 2; }
.bento-icon { width: 40px; height: 40px; border-radius: 10px; background: rgba(99,102,241,.08); border: 1px solid rgba(99,102,241,.12); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
.bento-title { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
.bento-desc { font-size: 13px; color: #71717a; line-height: 1.55; }
.card { background: #0a0a0a; border: 1px solid rgba(255,255,255,.05); border-radius: 14px; transition: all .25s; }
.card:hover { border-color: rgba(255,255,255,.08); }
.badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 100px; font-size: 11px; font-weight: 600; }
.tech { display: inline-flex; padding: 3px 9px; border-radius: 6px; font-size: 11px; font-weight: 500; background: rgba(255,255,255,.03); color: #71717a; border: 1px solid rgba(255,255,255,.05); }
.xp { font-size: 13px; font-weight: 700; font-family: 'JetBrains Mono', monospace; color: #818cf8; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 7px 16px; border-radius: 8px; font-size: 12.5px; font-weight: 600; cursor: pointer; border: none; font-family: inherit; transition: all .15s; }
.btn-primary { background: linear-gradient(135deg, #6366f1, #7c3aed); color: #fff; }
.btn-primary:hover { box-shadow: 0 4px 20px rgba(99,102,241,.25); transform: translateY(-1px); }
.btn-ghost { background: transparent; color: #71717a; border: 1px solid rgba(255,255,255,.06); }
.btn-ghost:hover { background: rgba(255,255,255,.03); color: #a1a1aa; }
.btn-ghost.active { background: rgba(99,102,241,.08); color: #a5b4fc; border-color: rgba(99,102,241,.2); }
.btn-sm { padding: 5px 12px; font-size: 11.5px; }
.search-box { display: flex; align-items: center; gap: 8px; background: #0a0a0a; border: 1px solid rgba(255,255,255,.06); border-radius: 9px; padding: 0 12px; }
.search-box:focus-within { border-color: rgba(99,102,241,.3); }
.search-box input { background: none; border: none; color: #e4e4e7; font-size: 13px; padding: 8px 0; width: 200px; font-family: inherit; outline: none; }
.search-box input::placeholder { color: #3f3f46; }
.task-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.task-card { padding: 22px; display: flex; flex-direction: column; gap: 12px; cursor: pointer; }
.task-card:hover { border-color: rgba(99,102,241,.15); box-shadow: 0 4px 30px rgba(0,0,0,.3); }
.reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.review-card { padding: 24px; }
.review-text { font-size: 13.5px; color: #a1a1aa; line-height: 1.6; margin-bottom: 16px; font-style: italic; }
.faq-item { border: 1px solid rgba(255,255,255,.05); border-radius: 12px; margin-bottom: 8px; overflow: hidden; background: #0a0a0a; }
.faq-q { padding: 18px 22px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-size: 14px; font-weight: 600; border: none; background: none; color: #e4e4e7; width: 100%; text-align: left; font-family: inherit; }
.faq-a { padding: 0 22px 18px; font-size: 13.5px; color: #71717a; line-height: 1.6; }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.65); backdrop-filter: blur(8px); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; }
.modal { background: #0c0c0c; border: 1px solid rgba(255,255,255,.06); border-radius: 18px; max-width: 600px; width: 100%; max-height: 85vh; overflow-y: auto; }
.xp-bar { height: 5px; background: rgba(255,255,255,.04); border-radius: 10px; overflow: hidden; }
.xp-fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #6366f1, #8b5cf6); }
.sidebar { width: 220px; border-right: 1px solid rgba(255,255,255,.04); padding: 18px 0; display: flex; flex-direction: column; position: fixed; top: 0; left: 0; height: 100vh; background: #050505; z-index: 100; }
.app-main { flex: 1; margin-left: 220px; min-height: 100vh; }
.app-topbar { border-bottom: 1px solid rgba(255,255,255,.04); padding: 13px 28px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; background: rgba(5,5,5,.8); backdrop-filter: blur(16px); z-index: 50; }
.s-item { display: flex; align-items: center; gap: 9px; padding: 7px 10px; border-radius: 8px; cursor: pointer; font-size: 13px; font-weight: 500; color: #52525b; border: none; background: none; width: 100%; text-align: left; font-family: inherit; transition: all .15s; }
.s-item:hover { background: rgba(255,255,255,.03); color: #a1a1aa; }
.s-item.active { background: rgba(99,102,241,.06); color: #a5b4fc; }
.s-av { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, #6366f1, #c084fc); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; color: #fff; flex-shrink: 0; }
.tab-bar { display: flex; border-bottom: 1px solid rgba(255,255,255,.05); padding: 0 28px; }
.tab { padding: 10px 16px; font-size: 13px; font-weight: 500; color: #52525b; cursor: pointer; border: none; background: none; font-family: inherit; position: relative; transition: color .15s; }
.tab:hover { color: #a1a1aa; }
.tab.active { color: #fafafa; }
.tab.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, #6366f1, #8b5cf6); border-radius: 2px 2px 0 0; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.notif { position: fixed; bottom: 24px; right: 24px; background: #111; border: 1px solid rgba(255,255,255,.06); color: #e4e4e7; padding: 12px 20px; border-radius: 11px; font-size: 13px; font-weight: 500; z-index: 300; animation: su .3s ease; box-shadow: 0 8px 40px rgba(0,0,0,.5); display: flex; align-items: center; gap: 8px; }
@keyframes su { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
.footer { border-top: 1px solid rgba(255,255,255,.04); padding: 40px 0; text-align: center; }
@media (max-width: 900px) {
  .bento, .reviews-grid, .grid-3, .grid-4 { grid-template-columns: 1fr 1fr; }
  .bento-card.span2 { grid-column: span 1; }
  .hero h1 { font-size: 36px; }
}
@media (max-width: 640px) {
  .bento, .reviews-grid, .task-grid, .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
  .nav-links { display: none; }
  .sidebar { display: none; }
  .app-main { margin-left: 0; }
}
`;
