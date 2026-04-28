import { useState, useEffect } from "react";

/* ─────────── DATA ─────────── */
const LESSONS = [
  { id: 1, title: "Saudações", emoji: "👋", color: "#E63946", bg: "#2d1518", words: [
    { chinese: "你好", pinyin: "Nǐ hǎo", meaning: "Olá", tip: "Literalmente: 'você bom'" },
    { chinese: "再见", pinyin: "Zàijiàn", meaning: "Tchau / Até logo", tip: "Literalmente: 'ver de novo'" },
    { chinese: "谢谢", pinyin: "Xièxie", meaning: "Obrigado(a)", tip: "Repita duas vezes!" },
    { chinese: "对不起", pinyin: "Duìbuqǐ", meaning: "Desculpe", tip: "Use para pedir desculpas" },
    { chinese: "没关系", pinyin: "Méiguānxi", meaning: "Sem problema", tip: "Resposta ao Duìbuqǐ" },
  ]},
  { id: 2, title: "Números", emoji: "🔢", color: "#F4C430", bg: "#2d2810", words: [
    { chinese: "一", pinyin: "Yī", meaning: "Um (1)", tip: "Tom alto e reto" },
    { chinese: "二", pinyin: "Èr", meaning: "Dois (2)", tip: "Tom subindo" },
    { chinese: "三", pinyin: "Sān", meaning: "Três (3)", tip: "Tom alto e reto" },
    { chinese: "四", pinyin: "Sì", meaning: "Quatro (4)", tip: "Tom descendente forte" },
    { chinese: "五", pinyin: "Wǔ", meaning: "Cinco (5)", tip: "Tom que desce e sobe" },
  ]},
  { id: 3, title: "Comidas", emoji: "🍜", color: "#06D6A0", bg: "#0d2820", words: [
    { chinese: "饺子", pinyin: "Jiǎozi", meaning: "Pastel chinês", tip: "Prato tradicional!" },
    { chinese: "米饭", pinyin: "Mǐfàn", meaning: "Arroz cozido", tip: "Base da culinária" },
    { chinese: "面条", pinyin: "Miàntiáo", meaning: "Macarrão", tip: "Super popular" },
    { chinese: "茶", pinyin: "Chá", meaning: "Chá", tip: "Originou a palavra 'chá'!" },
    { chinese: "水", pinyin: "Shuǐ", meaning: "Água", tip: "Tom que desce e sobe" },
  ]},
  { id: 4, title: "Família", emoji: "👨‍👩‍👧", color: "#118AB2", bg: "#0d1e2a", words: [
    { chinese: "爸爸", pinyin: "Bàba", meaning: "Pai", tip: "Repita duas vezes!" },
    { chinese: "妈妈", pinyin: "Māma", meaning: "Mãe", tip: "Tom alto e constante" },
    { chinese: "哥哥", pinyin: "Gēgē", meaning: "Irmão mais velho", tip: "Repita!" },
    { chinese: "姐姐", pinyin: "Jiějiě", meaning: "Irmã mais velha", tip: "Tons diferentes!" },
    { chinese: "朋友", pinyin: "Péngyou", meaning: "Amigo(a)", tip: "Literalmente: 'amigo companheiro'" },
  ]},
];

const TONES = [
  { n: 1, mark: "ā", arrow: "→", desc: "Tom alto e constante", ex: "mā = mãe", color: "#E63946" },
  { n: 2, mark: "á", arrow: "↗", desc: "Tom subindo", ex: "má = cânhamo", color: "#F4C430" },
  { n: 3, mark: "ǎ", arrow: "↙↗", desc: "Tom que desce e sobe", ex: "mǎ = cavalo", color: "#06D6A0" },
  { n: 4, mark: "à", arrow: "↘", desc: "Tom caindo forte", ex: "mà = repreender", color: "#118AB2" },
];

const QUIZ = [
  { q: "Como se diz 'Olá'?", opts: ["谢谢", "你好", "再见", "对不起"], a: 1 },
  { q: "O que significa '谢谢'?", opts: ["Olá", "Tchau", "Obrigado", "Desculpe"], a: 2 },
  { q: "Como se diz 'água'?", opts: ["茶", "米饭", "水", "面条"], a: 2 },
  { q: "O que é '爸爸'?", opts: ["Mãe", "Amigo", "Irmão", "Pai"], a: 3 },
  { q: "Qual número é '三'?", opts: ["1", "2", "3", "4"], a: 2 },
];

/* ─────────── SVG ICONS ─────────── */
const IconHome = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
const IconBook = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
);
const IconStar = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const IconUser = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconEyeOpen = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconEyeClosed = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);
const IconCheck = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconLeft = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);
const IconRight = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

/* ─────────── MAIN APP ─────────── */
export default function App() {
  const [screen, setScreen]     = useState("splash");
  const [authTab, setAuthTab]   = useState("login");
  const [tab, setTab]           = useState("home");
  const [user, setUser]         = useState(null);

  // auth state
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [pass, setPass]         = useState("");
  const [showPass, setShowPass] = useState(false);
  const [authErr, setAuthErr]   = useState("");
  const [loading, setLoading]   = useState(false);

  // lesson state
  const [lesson, setLesson]     = useState(null);
  const [cardIdx, setCardIdx]   = useState(0);
  const [flipped, setFlipped]   = useState(false);
  const [done, setDone]         = useState({});

  // quiz state
  const [qIdx, setQIdx]         = useState(0);
  const [qScore, setQScore]     = useState(0);
  const [qAns, setQAns]         = useState(null);
  const [qDone, setQDone]       = useState(false);

  const [xp, setXp]             = useState(120);
  const [streak]                = useState(5);

  useEffect(() => {
    const t = setTimeout(() => setScreen("auth"), 2300);
    return () => clearTimeout(t);
  }, []);

  /* ── AUTH ── */
  function handleLogin() {
    setAuthErr("");
    if (!email || !pass) { setAuthErr("Preencha todos os campos."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({ name: email.split("@")[0], email, avatar: "😊" });
      setScreen("app");
    }, 1200);
  }

  function handleRegister() {
    setAuthErr("");
    if (!name || !email || !pass) { setAuthErr("Preencha todos os campos."); return; }
    if (pass.length < 6) { setAuthErr("Senha deve ter pelo menos 6 caracteres."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({ name, email, avatar: "🌟" });
      setScreen("app");
    }, 1400);
  }

  function handleSocial(provider) {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({ name: `Usuário ${provider}`, email: `user@${provider.toLowerCase()}.com`, avatar: provider === "Google" ? "🔵" : "🟦" });
      setScreen("app");
    }, 1000);
  }

  /* ── LESSON ── */
  function openLesson(l) {
    setLesson(l); setCardIdx(0); setFlipped(false); setTab("lesson");
  }
  function nextCard() {
    if (cardIdx < lesson.words.length - 1) { setCardIdx(c => c + 1); setFlipped(false); }
    else { setDone(d => ({ ...d, [lesson.id]: true })); setXp(x => x + 20); setTab("done"); }
  }

  /* ── QUIZ ── */
  function startQuiz() {
    setQIdx(0); setQScore(0); setQAns(null); setQDone(false); setTab("quiz");
  }
  function answerQuiz(idx) {
    if (qAns !== null) return;
    setQAns(idx);
    if (idx === QUIZ[qIdx].a) setQScore(s => s + 1);
    setTimeout(() => {
      if (qIdx + 1 < QUIZ.length) { setQIdx(i => i + 1); setQAns(null); }
      else { setQDone(true); setXp(x => x + 15); }
    }, 900);
  }

  const level    = Math.floor(xp / 100) + 1;
  const levelXp  = xp % 100;
  const completed = Object.keys(done).length;

  /* ─────────── RENDER ─────────── */
  return (
    <div style={S.root}>
      <style>{CSS}</style>

      {/* ══ SPLASH ══ */}
      {screen === "splash" && (
        <div style={S.splash} className="fade-in">
          <div style={S.orbA} /><div style={S.orbB} />
          <div style={S.splashInner}>
            <div style={S.splashHanzi} className="pulse-anim">普</div>
            <div style={S.splashTitle}>MandarimApp</div>
            <div style={S.splashSub}>Aprenda mandarim do zero 🇨🇳</div>
          </div>
          <div style={S.loaderWrap}><div style={S.loaderBar} className="loader-bar" /></div>
        </div>
      )}

      {/* ══ AUTH ══ */}
      {screen === "auth" && (
        <div style={S.authPage} className="slide-up">
          <div style={S.authOrbTop} />
          <div style={S.authBranding}>
            <div style={S.authHanzi}>普</div>
            <div style={S.authAppName}>MandarimApp</div>
            <div style={S.authTagline}>Comece sua jornada hoje</div>
          </div>

          <div style={S.authCard}>
            {/* Tabs */}
            <div style={S.tabsWrap}>
              {["login", "register"].map(t => (
                <button key={t}
                  style={{ ...S.tabBtn, ...(authTab === t ? S.tabActive : {}) }}
                  onClick={() => { setAuthTab(t); setAuthErr(""); }}>
                  {t === "login" ? "Entrar" : "Cadastrar"}
                </button>
              ))}
            </div>

            {/* Social */}
            <div style={S.socialCol}>
              <button style={S.socialBtnGoogle} className="social-btn" onClick={() => handleSocial("Google")}>
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                  <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                  <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                  <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
                </svg>
                Continuar com Google
              </button>
              <button style={S.socialBtnFb} className="social-btn" onClick={() => handleSocial("Facebook")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Continuar com Facebook
              </button>
            </div>

            <div style={S.divider}><span style={S.dividerText}>ou continue com e-mail</span></div>

            {/* Fields */}
            {authTab === "register" && (
              <div style={S.fieldWrap} className="input-appear">
                <label style={S.fieldLabel}>Nome completo</label>
                <input style={S.fieldInput} placeholder="Seu nome" value={name}
                  onChange={e => setName(e.target.value)} className="auth-input" />
              </div>
            )}
            <div style={S.fieldWrap}>
              <label style={S.fieldLabel}>E-mail</label>
              <input style={S.fieldInput} type="email" placeholder="seu@email.com" value={email}
                onChange={e => setEmail(e.target.value)} className="auth-input" />
            </div>
            <div style={S.fieldWrap}>
              <label style={S.fieldLabel}>Senha</label>
              <div style={S.passWrap}>
                <input style={{ ...S.fieldInput, paddingRight: 48 }}
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••" value={pass}
                  onChange={e => setPass(e.target.value)} className="auth-input" />
                <button style={S.eyeBtn} onClick={() => setShowPass(s => !s)}>
                  {showPass ? <IconEyeOpen /> : <IconEyeClosed />}
                </button>
              </div>
            </div>

            {authErr && <div style={S.errBox}>{authErr}</div>}

            <button style={{ ...S.primaryBtn, opacity: loading ? 0.65 : 1 }}
              className="primary-btn"
              onClick={authTab === "login" ? handleLogin : handleRegister}
              disabled={loading}>
              {loading ? "Aguarde..." : authTab === "login" ? "Entrar na conta" : "Criar minha conta"}
            </button>

            {authTab === "login" && (
              <button style={S.forgotBtn}>Esqueci minha senha</button>
            )}
          </div>
        </div>
      )}

      {/* ══ APP ══ */}
      {screen === "app" && (
        <div style={S.appRoot}>

          {/* HOME */}
          {tab === "home" && (
            <div style={S.scrollPage} className="fade-in">
              <div style={S.homeHero}>
                <div style={S.heroOrbA} /><div style={S.heroOrbB} />
                <div style={S.heroGreet}>Olá, {user?.name?.split(" ")[0]} 👋</div>
                <div style={S.heroSub}>Continue aprendendo mandarim</div>
                <div style={S.statsRow}>
                  {[["🔥","Sequência",`${streak} dias`],["⭐","XP Total",`${xp} pts`],["🏅","Nível",level]].map(([icon,label,val]) => (
                    <div key={label} style={S.statCard}>
                      <div style={S.statIcon}>{icon}</div>
                      <div style={S.statVal}>{val}</div>
                      <div style={S.statLabel}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={S.heroLevelBar}>
                  <div style={{ ...S.heroLevelFill, width: `${levelXp}%` }} />
                </div>
                <div style={S.heroLevelLabel}>{levelXp}/100 XP para nível {level + 1}</div>
              </div>

              {/* Lessons */}
              <div style={S.sec}>
                <div style={S.secHead}>
                  <span style={S.secTitle}>Lições</span>
                  <span style={S.secBadge}>{completed}/{LESSONS.length}</span>
                </div>
                {LESSONS.map((l, i) => (
                  <button key={l.id} style={{ ...S.lessonRow, animationDelay: `${i * 0.07}s` }}
                    className="lesson-row" onClick={() => openLesson(l)}>
                    <div style={{ ...S.lessonIcon, background: l.color + "22", color: l.color }}>{l.emoji}</div>
                    <div style={S.lessonInfo}>
                      <div style={S.lessonName}>{l.title}</div>
                      <div style={S.lessonSub}>{l.words.length} palavras</div>
                    </div>
                    {done[l.id]
                      ? <div style={{ ...S.doneBadge, background: l.color }}><IconCheck /></div>
                      : <div style={S.arrowIcon}><IconRight /></div>}
                  </button>
                ))}
              </div>

              {/* Extras */}
              <div style={S.sec}>
                <div style={S.secHead}><span style={S.secTitle}>Extras</span></div>
                <div style={S.extrasRow}>
                  <button style={S.extraCard} className="extra-card" onClick={() => setTab("tones")}>
                    <div style={S.extraEmoji}>🎵</div>
                    <div style={S.extraName}>Os 4 Tons</div>
                    <div style={S.extraDesc}>Fundamentos</div>
                  </button>
                  <button style={S.extraCard} className="extra-card" onClick={startQuiz}>
                    <div style={S.extraEmoji}>🧠</div>
                    <div style={S.extraName}>Quiz</div>
                    <div style={{ ...S.extraDesc, color: "#F4C430" }}>+15 XP</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* LESSON */}
          {tab === "lesson" && lesson && (
            <div style={S.scrollPage} className="fade-in">
              <div style={{ ...S.lessonHero, background: lesson.bg }}>
                <button style={S.backBtn} onClick={() => setTab("home")}><IconLeft /></button>
                <div style={{ flex: 1 }}>
                  <div style={S.lessonHeroTitle}>{lesson.emoji} {lesson.title}</div>
                  <div style={S.lessonHeroSub}>{cardIdx + 1} de {lesson.words.length}</div>
                </div>
                <div style={{ ...S.xpChip, color: lesson.color, background: lesson.color + "22" }}>+20 XP</div>
              </div>

              <div style={S.dotsRow}>
                {lesson.words.map((_, i) => (
                  <div key={i} style={{ ...S.dot, background: i <= cardIdx ? lesson.color : "#2a2a3a", width: i === cardIdx ? 24 : 8 }} />
                ))}
              </div>

              <div style={S.cardZone}>
                <div className={`flash-card ${flipped ? "flipped" : ""}`}
                  style={{ "--accent": lesson.color }}
                  onClick={() => setFlipped(f => !f)}>
                  <div className="card-front">
                    <div style={S.hanzi}>{lesson.words[cardIdx].chinese}</div>
                    <div style={S.pinyinTxt}>{lesson.words[cardIdx].pinyin}</div>
                    <div style={S.cardHint}>Toque para revelar 👆</div>
                  </div>
                  <div className="card-back">
                    <div style={S.meaningTxt}>{lesson.words[cardIdx].meaning}</div>
                    <div style={S.tipBox}>💡 {lesson.words[cardIdx].tip}</div>
                  </div>
                </div>
              </div>

              <div style={S.cardNavRow}>
                <button style={S.navSecBtn} disabled={cardIdx === 0}
                  onClick={() => { setCardIdx(c => c - 1); setFlipped(false); }}>
                  <IconLeft /> Anterior
                </button>
                <button style={{ ...S.navPrimBtn, background: lesson.color }} onClick={nextCard}>
                  {cardIdx === lesson.words.length - 1 ? "Concluir ✓" : <><span>Próxima</span><IconRight /></>}
                </button>
              </div>
            </div>
          )}

          {/* DONE */}
          {tab === "done" && (
            <div style={S.centerPage} className="fade-in">
              <div style={S.trophyBig} className="bounce-in">🏆</div>
              <div style={S.centerTitle}>Lição completa!</div>
              <div style={S.centerSub}>Você ganhou</div>
              <div style={S.xpPill}>+ 20 XP</div>
              <button style={S.primaryBtn} className="primary-btn" onClick={() => setTab("home")}>Voltar ao início</button>
              <button style={S.ghostBtn} onClick={startQuiz}>Fazer o Quiz agora</button>
            </div>
          )}

          {/* QUIZ */}
          {tab === "quiz" && (
            <div style={S.scrollPage} className="fade-in">
              <div style={S.quizHero}>
                <button style={S.backBtn} onClick={() => setTab("home")}><IconLeft /></button>
                <div style={S.quizHeroTitle}>Quiz Rápido 🧠</div>
                <div style={S.scorePill}>{qScore} pts</div>
              </div>

              {!qDone ? (
                <div style={S.quizBody} className="fade-in" key={qIdx}>
                  <div style={S.qProgressWrap}>
                    <div style={{ ...S.qProgressFill, width: `${(qIdx / QUIZ.length) * 100}%` }} />
                  </div>
                  <div style={S.qNum}>Pergunta {qIdx + 1} de {QUIZ.length}</div>
                  <div style={S.qText}>{QUIZ[qIdx].q}</div>
                  {QUIZ[qIdx].opts.map((opt, i) => {
                    let bg = "#141428", border = "#2a2a3a", color = "#ccc";
                    if (qAns !== null) {
                      if (i === QUIZ[qIdx].a) { bg = "#0d2d1a"; border = "#06D6A0"; color = "#06D6A0"; }
                      else if (i === qAns) { bg = "#2d0d0d"; border = "#E63946"; color = "#E63946"; }
                    }
                    return (
                      <button key={i}
                        style={{ ...S.qOptBtn, background: bg, borderColor: border, color }}
                        className="q-opt" onClick={() => answerQuiz(i)}>
                        <span style={S.qOptLetter}>{["A", "B", "C", "D"][i]}</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div style={S.centerPage} className="fade-in">
                  <div style={S.trophyBig} className="bounce-in">{qScore >= 4 ? "🏆" : qScore >= 2 ? "👍" : "📚"}</div>
                  <div style={S.centerTitle}>{qScore >= 4 ? "Excelente!" : qScore >= 2 ? "Bom trabalho!" : "Pratique mais!"}</div>
                  <div style={S.xpPill}>{qScore}/{QUIZ.length} acertos · +15 XP</div>
                  <button style={S.primaryBtn} className="primary-btn" onClick={() => setTab("home")}>Voltar ao início</button>
                  <button style={S.ghostBtn} onClick={startQuiz}>Tentar novamente</button>
                </div>
              )}
            </div>
          )}

          {/* TONES */}
          {tab === "tones" && (
            <div style={S.scrollPage} className="fade-in">
              <div style={S.quizHero}>
                <button style={S.backBtn} onClick={() => setTab("home")}><IconLeft /></button>
                <div style={S.quizHeroTitle}>Os 4 Tons 🎵</div>
                <div />
              </div>
              <div style={S.tonesBox}>
                Em mandarim, o <b style={{ color: "#F4C430" }}>tom</b> muda completamente o significado.<br />
                Ex: <b>mā, má, mǎ, mà</b> = mãe, cânhamo, cavalo, repreender
              </div>
              {TONES.map((t, i) => (
                <div key={t.n} style={{ ...S.toneRow, borderLeft: `4px solid ${t.color}`, animationDelay: `${i * 0.08}s` }}
                  className="lesson-row">
                  <div style={{ ...S.toneBadge, background: t.color + "22", color: t.color }}>{t.n}º</div>
                  <div>
                    <div style={S.toneMark}>{t.mark}  <span style={{ fontSize: 18 }}>{t.arrow}</span></div>
                    <div style={S.toneDesc}>{t.desc}</div>
                    <div style={{ ...S.toneEx, color: t.color }}>{t.ex}</div>
                  </div>
                </div>
              ))}
              <div style={S.toneFootnote}>Há também o <b>5º tom (neutro)</b> — breve e sem acento marcado.</div>
            </div>
          )}

          {/* PROFILE */}
          {tab === "profile" && (
            <div style={S.scrollPage} className="fade-in">
              <div style={S.profileHero}>
                <div style={S.profileOrbBg} />
                <div style={S.avatarCircle}>{user?.avatar}</div>
                <div style={S.profileName}>{user?.name}</div>
                <div style={S.profileEmail}>{user?.email}</div>
                <div style={S.profileChips}>
                  {[`🔥 ${streak} dias`, `⭐ Nível ${level}`, `🏅 ${xp} XP`].map(c => (
                    <div key={c} style={S.profileChip}>{c}</div>
                  ))}
                </div>
              </div>

              <div style={S.sec}>
                <div style={S.secHead}><span style={S.secTitle}>Progresso</span></div>
                {LESSONS.map(l => (
                  <div key={l.id} style={S.progressRow}>
                    <span style={{ color: "#aaa", fontSize: 14, fontWeight: 700 }}>{l.emoji} {l.title}</span>
                    <div style={{
                      ...S.progressChip,
                      background: done[l.id] ? l.color + "22" : "#1a1a2e",
                      color: done[l.id] ? l.color : "#444",
                      border: `1px solid ${done[l.id] ? l.color : "#2a2a3a"}`
                    }}>
                      {done[l.id] ? "✓ Completo" : "Pendente"}
                    </div>
                  </div>
                ))}
              </div>

              <div style={S.sec}>
                {[["⚙️", "Configurações"], ["🔔", "Notificações"], ["🌐", "Idioma do app"]].map(([icon, label]) => (
                  <button key={label} style={S.menuRow} className="menu-row">{icon} {label}</button>
                ))}
                <button style={{ ...S.menuRow, color: "#E63946" }} className="menu-row"
                  onClick={() => { setScreen("auth"); setUser(null); setEmail(""); setPass(""); setName(""); }}>
                  🚪 Sair da conta
                </button>
              </div>
            </div>
          )}

          {/* BOTTOM NAV */}
          <nav style={S.bottomNav}>
            {[
              { id: "home", label: "Início", Icon: IconHome },
              { id: "tones", label: "Lições", Icon: IconBook },
              { id: "quiz", label: "Quiz", Icon: IconStar, action: startQuiz },
              { id: "profile", label: "Perfil", Icon: IconUser },
            ].map(({ id, label, Icon, action }) => {
              const active = tab === id || (id === "tones" && tab === "lesson");
              return (
                <button key={id} style={{ ...S.navBtn, color: active ? "#E63946" : "#444" }}
                  className="nav-btn"
                  onClick={action ? action : () => setTab(id)}>
                  <Icon />
                  <span style={S.navLabel}>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}

/* ─────────── STYLE OBJECTS ─────────── */
const S = {
  root: { fontFamily: "'Plus Jakarta Sans','Nunito',sans-serif", background: "#0e0e1a", minHeight: "100vh", maxWidth: 430, margin: "0 auto", position: "relative", overflowX: "hidden" },

  /* SPLASH */
  splash: { minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0e0e1a", position: "relative", overflow: "hidden" },
  orbA: { position: "absolute", top: -80, right: -80, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle,#E6394655 0%,transparent 70%)" },
  orbB: { position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle,#F4C43033 0%,transparent 70%)" },
  splashInner: { textAlign: "center", zIndex: 1 },
  splashHanzi: { fontSize: 90, lineHeight: 1, color: "#E63946", textShadow: "0 0 60px #E6394688", marginBottom: 16 },
  splashTitle: { fontSize: 28, fontWeight: 900, color: "#fff", letterSpacing: 1 },
  splashSub: { fontSize: 15, color: "#555", marginTop: 8 },
  loaderWrap: { position: "absolute", bottom: 56, left: "20%", width: "60%", height: 3, background: "#1a1a2e", borderRadius: 99, overflow: "hidden" },
  loaderBar: { height: "100%", background: "linear-gradient(90deg,#E63946,#F4C430)", borderRadius: 99 },

  /* AUTH */
  authPage: { minHeight: "100vh", background: "#0e0e1a", paddingBottom: 40, overflow: "hidden", position: "relative" },
  authOrbTop: { position: "absolute", top: -100, right: -80, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle,#E6394630 0%,transparent 70%)", pointerEvents: "none" },
  authBranding: { padding: "52px 24px 24px", textAlign: "center" },
  authHanzi: { fontSize: 52, color: "#E63946", textShadow: "0 0 40px #E6394666" },
  authAppName: { fontSize: 22, fontWeight: 900, color: "#fff", marginTop: 4 },
  authTagline: { fontSize: 13, color: "#555", marginTop: 4 },
  authCard: { margin: "0 18px", background: "#141428", borderRadius: 24, padding: "24px 20px 28px", border: "1px solid #1e1e3a" },
  tabsWrap: { display: "flex", background: "#0e0e1a", borderRadius: 14, padding: 4, marginBottom: 20 },
  tabBtn: { flex: 1, padding: "10px", borderRadius: 10, border: "none", background: "transparent", color: "#555", fontWeight: 800, fontSize: 14, cursor: "pointer", transition: "all 0.2s" },
  tabActive: { background: "#E63946", color: "#fff" },
  socialCol: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 },
  socialBtnGoogle: { display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "13px", borderRadius: 14, border: "1.5px solid #2a2a3a", background: "#1a1a2e", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" },
  socialBtnFb: { display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "13px", borderRadius: 14, border: "none", background: "#1877F2", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" },
  divider: { textAlign: "center", position: "relative", margin: "16px 0", borderTop: "1px solid #1e1e3a" },
  dividerText: { position: "relative", top: -10, background: "#141428", padding: "0 12px", color: "#444", fontSize: 12 },
  fieldWrap: { marginBottom: 14 },
  fieldLabel: { fontSize: 11, fontWeight: 800, color: "#555", display: "block", marginBottom: 6, letterSpacing: 0.8, textTransform: "uppercase" },
  fieldInput: { width: "100%", padding: "13px 16px", background: "#0e0e1a", border: "1.5px solid #2a2a3a", borderRadius: 14, color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" },
  passWrap: { position: "relative" },
  eyeBtn: { position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#555", cursor: "pointer", display: "flex", alignItems: "center" },
  errBox: { color: "#E63946", fontSize: 13, marginBottom: 12, padding: "10px 14px", background: "#2d0d0d", borderRadius: 10, border: "1px solid #E6394444" },
  primaryBtn: { width: "100%", padding: "15px", borderRadius: 16, border: "none", background: "linear-gradient(135deg,#E63946,#c02530)", color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer", marginTop: 6, letterSpacing: 0.3 },
  forgotBtn: { display: "block", width: "100%", marginTop: 12, background: "none", border: "none", color: "#555", fontSize: 13, cursor: "pointer", textAlign: "center" },

  /* APP SHELL */
  appRoot: { minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0e0e1a", position: "relative" },
  scrollPage: { flex: 1, overflowY: "auto", paddingBottom: 82 },
  centerPage: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", gap: 14, minHeight: "80vh" },

  /* HOME */
  homeHero: { background: "linear-gradient(155deg,#1c0a0e 0%,#1a1a2e 100%)", padding: "44px 22px 28px", position: "relative", overflow: "hidden" },
  heroOrbA: { position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle,#E6394622 0%,transparent 70%)" },
  heroOrbB: { position: "absolute", bottom: -40, left: -30, width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle,#F4C43018 0%,transparent 70%)" },
  heroGreet: { fontSize: 22, fontWeight: 900, color: "#fff", position: "relative", zIndex: 1 },
  heroSub: { fontSize: 14, color: "#555", marginTop: 4, position: "relative", zIndex: 1 },
  statsRow: { display: "flex", gap: 10, marginTop: 20, position: "relative", zIndex: 1 },
  statCard: { flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: "13px 10px", textAlign: "center", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(4px)" },
  statIcon: { fontSize: 18, marginBottom: 4 },
  statVal: { fontSize: 17, fontWeight: 900, color: "#fff" },
  statLabel: { fontSize: 10, color: "#555", marginTop: 2, fontWeight: 600, letterSpacing: 0.5 },
  heroLevelBar: { height: 4, background: "#1e1e3a", borderRadius: 99, marginTop: 16, overflow: "hidden", position: "relative", zIndex: 1 },
  heroLevelFill: { height: "100%", background: "linear-gradient(90deg,#E63946,#F4C430)", borderRadius: 99, transition: "width 0.7s ease" },
  heroLevelLabel: { fontSize: 11, color: "#444", marginTop: 6, position: "relative", zIndex: 1 },

  sec: { padding: "20px 18px 0" },
  secHead: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  secTitle: { fontSize: 11, fontWeight: 900, color: "#555", letterSpacing: 1.8, textTransform: "uppercase" },
  secBadge: { fontSize: 12, color: "#444", background: "#1a1a2e", borderRadius: 99, padding: "3px 10px", border: "1px solid #2a2a3a" },
  lessonRow: { display: "flex", alignItems: "center", gap: 14, background: "#141428", borderRadius: 18, padding: "14px 16px", marginBottom: 10, border: "1px solid #1e1e3a", cursor: "pointer", width: "100%", textAlign: "left" },
  lessonIcon: { width: 46, height: 46, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 },
  lessonInfo: { flex: 1 },
  lessonName: { fontSize: 15, fontWeight: 800, color: "#fff" },
  lessonSub: { fontSize: 12, color: "#555", marginTop: 2 },
  doneBadge: { width: 28, height: 28, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 },
  arrowIcon: { color: "#333", flexShrink: 0 },
  extrasRow: { display: "flex", gap: 12 },
  extraCard: { flex: 1, background: "#141428", border: "1px solid #1e1e3a", borderRadius: 20, padding: "18px 14px", textAlign: "center", cursor: "pointer" },
  extraEmoji: { fontSize: 30, marginBottom: 8 },
  extraName: { fontSize: 14, fontWeight: 800, color: "#fff" },
  extraDesc: { fontSize: 12, color: "#555", marginTop: 2 },

  /* LESSON */
  lessonHero: { padding: "44px 20px 20px", display: "flex", alignItems: "center", gap: 12 },
  backBtn: { background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 12, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", cursor: "pointer", flexShrink: 0 },
  lessonHeroTitle: { fontSize: 17, fontWeight: 900, color: "#fff" },
  lessonHeroSub: { fontSize: 12, color: "#666", marginTop: 2 },
  xpChip: { fontSize: 13, fontWeight: 800, borderRadius: 10, padding: "4px 12px" },
  dotsRow: { display: "flex", gap: 6, padding: "0 22px 16px", justifyContent: "center", alignItems: "center" },
  dot: { height: 8, borderRadius: 99, transition: "all 0.3s ease" },
  cardZone: { padding: "0 18px 24px", perspective: 1000 },
  hanzi: { fontSize: 80, fontWeight: 900, color: "#fff", lineHeight: 1.1 },
  pinyinTxt: { fontSize: 22, color: "#888", fontStyle: "italic", marginTop: 10 },
  cardHint: { fontSize: 12, color: "#333", marginTop: 24 },
  meaningTxt: { fontSize: 36, fontWeight: 900, color: "#fff", marginBottom: 16, lineHeight: 1.2 },
  tipBox: { fontSize: 14, color: "rgba(255,255,255,0.75)", background: "rgba(0,0,0,0.2)", borderRadius: 14, padding: "12px 16px", lineHeight: 1.6 },
  cardNavRow: { display: "flex", gap: 12, padding: "0 18px 24px" },
  navSecBtn: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "14px", borderRadius: 14, border: "1.5px solid #2a2a3a", background: "transparent", color: "#555", fontWeight: 700, fontSize: 14, cursor: "pointer" },
  navPrimBtn: { flex: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "14px", borderRadius: 14, border: "none", color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer" },

  /* DONE / SHARED CENTER */
  trophyBig: { fontSize: 80, lineHeight: 1 },
  centerTitle: { fontSize: 28, fontWeight: 900, color: "#fff", textAlign: "center" },
  centerSub: { fontSize: 15, color: "#555" },
  xpPill: { fontSize: 20, fontWeight: 900, color: "#F4C430", background: "#2d2408", borderRadius: 99, padding: "10px 28px", border: "1.5px solid #F4C43044" },
  ghostBtn: { width: "100%", maxWidth: 380, padding: "14px", borderRadius: 16, border: "1.5px solid #2a2a3a", background: "transparent", color: "#666", fontWeight: 800, fontSize: 15, cursor: "pointer" },

  /* QUIZ */
  quizHero: { padding: "44px 20px 20px", display: "flex", alignItems: "center", gap: 12 },
  quizHeroTitle: { flex: 1, fontSize: 18, fontWeight: 900, color: "#fff" },
  scorePill: { background: "#F4C43022", color: "#F4C430", borderRadius: 10, padding: "4px 12px", fontSize: 13, fontWeight: 800 },
  quizBody: { padding: "0 18px" },
  qProgressWrap: { height: 3, background: "#1e1e3a", borderRadius: 99, overflow: "hidden", marginBottom: 20 },
  qProgressFill: { height: "100%", background: "linear-gradient(90deg,#E63946,#F4C430)", borderRadius: 99, transition: "width 0.5s ease" },
  qNum: { fontSize: 11, color: "#555", fontWeight: 800, marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" },
  qText: { fontSize: 20, fontWeight: 800, color: "#fff", lineHeight: 1.45, marginBottom: 22 },
  qOptBtn: { display: "flex", alignItems: "center", gap: 14, padding: "15px 18px", borderRadius: 16, border: "1.5px solid", cursor: "pointer", fontSize: 16, fontWeight: 700, textAlign: "left", width: "100%", marginBottom: 10, transition: "all 0.2s" },
  qOptLetter: { width: 28, height: 28, borderRadius: 8, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, flexShrink: 0 },

  /* TONES */
  tonesBox: { margin: "0 18px 16px", background: "#141428", borderRadius: 16, padding: "16px", fontSize: 14, color: "#999", lineHeight: 1.8, border: "1px solid #1e1e3a" },
  toneRow: { display: "flex", alignItems: "flex-start", gap: 14, background: "#141428", margin: "0 18px 10px", borderRadius: 16, padding: "16px 18px", border: "1px solid #1e1e3a" },
  toneBadge: { width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, flexShrink: 0 },
  toneMark: { fontSize: 22, fontWeight: 900, color: "#fff", marginBottom: 4 },
  toneDesc: { fontSize: 13, color: "#777" },
  toneEx: { fontSize: 13, fontWeight: 700, marginTop: 4 },
  toneFootnote: { textAlign: "center", color: "#444", fontSize: 13, padding: "12px 18px 24px" },

  /* PROFILE */
  profileHero: { background: "linear-gradient(155deg,#1c0a0e,#1a1a2e)", padding: "44px 20px 28px", textAlign: "center", position: "relative", overflow: "hidden" },
  profileOrbBg: { position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle,#E6394622 0%,transparent 70%)" },
  avatarCircle: { fontSize: 52, marginBottom: 10 },
  profileName: { fontSize: 20, fontWeight: 900, color: "#fff" },
  profileEmail: { fontSize: 13, color: "#555", marginTop: 4 },
  profileChips: { display: "flex", gap: 8, justifyContent: "center", marginTop: 16, flexWrap: "wrap" },
  profileChip: { background: "rgba(255,255,255,0.06)", borderRadius: 99, padding: "6px 14px", fontSize: 13, fontWeight: 700, color: "#888", border: "1px solid #2a2a3a" },
  progressRow: { display: "flex", alignItems: "center", justifyContent: "space-between", background: "#141428", borderRadius: 14, padding: "13px 16px", marginBottom: 8, border: "1px solid #1e1e3a" },
  progressChip: { borderRadius: 99, padding: "4px 12px", fontSize: 12, fontWeight: 800 },
  menuRow: { display: "block", width: "100%", padding: "15px 16px", background: "#141428", border: "1px solid #1e1e3a", borderRadius: 14, marginBottom: 8, textAlign: "left", fontSize: 14, fontWeight: 700, color: "#888", cursor: "pointer" },

  /* BOTTOM NAV */
  bottomNav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(14,14,26,0.95)", borderTop: "1px solid #1e1e3a", display: "flex", zIndex: 100, padding: "8px 0 18px", backdropFilter: "blur(12px)" },
  navBtn: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", padding: "6px 0", transition: "color 0.2s" },
  navLabel: { fontSize: 9, fontWeight: 800, letterSpacing: 0.8, textTransform: "uppercase" },
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  button:disabled { opacity: 0.3; cursor: not-allowed; }
  input::placeholder { color: #2a2a3a; }
  input:focus { border-color: #E63946 !important; }

  .fade-in { animation: fadeIn 0.35s ease both; }
  @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }

  .slide-up { animation: slideUp 0.55s cubic-bezier(.22,1,.36,1); }
  @keyframes slideUp { from { opacity:0; transform:translateY(50px); } to { opacity:1; transform:translateY(0); } }

  .pulse-anim { animation: pulse 2.2s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.07); } }

  .loader-bar { animation: loadIt 2.1s ease-in-out forwards; }
  @keyframes loadIt { from { width:0; } to { width:100%; } }

  .bounce-in { animation: bounceIn 0.65s cubic-bezier(.36,1.56,.64,1); }
  @keyframes bounceIn { from { transform:scale(0.2); opacity:0; } to { transform:scale(1); opacity:1; } }

  .input-appear { animation: fadeIn 0.25s ease; }

  .lesson-row { animation: fadeIn 0.4s ease both; transition: transform 0.18s, box-shadow 0.18s; }
  .lesson-row:hover { transform: translateX(4px); box-shadow: 0 4px 16px rgba(0,0,0,0.3); }

  .extra-card { transition: transform 0.2s, box-shadow 0.2s; }
  .extra-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(230,57,70,0.15); }

  .primary-btn { transition: filter 0.2s, transform 0.15s; }
  .primary-btn:hover:not(:disabled) { filter: brightness(1.1); transform: translateY(-1px); }
  .primary-btn:active { transform: translateY(0); }

  .social-btn { transition: filter 0.2s, transform 0.15s; }
  .social-btn:hover { filter: brightness(1.12); transform: translateY(-1px); }

  .q-opt { transition: border-color 0.15s, background 0.15s; }
  .q-opt:hover { border-color: #E63946 !important; }

  .nav-btn { transition: color 0.2s; }
  .menu-row { transition: background 0.15s, color 0.15s; }
  .menu-row:hover { background: #1a1a2e !important; color: #ccc !important; }

  .flash-card {
    width: 100%;
    min-height: 300px;
    position: relative;
    transform-style: preserve-3d;
    transition: transform 0.55s cubic-bezier(.4,2,.55,.44);
    cursor: pointer;
    border-radius: 26px;
  }
  .flash-card.flipped { transform: rotateY(180deg); }
  .card-front, .card-back {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    border-radius: 26px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 24px;
    text-align: center;
  }
  .card-front {
    background: #141428;
    border: 2px solid var(--accent);
    box-shadow: 0 0 50px -15px var(--accent);
  }
  .card-back {
    background: var(--accent);
    transform: rotateY(180deg);
  }

  ::-webkit-scrollbar { width: 0; }
`;
