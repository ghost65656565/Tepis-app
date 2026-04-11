import { useState, useRef, useEffect } from "react";

// ── Data ─────────────────────────────────────────────────────────
const USERS = [
  { id: 1, name: "Aytən Məmmədova",   g: "f", age: 22, bio: "Musiqi sevərəm 🎵", online: true,  vip: true,  av: "👩"  },
  { id: 2, name: "Murad Əliyev",      g: "m", age: 25, bio: "Futbol fanı ⚽",     online: true,  vip: false, av: "👨"  },
  { id: 3, name: "Günel Hüseyinova",  g: "f", age: 20, bio: "Sənət & dizayn 🎨", online: false, vip: true,  av: "👩"  },
  { id: 4, name: "Tural Qasımov",     g: "m", age: 28, bio: "Proqramçı 💻",       online: true,  vip: false, av: "🧑"  },
  { id: 5, name: "Leyla Rəsulova",    g: "f", age: 24, bio: "Kitab & qəhvə ☕",  online: true,  vip: true,  av: "👱‍♀️" },
  { id: 6, name: "Anar Babayev",      g: "m", age: 23, bio: "Hiking 🏔️",         online: false, vip: false, av: "🧔"  },
  { id: 7, name: "Sevinc İsmayılova", g: "f", age: 21, bio: "Bişirmək 🍳",        online: true,  vip: false, av: "👩"  },
  { id: 8, name: "Kamran Nəsirov",    g: "m", age: 27, bio: "Mühəndis 🔧",        online: true,  vip: true,  av: "👨"  },
];

const GIFTS = [
  { id: 1,  em: "🌹", name: "Qızılgül",    coin: 10  },
  { id: 2,  em: "🌸", name: "Çiçək",       coin: 15  },
  { id: 3,  em: "🍭", name: "Şirin",        coin: 8   },
  { id: 4,  em: "🍫", name: "Şokolad",     coin: 20  },
  { id: 5,  em: "🍓", name: "Çiyələk",     coin: 12  },
  { id: 6,  em: "🎂", name: "Tort",        coin: 50  },
  { id: 7,  em: "🎁", name: "Hədiyyə",     coin: 30  },
  { id: 8,  em: "🌙", name: "Ay",          coin: 60  },
  { id: 9,  em: "⭐", name: "Ulduz",       coin: 40  },
  { id: 10, em: "🧸", name: "Ayıcıq",      coin: 100 },
  { id: 11, em: "💎", name: "Brilliant",   coin: 500 },
  { id: 12, em: "👑", name: "Tac",         coin: 300 },
  { id: 13, em: "🏆", name: "Kubok",       coin: 200 },
  { id: 14, em: "🚀", name: "Raket",       coin: 150 },
  { id: 15, em: "🦄", name: "Unicorn",     coin: 250 },
];

const PACKS = [
  { id: 1, coin: 100,  azn: "0.99", label: "100 Coin",  tag: null        },
  { id: 2, coin: 500,  azn: "3.99", label: "500 Coin",  tag: "Populyar"  },
  { id: 3, coin: 1200, azn: "7.99", label: "1200 Coin", tag: "Sərfəli"   },
];

const VIP = [
  { id: 1, coin: 499,  azn: "4.99",  label: "VIP 1 Ay",  tag: null     },
  { id: 2, coin: 1199, azn: "11.99", label: "VIP 3 Ay",  tag: "Tövsiyə"},
];

const QUIZ = [
  { q: "Azərbaycanın paytaxtı?",              opts: ["Gəncə","Bakı","Sumqayıt","Lənkəran"], a: 1 },
  { q: "2 + 2 × 2 = ?",                       opts: ["8","6","4","5"],                       a: 1 },
  { q: "Ən böyük okean?",                     opts: ["Atlantik","Hind","Sakit","Arktik"],    a: 2 },
  { q: "Su neçə dərəcədə qaynayır?",          opts: ["90","95","100","105"],                 a: 2 },
  { q: "Günəş sisteminin ən böyük planeti?",  opts: ["Saturn","Yupiter","Uran","Neptun"],    a: 1 },
  { q: "Azərbaycan neçənci ildə müstəqil?",  opts: ["1989","1990","1991","1992"],            a: 2 },
];

const MEM = ["🌹","🎵","⭐","🦋","🍓","🏆","🌙","💎"];
const WORDS = [
  { w: "BAKI",  h: "Azərbaycanın paytaxtı" },
  { w: "NEFT",  h: "Qara qızıl"            },
  { w: "DOST",  h: "Yaxın insan"           },
  { w: "DENIZ", h: "Böyük su kütləsi"      },
];

const STORY_IMGS = ["🌅","🏙️","🌊","🌸","🍕","🎸","🌃","🏔️"];
const SBGS = ["#1a3a5c","#2a1a4e","#1a3a2a","#3a1a1a","#2a1a3a","#1a2a3a"];

function nowT() {
  const d = new Date();
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2,"0")}`;
}
function shuf(a) { return [...a].sort(() => Math.random() - 0.5); }

// ── MAIN APP ─────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]       = useState("reg"); // reg | main
  const [me,   setMe]         = useState(null);
  const [tab,  setTab]        = useState(0);

  // wallet
  const [coins, setCoins]     = useState(600);
  const [isVip, setIsVip]     = useState(false);
  const [ghost, setGhost]     = useState(false);

  // profile
  const [myAv,  setMyAv]      = useState(null);
  const [myBio, setMyBio]     = useState("");

  // social
  const [friends,  setFriends]  = useState([]);
  const [following,setFollowing]= useState([]);
  const [sentReq,  setSentReq]  = useState([]);
  const [notifs,   setNotifs]   = useState([]);

  // messaging
  const [convos,   setConvos]   = useState({});
  const [photoLog, setPhotoLog] = useState({});

  // stories
  const [stories,   setStories]   = useState([]);
  const [myStories, setMyStories] = useState([]);

  // match
  const [mFilter, setMFilter] = useState(null);
  const [matched, setMatched] = useState(null);

  // search
  const [q, setQ] = useState("");

  // overlays — {type: "chat"|"profile"|"story"|"deposit", data: ...}
  const [ov, setOv]   = useState(null);
  const [toast, setTst] = useState(null);

  const T = (msg, type = "ok") => {
    setTst({ msg, type });
    setTimeout(() => setTst(null), 2500);
  };

  const addN = (text, type) =>
    setNotifs(p => [{ id: Date.now() + Math.random(), text, type, time: nowT(), read: false }, ...p]);

  const unread = notifs.filter(n => !n.read).length;

  // ── registration ──
  const doReg = (name, gender, age) => {
    setMe({ name: name.trim(), gender, age: +age, av: gender === "m" ? "👨" : "👩" });
    setPage("main");
    T("Xoş gəldin! 🎉 600 AZT Coin hədiyyə!", "ok");
    // seed stories
    setStories(USERS.slice(0, 5).map((u, i) => ({
      id: i + 100, uid: u.id, uname: u.name, uav: u.av, vip: u.vip,
      img: STORY_IMGS[i], caption: ["Gözəl gün ☀️","Yeni bir şey 📚","Salam! 👋","Məşqdən 💪","Bakı gecəsi 🌃"][i],
      bg: SBGS[i], time: nowT(), likes: Math.floor(Math.random()*15)+1, likedByMe: false,
      views: [{ n: "Leyla R." }, { n: "Murad Ə." }].slice(0, (i % 2) + 1),
    })));
  };

  // ── friend request ──
  const sendReq = (uid) => {
    if (sentReq.includes(uid) || friends.includes(uid)) return;
    setSentReq(p => [...p, uid]);
    const u = USERS.find(x => x.id === uid);
    T(`${u.name}-ə istək göndərildi 📨`);
    setTimeout(() => {
      setFriends(p => [...p, uid]);
      setFollowing(p => [...p, uid]);
      addN(`${u.name} dostluq istəyini qəbul etdi! 🎉`, "accept");
      T(`${u.name} qəbul etdi! 🎉`, "ok");
    }, 2500 + Math.random() * 2000);
  };

  // ── open chat ──
  const openChat = (user) => {
    if (!convos[user.id]) {
      setConvos(p => ({
        ...p,
        [user.id]: [{ from: user.id, text: `Salam! Mən ${user.name} 👋`, time: nowT(), type: "text" }],
      }));
    }
    setOv({ type: "chat", data: user });
  };

  // ── send message ──
  const sendMsg = (uid, text) => {
    const msg = { from: 0, text, time: nowT(), type: "text" };
    setConvos(p => ({ ...p, [uid]: [...(p[uid] || []), msg] }));
    const reps = ["Maraqlıdır! 😊","Haha 😄","Razıyam 👍","Bəs sən? 🙂","Gözəl fikir ✨"];
    setTimeout(() => {
      const rep = { from: uid, text: reps[Math.floor(Math.random() * reps.length)], time: nowT(), type: "text" };
      setConvos(p => ({ ...p, [uid]: [...(p[uid] || []), rep] }));
    }, 900 + Math.random() * 500);
  };

  // ── send photo ──
  const sendPhoto = (uid) => {
    const key = `${uid}_${new Date().toDateString()}`;
    const cnt = photoLog[key] || 0;
    if (cnt >= 3 && !isVip) {
      if (coins < 50) { T("Coin kifayət deyil!", "err"); setOv({ type: "deposit" }); return; }
      setCoins(c => c - 50);
      T("Əlavə foto: -50 coin");
    }
    setPhotoLog(p => ({ ...p, [key]: cnt + 1 }));
    const ic = ["🖼️","🌄","🌃","🎨","🏞️"];
    const msg = { from: 0, text: ic[Math.floor(Math.random() * ic.length)] + " [Foto]", time: nowT(), type: "photo" };
    setConvos(p => ({ ...p, [uid]: [...(p[uid] || []), msg] }));
    T(`Foto göndərildi (${Math.min(cnt + 1, 3)}/3 pulsuz)`);
  };

  // ── send gift ──
  const sendGift = (toUser, gift) => {
    if (coins < gift.coin) { T("Coin kifayət deyil!", "err"); setOv({ type: "deposit" }); return; }
    setCoins(c => c - gift.coin);
    const msg = { from: 0, text: `${gift.em} ${gift.name} hədiyyə etdim!`, time: nowT(), type: "gift", gift };
    setConvos(p => ({ ...p, [toUser.id]: [...(p[toUser.id] || []), msg] }));
    addN(`${toUser.name}-ə ${gift.em} göndərdin (-${gift.coin} coin)`, "gift");
    T(`${gift.em} Göndərildi! -${gift.coin} coin`, "ok");
  };

  // ── random match ──
  const doMatch = () => {
    if (coins < 25) { T("Coin kifayət deyil!", "err"); setOv({ type: "deposit" }); return; }
    const pool = USERS.filter(u => mFilter ? u.g === mFilter : true);
    setMatched(pool[Math.floor(Math.random() * pool.length)]);
    setCoins(c => c - 25);
    T("Tapıldı! -25 coin");
  };

  const doSkip = () => {
    if (coins < 25) { T("Coin lazımdır!", "err"); return; }
    const pool = USERS.filter(u => mFilter ? u.g === mFilter : true).filter(u => u.id !== matched?.id);
    if (!pool.length) { setMatched(null); return; }
    setMatched(pool[Math.floor(Math.random() * pool.length)]);
    setCoins(c => c - 25);
    T("Yeni tanış! -25 coin");
  };

  // ── story like ──
  const likeStory = (id) => {
    setStories(p => p.map(s => s.id !== id ? s : { ...s, likes: s.likedByMe ? s.likes - 1 : s.likes + 1, likedByMe: !s.likedByMe }));
    setMyStories(p => p.map(s => s.id !== id ? s : { ...s, likes: s.likedByMe ? s.likes - 1 : s.likes + 1, likedByMe: !s.likedByMe }));
  };

  // ── view story ──
  const viewStory = (story) => {
    setStories(p => p.map(s => {
      if (s.id !== story.id) return s;
      const already = (s.views || []).some(v => v.n === me?.name);
      if (already) return s;
      return { ...s, views: [...(s.views || []), { n: me?.name }] };
    }));
    setOv({ type: "story", data: story });
  };

  // ── add story ──
  const addStory = (img, caption, bg) => {
    const s = {
      id: Date.now(), uid: 0, uname: me?.name, uav: me?.av, vip: isVip,
      img, caption, bg, time: nowT(), likes: 0, likedByMe: false, views: [], mine: true,
    };
    setMyStories(p => [s, ...p]);
    setStories(p => [s, ...p]);
    T("Story paylaşıldı! 📖", "ok");
  };

  const photoCnt = (uid) => photoLog[`${uid}_${new Date().toDateString()}`] || 0;
  const searched = q.length > 0 ? USERS.filter(u => u.name.toLowerCase().startsWith(q.toLowerCase())) : [];

  // ── toast color ──
  const tbg = toast?.type === "err" ? "#ef4444" : "#10b981";

  // ── register page ──
  if (page === "reg") return <RegPage onDone={doReg} />;

  // ── overlays ──
  if (ov?.type === "deposit") {
    return <DepositPage coins={coins} onClose={() => setOv(null)}
      onBuy={amt => { setCoins(c => c + amt); T(`+${amt} coin! 🎉`, "ok"); setOv(null); }} />;
  }
  if (ov?.type === "story") {
    const live = stories.find(s => s.id === ov.data.id) || ov.data;
    const idx = stories.findIndex(s => s.id === ov.data.id);
    return <StoryViewer story={live} idx={idx} total={stories.length}
      onClose={() => setOv(null)}
      onNext={() => idx < stories.length - 1 ? setOv({ type: "story", data: stories[idx + 1] }) : setOv(null)}
      onPrev={() => idx > 0 && setOv({ type: "story", data: stories[idx - 1] })}
      onLike={() => likeStory(live.id)} />;
  }
  if (ov?.type === "profile") {
    return <ProfileView user={ov.data} friends={friends} sentReq={sentReq} coins={coins}
      onBack={() => setOv(null)} onReq={sendReq}
      onMsg={u => { openChat(u); }}
      onGift={(u, g) => sendGift(u, g)}
      showT={T} openDep={() => setOv({ type: "deposit" })} />;
  }
  if (ov?.type === "chat") {
    return <ChatPage user={ov.data} messages={convos[ov.data.id] || []}
      photoCnt={photoCnt(ov.data.id)} coins={coins} isVip={isVip}
      onBack={() => setOv(null)}
      onSend={txt => sendMsg(ov.data.id, txt)}
      onPhoto={() => sendPhoto(ov.data.id)}
      onGift={g => sendGift(ov.data, g)}
      openDep={() => setOv({ type: "deposit" })} />;
  }

  // ── main tabs ──
  const TABS = ["🏠","▶","🎮","🛍","💬","👤"];
  const TLBS = ["Kəşf","Stori","Oyunlar","Mağaza","Mesaj","Profil"];

  return (
    <div style={c.wrap}>
      {toast && <div style={{ ...c.toast, background: tbg }}>{toast.msg}</div>}

      <div style={c.body}>
        {tab === 0 && (
          <HomeTab me={me} coins={coins} ghost={ghost}
            mFilter={mFilter} setMFilter={setMFilter}
            matched={matched} setMatched={setMatched}
            onMatch={doMatch} onSkip={doSkip}
            q={q} setQ={setQ} searched={searched}
            friends={friends} sentReq={sentReq}
            notifs={notifs} unread={unread}
            stories={stories}
            onViewStory={viewStory}
            onMarkRead={() => setNotifs(p => p.map(n => ({ ...n, read: true })))}
            onProfile={u => setOv({ type: "profile", data: u })}
            onChat={openChat}
            onReq={sendReq} />
        )}
        {tab === 1 && (
          <StoriesTab me={me} isVip={isVip} stories={stories} myStories={myStories}
            onView={viewStory} onAdd={addStory} onLike={likeStory} />
        )}
        {tab === 2 && <GamesTab coins={coins} setCoins={setCoins} showT={T} />}
        {tab === 3 && (
          <StoreTab coins={coins} isVip={isVip} setCoins={setCoins} setIsVip={setIsVip}
            ghost={ghost} setGhost={setGhost} showT={T}
            openDep={() => setOv({ type: "deposit" })} me={me} />
        )}
        {tab === 4 && <MsgsTab convos={convos} onOpen={u => setOv({ type: "chat", data: u })} />}
        {tab === 5 && (
          <MyProfile me={me} coins={coins} isVip={isVip} ghost={ghost}
            myAv={myAv} setMyAv={setMyAv} myBio={myBio} setMyBio={setMyBio}
            friends={friends} following={following}
            onProfile={u => setOv({ type: "profile", data: u })} showT={T} />
        )}
      </div>

      <nav style={c.nav}>
        {TABS.map((em, i) => (
          <button key={i} onClick={() => setTab(i)}
            style={{ ...c.nb, color: tab === i ? "#e2c27d" : "#555" }}>
            <span style={{ fontSize: tab === i ? 20 : 16 }}>{em}</span>
            <span style={{ fontSize: 9, opacity: tab === i ? 1 : 0.4, fontWeight: tab === i ? 700 : 400 }}>{TLBS[i]}</span>
            {i === 0 && unread > 0 && <span style={c.dot} />}
          </button>
        ))}
      </nav>
    </div>
  );
}

// ── REGISTER ──────────────────────────────────────────────────────
function RegPage({ onDone }) {
  const [step, setStep]     = useState(1);
  const [name, setName]     = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge]       = useState("");
  const an = parseInt(age);
  const ok = name.trim().length > 1 && gender && age && an >= 13 && an <= 80;

  return (
    <div style={c.regBg}>
      <div style={c.regBox}>
        <div style={{ textAlign: "center", marginBottom: 26 }}>
          <div style={c.logo}>T</div>
          <h1 style={c.brand}>Təpiş</h1>
          <p style={{ color: "#6b7280", fontSize: 13, margin: "4px 0 0" }}>Yeni dostlar. Yeni hisslər.</p>
        </div>

        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[["✦","Random tanışlıq"],["▶","Story + şəkil"],["🎁","30 Hədiyyə"],["👑","VIP sistemi"],["🎮","4 Oyun"],["👻","Gizli rejim"]].map(([ic, txt]) => (
                <div key={txt} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 10px", background: "rgba(226,194,125,.05)", border: "1px solid rgba(226,194,125,.1)", borderRadius: 10 }}>
                  <span style={{ color: "#e2c27d", fontSize: 14 }}>{ic}</span>
                  <span style={{ color: "#d1d5db", fontSize: 12 }}>{txt}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(251,191,36,.08)", border: "1px solid rgba(251,191,36,.2)", borderRadius: 12, padding: "11px 14px", display: "flex", gap: 10, alignItems: "center" }}>
              <span>🎁</span>
              <span style={{ color: "#fbbf24", fontWeight: 700, fontSize: 13 }}>Qeydiyyat hədiyyəsi: 600 AZT Coin</span>
            </div>
            <button onClick={() => setStep(2)} style={c.btn}>Başla →</button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <div>
              <p style={c.lbl}>Adın</p>
              <input autoFocus style={c.inp} placeholder="Adını daxil et..." value={name} onChange={e => setName(e.target.value)} maxLength={22} />
            </div>
            <div>
              <p style={c.lbl}>Yaş</p>
              <input style={c.inp} placeholder="Yaşını daxil et (13–80)" type="number" value={age} onChange={e => setAge(e.target.value)} />
              {age && (an < 13 || an > 80) && <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>13–80 arasında olmalıdır</p>}
            </div>
            <div>
              <p style={c.lbl}>Cins</p>
              <div style={{ display: "flex", gap: 10 }}>
                {[{ v: "m", em: "👨", l: "Oğlan" }, { v: "f", em: "👩", l: "Qız" }].map(g => (
                  <button key={g.v} onClick={() => setGender(g.v)}
                    style={{ flex: 1, background: gender === g.v ? "rgba(226,194,125,.14)" : "rgba(255,255,255,.03)", border: `2px solid ${gender === g.v ? "#e2c27d" : "rgba(255,255,255,.08)"}`, borderRadius: 13, padding: "13px 10px", color: gender === g.v ? "#e2c27d" : "#888", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                    <span style={{ fontSize: 30 }}>{g.em}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{g.l}</span>
                  </button>
                ))}
              </div>
            </div>
            <button onClick={() => ok && onDone(name, gender, age)} disabled={!ok}
              style={{ ...c.btn, opacity: ok ? 1 : 0.3 }}>
              Qeydiyyatdan keç 🚀
            </button>
            <button onClick={() => setStep(1)} style={c.ghost}>← Geri</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── HOME ──────────────────────────────────────────────────────────
function HomeTab({ me, coins, ghost, mFilter, setMFilter, matched, setMatched,
  onMatch, onSkip, q, setQ, searched, friends, sentReq, notifs, unread,
  stories, onViewStory, onMarkRead, onProfile, onChat, onReq }) {

  const [showN, setShowN] = useState(false);

  return (
    <div style={c.page}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <p style={{ color: "#f9fafb", fontSize: 19, fontWeight: 800, margin: 0 }}>
            Salam, {me?.name?.split(" ")[0]} {ghost ? "👻" : ""} 👋
          </p>
          <p style={{ color: "#e2c27d", fontSize: 13, margin: "3px 0 0", fontWeight: 600 }}>◈ {coins} AZT</p>
        </div>
        <button onClick={() => { setShowN(!showN); if (!showN) onMarkRead(); }}
          style={{ ...c.iconBtn, position: "relative" }}>
          🔔
          {unread > 0 && <span style={c.dot}>{unread}</span>}
        </button>
      </div>

      {/* Notifications */}
      {showN && (
        <div style={c.panel}>
          <p style={c.ptit}>Bildirişlər</p>
          {notifs.length === 0 && <p style={c.muted}>Bildiriş yoxdur</p>}
          {notifs.slice(0, 10).map(n => (
            <div key={n.id} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
              <span style={{ fontSize: 14 }}>{n.type === "accept" ? "✅" : n.type === "gift" ? "🎁" : "📨"}</span>
              <span style={{ fontSize: 12, color: "#d1d5db", flex: 1 }}>{n.text}</span>
              <span style={{ fontSize: 10, color: "#6b7280" }}>{n.time}</span>
            </div>
          ))}
        </div>
      )}

      {/* Stories strip */}
      {stories.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <p style={c.slbl}>◉ Storiler</p>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
            {stories.slice(0, 8).map(st => (
              <div key={st.id} onClick={() => onViewStory(st)}
                style={{ width: 64, minWidth: 64, height: 84, borderRadius: 14, background: st.bg, border: "2px solid rgba(226,194,125,.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, position: "relative" }}>
                {st.img && st.img.startsWith("data:")
                  ? <img src={st.img} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 }} alt="" />
                  : <span style={{ fontSize: 26 }}>{st.img}</span>}
                {st.vip && <span style={{ position: "absolute", top: 2, right: 3, fontSize: 9, color: "#e2c27d" }}>★</span>}
                {st.likedByMe && <span style={{ position: "absolute", bottom: 2, right: 3, fontSize: 9 }}>❤️</span>}
                <p style={{ color: "#fff", fontSize: 9, margin: "3px 0 0", maxWidth: 58, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "center" }}>
                  {st.uname?.split(" ")[0]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 13, padding: "10px 13px", marginBottom: 14 }}>
        <span style={{ color: "#555", marginRight: 8 }}>🔍</span>
        <input style={{ background: "none", border: "none", outline: "none", color: "#f9fafb", fontSize: 14, flex: 1, fontFamily: "inherit" }}
          placeholder="Ad axtar..." value={q} onChange={e => setQ(e.target.value)} />
        {q && <button onClick={() => setQ("")} style={{ background: "none", border: "none", color: "#555", cursor: "pointer" }}>✕</button>}
      </div>

      {q ? (
        <div>
          {searched.length === 0 && <p style={c.muted}>Nəticə yoxdur</p>}
          {searched.map(u => (
            <URow key={u.id} u={u} friends={friends} sentReq={sentReq}
              onView={() => onProfile(u)} onMsg={() => onChat(u)} onReq={() => onReq(u.id)} />
          ))}
        </div>
      ) : (
        <>
          {/* Random match */}
          <p style={c.slbl}>✦ Random Tanışlıq</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {[{ v: null, l: "🔀 Hamısı" }, { v: "m", l: "👨 Oğlanlar" }, { v: "f", l: "👩 Qızlar" }].map(f => (
              <button key={String(f.v)} onClick={() => { setMFilter(f.v); setMatched(null); }}
                style={{ background: mFilter === f.v ? "rgba(226,194,125,.14)" : "rgba(255,255,255,.04)", border: `1px solid ${mFilter === f.v ? "rgba(226,194,125,.35)" : "rgba(255,255,255,.09)"}`, borderRadius: 18, padding: "7px 13px", color: mFilter === f.v ? "#e2c27d" : "#888", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
                {f.l}
              </button>
            ))}
          </div>

          {!matched ? (
            <button onClick={onMatch}
              style={{ width: "100%", background: "linear-gradient(135deg,rgba(226,194,125,.15),rgba(240,160,96,.08))", border: "1px solid rgba(226,194,125,.22)", borderRadius: 18, padding: "16px 18px", color: "#e2c27d", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, marginBottom: 16, fontFamily: "inherit" }}>
              <span style={{ fontSize: 22 }}>✦</span>
              <div style={{ textAlign: "left" }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>Tanış tap</p>
                <p style={{ margin: 0, fontSize: 11, opacity: .7 }}>-25 AZT Coin</p>
              </div>
            </button>
          ) : (
            <div style={{ background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 22, padding: "22px 16px", textAlign: "center", marginBottom: 16 }}>
              <span style={{ fontSize: 50 }}>{matched.av}</span>
              {matched.vip && <div><span style={c.vtag}>👑 VIP</span></div>}
              <p style={{ color: "#f9fafb", fontSize: 18, fontWeight: 700, margin: "10px 0 4px" }}>{matched.name}</p>
              <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 8px" }}>{matched.age} yaş · {matched.bio}</p>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "0 0 14px" }}>
                {matched.online ? "🟢 Online" : "⚫ Offline"}
              </p>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => onProfile(matched)} style={c.btn}>Profil gör</button>
                <button onClick={() => onChat(matched)} style={{ ...c.btn, background: "rgba(16,185,129,.15)", color: "#10b981", border: "1px solid rgba(16,185,129,.3)" }}>💬 Mesaj</button>
                <button onClick={onSkip} style={c.ghost}>⏭ Keç</button>
              </div>
            </div>
          )}

          {/* New users */}
          <p style={{ ...c.slbl, marginTop: 18 }}>◉ Yeni Qoşulanlar</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingBottom: 24 }}>
            {USERS.map(u => (
              <URow key={u.id} u={u} friends={friends} sentReq={sentReq}
                onView={() => onProfile(u)} onMsg={() => onChat(u)} onReq={() => onReq(u.id)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function URow({ u, friends, sentReq, onView, onMsg, onReq }) {
  const iF = friends.includes(u.id);
  const iS = sentReq.includes(u.id);
  return (
    <div style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "12px 13px", display: "flex", alignItems: "center", gap: 11 }}>
      <div style={{ position: "relative", flexShrink: 0 }} onClick={onView}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(226,194,125,.08)", border: "1px solid rgba(226,194,125,.14)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, cursor: "pointer" }}>{u.av}</div>
        {u.online && <span style={{ position: "absolute", bottom: 0, right: -2, width: 9, height: 9, background: "#10b981", borderRadius: "50%", border: "2px solid #080812" }} />}
      </div>
      <div style={{ flex: 1, minWidth: 0, cursor: "pointer" }} onClick={onView}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{u.name}</p>
          {u.vip && <span style={c.vmini}>VIP</span>}
        </div>
        <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.bio}</p>
        <p style={{ color: "#374151", fontSize: 11, margin: "2px 0 0" }}>{u.age} yaş</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        <button onClick={onMsg}
          style={{ background: "rgba(16,185,129,.1)", border: "1px solid rgba(16,185,129,.25)", borderRadius: 10, padding: "5px 10px", color: "#10b981", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>💬</button>
        <button onClick={e => { e.stopPropagation(); if (!iF && !iS) onReq(); }}
          style={{ background: "rgba(226,194,125,.08)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 10, padding: "5px 8px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit", opacity: (iF || iS) ? .45 : 1 }}>
          {iF ? "✓ Dost" : iS ? "Gönd." : "+ İstək"}
        </button>
      </div>
    </div>
  );
}

// ── STORIES TAB ───────────────────────────────────────────────────
function StoriesTab({ me, isVip, stories, myStories, onView, onAdd, onLike }) {
  const [addMode, setAddMode] = useState(false);
  const [caption, setCaption] = useState("");
  const [preview, setPreview] = useState(null);
  const [selBg, setSelBg]     = useState(SBGS[0]);
  const fileRef = useRef(null);

  const pick = e => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = ev => setPreview(ev.target.result);
    r.readAsDataURL(f);
  };

  const submit = () => {
    if (!preview && !caption.trim()) return;
    onAdd(preview || STORY_IMGS[Math.floor(Math.random() * STORY_IMGS.length)], caption, selBg);
    setAddMode(false); setCaption(""); setPreview(null);
  };

  return (
    <div style={c.page}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <p style={c.ptitle}>▶ Storiler</p>
        <button onClick={() => setAddMode(!addMode)}
          style={{ background: "rgba(226,194,125,.1)", border: "1px solid rgba(226,194,125,.25)", borderRadius: 10, padding: "8px 13px", color: "#e2c27d", cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>
          + Yeni Story
        </button>
      </div>

      {addMode && (
        <div style={{ background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.16)", borderRadius: 18, padding: 16, marginBottom: 18 }}>
          <p style={c.ptit}>Yeni Story Paylaş</p>
          {/* photo upload */}
          <div onClick={() => fileRef.current?.click()}
            style={{ borderRadius: 14, background: preview ? "transparent" : selBg, border: "2px dashed rgba(226,194,125,.35)", minHeight: 130, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginBottom: 12, overflow: "hidden", position: "relative" }}>
            {preview
              ? <img src={preview} alt="" style={{ width: "100%", height: 130, objectFit: "cover", borderRadius: 12 }} />
              : <div style={{ textAlign: "center" }}><span style={{ fontSize: 36 }}>📷</span><p style={{ color: "#6b7280", fontSize: 13, margin: "6px 0 0" }}>Şəkil yüklə</p></div>}
            {preview && <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,.55)", borderRadius: 7, padding: "3px 8px", color: "#fff", fontSize: 11 }}>Dəyiş</div>}
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={pick} />
          <p style={c.lbl}>Başlıq</p>
          <input style={{ ...c.inp, marginBottom: 10 }} placeholder="Açıqlama yaz..." value={caption} onChange={e => setCaption(e.target.value)} maxLength={100} />
          <p style={c.lbl}>Fon rəngi</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {SBGS.map(bg => (
              <button key={bg} onClick={() => setSelBg(bg)}
                style={{ width: 26, height: 26, borderRadius: "50%", background: bg, border: selBg === bg ? "2px solid #e2c27d" : "2px solid transparent", cursor: "pointer" }} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={submit} style={{ ...c.btn, flex: 1 }}>Paylaş</button>
            <button onClick={() => { setAddMode(false); setPreview(null); setCaption(""); }} style={{ ...c.ghost, flex: 1 }}>Ləğv</button>
          </div>
        </div>
      )}

      {myStories.length > 0 && (
        <div style={{ marginBottom: 18 }}>
          <p style={c.slbl}>Mənim Storilərim</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {myStories.map(st => <SCard key={st.id} st={st} onView={() => onView(st)} onLike={() => onLike(st.id)} />)}
          </div>
        </div>
      )}

      <p style={c.slbl}>Hamının Storiləri</p>
      {stories.filter(s => !s.mine).length === 0 && <p style={c.muted}>Hələ story yoxdur</p>}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingBottom: 20 }}>
        {stories.filter(s => !s.mine).map(st => <SCard key={st.id} st={st} onView={() => onView(st)} onLike={() => onLike(st.id)} />)}
      </div>
    </div>
  );
}

function SCard({ st, onView, onLike }) {
  return (
    <div style={{ width: 100, borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)", flexShrink: 0 }}>
      <div onClick={onView} style={{ height: 120, background: st.bg, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
        {st.img && st.img.startsWith("data:")
          ? <img src={st.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <span style={{ fontSize: 40 }}>{st.img || st.uav}</span>}
        {st.vip && <span style={{ position: "absolute", top: 4, right: 4, fontSize: 10, color: "#e2c27d", background: "rgba(0,0,0,.4)", borderRadius: 5, padding: "1px 4px" }}>★</span>}
      </div>
      <div style={{ background: "rgba(12,12,28,.9)", padding: "7px 8px" }}>
        <p style={{ color: "#f9fafb", fontSize: 11, margin: 0, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{st.uname?.split(" ")[0]}</p>
        {st.caption && <p style={{ color: "#888", fontSize: 10, margin: "2px 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{st.caption}</p>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
          <button onClick={e => { e.stopPropagation(); onLike(); }}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, padding: 0, fontFamily: "inherit" }}>
            {st.likedByMe ? "❤️" : "🤍"} <span style={{ color: "#888", fontSize: 10 }}>{st.likes}</span>
          </button>
          <span style={{ color: "#6b7280", fontSize: 10 }}>👁 {st.views?.length || 0}</span>
        </div>
      </div>
    </div>
  );
}

// ── STORY VIEWER ──────────────────────────────────────────────────
function StoryViewer({ story, idx, total, onClose, onNext, onPrev, onLike }) {
  const [showV, setShowV] = useState(false);
  useEffect(() => { const t = setTimeout(onNext, 6000); return () => clearTimeout(t); }, [story.id]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000", display: "flex", flexDirection: "column", zIndex: 999, fontFamily: "'Georgia',serif" }}>
      {/* progress */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "rgba(255,255,255,.15)", zIndex: 3 }}>
        <div style={{ height: "100%", background: "rgba(255,255,255,.8)", animation: "sp 6s linear forwards" }} />
      </div>
      <style>{`@keyframes sp{from{width:0}to{width:100%}}`}</style>

      {/* image */}
      <div style={{ flex: 1, position: "relative", background: story.bg }}>
        {story.img && story.img.startsWith("data:")
          ? <img src={story.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 80 }}>{story.img}</span></div>}
        {/* gradient */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,rgba(0,0,0,.45) 0%,transparent 30%,transparent 55%,rgba(0,0,0,.7) 100%)" }} />
        {/* top */}
        <div style={{ position: "absolute", top: 14, left: 0, right: 0, padding: "0 14px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 26 }}>{story.uav}</span>
            <div>
              <p style={{ color: "#fff", fontWeight: 700, margin: 0, fontSize: 14 }}>{story.uname}</p>
              <p style={{ color: "rgba(255,255,255,.6)", fontSize: 11, margin: 0 }}>{story.time}</p>
            </div>
            {story.vip && <span style={{ background: "linear-gradient(90deg,#e2c27d,#f0a060)", color: "#000", borderRadius: 7, padding: "2px 7px", fontSize: 10, fontWeight: 700 }}>👑 VIP</span>}
          </div>
          <button onClick={onClose} style={{ background: "rgba(0,0,0,.4)", border: "none", borderRadius: 10, padding: "7px 12px", color: "#fff", cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        {/* caption */}
        {story.caption && <p style={{ position: "absolute", bottom: 10, left: 0, right: 0, color: "#fff", textAlign: "center", fontSize: 17, fontWeight: 600, padding: "0 24px", textShadow: "0 2px 8px rgba(0,0,0,.8)", zIndex: 2 }}>{story.caption}</p>}
        {/* nav tap areas */}
        <div onClick={onPrev} style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "35%", zIndex: 1 }} />
        <div onClick={onNext} style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "35%", zIndex: 1 }} />
      </div>

      {/* bottom bar */}
      <div style={{ background: "rgba(0,0,0,.85)", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={() => setShowV(!showV)}
          style={{ background: "none", border: "none", color: "rgba(255,255,255,.7)", cursor: "pointer", fontSize: 13, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 5 }}>
          👁 {story.views?.length || 0} baxış
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "rgba(255,255,255,.5)", fontSize: 12 }}>{idx + 1}/{total}</span>
          <button onClick={onLike} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 26, fontFamily: "inherit" }}>
            {story.likedByMe ? "❤️" : "🤍"}
          </button>
          <span style={{ color: "rgba(255,255,255,.7)", fontSize: 13 }}>{story.likes}</span>
        </div>
      </div>

      {/* viewers panel */}
      {showV && (
        <div style={{ background: "rgba(10,10,24,.97)", borderTop: "1px solid rgba(255,255,255,.08)", padding: "14px 16px", maxHeight: 200, overflowY: "auto" }}>
          <p style={{ color: "#e2c27d", fontWeight: 700, margin: "0 0 10px", fontSize: 13 }}>👁 Baxanlar</p>
          {(!story.views || story.views.length === 0) && <p style={{ color: "#555", fontSize: 13 }}>Hələ heç kim baxmayıb</p>}
          {(story.views || []).map((v, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
              <span style={{ fontSize: 16 }}>👤</span>
              <span style={{ color: "#d1d5db", fontSize: 13 }}>{v.n}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── PROFILE VIEW ─────────────────────────────────────────────────
function ProfileView({ user, friends, sentReq, coins, onBack, onReq, onMsg, onGift, showT, openDep }) {
  const [showG, setShowG] = useState(false);
  const iF = friends.includes(user.id);
  const iS = sentReq.includes(user.id);

  return (
    <div style={c.wrap}>
      <div style={{ overflowY: "auto", flex: 1, paddingBottom: 20 }}>
        <div style={{ height: 170, background: `linear-gradient(180deg,${SBGS[user.id % SBGS.length]}cc 0%,#080812 100%)`, position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 14 }}>
          <button onClick={onBack} style={{ position: "absolute", top: 14, left: 14, background: "rgba(0,0,0,.4)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 9, padding: "7px 12px", color: "#f9fafb", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>←</button>
          <span style={{ fontSize: 66 }}>{user.av}</span>
          {user.vip && <span style={{ ...c.vtag, position: "absolute", bottom: 14, right: 14 }}>👑 VIP</span>}
        </div>
        <div style={{ padding: "0 15px 22px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 14, marginBottom: 12 }}>
            <div>
              <h2 style={{ color: "#f9fafb", fontSize: 20, fontWeight: 800, margin: 0 }}>{user.name}</h2>
              <p style={{ color: user.online ? "#10b981" : "#6b7280", fontSize: 12, margin: "3px 0 0" }}>{user.online ? "● Online" : "● Offline"} · {user.age} yaş</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {iF
                ? <button onClick={() => onMsg(user)} style={c.btn}>💬 Mesaj</button>
                : <button onClick={() => onReq(user.id)} disabled={iS} style={{ ...c.btn, opacity: iS ? .4 : 1, background: "rgba(226,194,125,.12)", color: "#e2c27d", border: "1px solid rgba(226,194,125,.25)" }}>{iS ? "✓ Göndərildi" : "+ İstək"}</button>}
              <button onClick={() => setShowG(!showG)} style={c.iconBtn}>🎁</button>
            </div>
          </div>
          {user.bio && <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.6, margin: "0 0 14px" }}>{user.bio}</p>}

          {showG && (
            <div style={{ background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.15)", borderRadius: 16, padding: 13, marginBottom: 14 }}>
              <p style={c.ptit}>🎁 Hədiyyə göndər</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 7 }}>
                {GIFTS.map(g => (
                  <button key={g.id} onClick={() => { if (coins < g.coin) { showT("Coin kifayət deyil!", "err"); openDep(); return; } onGift(user, g); setShowG(false); }}
                    style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 11, padding: "8px 3px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, fontFamily: "inherit" }}>
                    <span style={{ fontSize: 22 }}>{g.em}</span>
                    <span style={{ fontSize: 9, color: "#888" }}>{g.name}</span>
                    <span style={{ fontSize: 10, color: "#fbbf24", fontWeight: 700 }}>◈{g.coin}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── CHAT PAGE ────────────────────────────────────────────────────
function ChatPage({ user, messages, photoCnt, coins, isVip, onBack, onSend, onPhoto, onGift, openDep }) {
  const [inp, setInp]     = useState("");
  const [showG, setShowG] = useState(false);
  const endRef = useRef(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  const send = () => { if (!inp.trim()) return; onSend(inp.trim()); setInp(""); };

  return (
    <div style={{ ...c.wrap, display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", background: "rgba(8,8,18,.98)", padding: "11px 13px", borderBottom: "1px solid rgba(255,255,255,.06)", gap: 4, flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,.06)", border: "none", borderRadius: 9, padding: "7px 12px", color: "#f9fafb", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>←</button>
        <span style={{ fontSize: 24, marginLeft: 4 }}>{user.av}</span>
        <div style={{ flex: 1, marginLeft: 6 }}>
          <p style={{ color: "#f9fafb", fontWeight: 700, margin: 0, fontSize: 14 }}>{user.name} {user.vip && <span style={c.vmini}>VIP</span>}</p>
          <p style={{ color: user.online ? "#10b981" : "#6b7280", fontSize: 11, margin: 0 }}>{user.online ? "● Online" : "● Offline"}</p>
        </div>
        <button onClick={() => setShowG(!showG)} style={c.iconBtn}>🎁</button>
      </div>

      {showG && (
        <div style={{ background: "rgba(12,12,28,.98)", borderBottom: "1px solid rgba(255,255,255,.06)", padding: "10px 12px" }}>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
            {GIFTS.slice(0, 10).map(g => (
              <button key={g.id} onClick={() => { onGift(g); setShowG(false); }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 10, padding: "7px 9px", cursor: "pointer", flexShrink: 0, fontFamily: "inherit" }}>
                <span style={{ fontSize: 20 }}>{g.em}</span>
                <span style={{ fontSize: 9, color: "#fbbf24" }}>◈{g.coin}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 13px" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === 0 ? "flex-end" : "flex-start", marginBottom: 10 }}>
            <div style={{ maxWidth: "76%", borderRadius: 17, padding: "10px 13px", background: m.from === 0 ? "linear-gradient(135deg,rgba(226,194,125,.22),rgba(240,160,96,.15))" : "rgba(255,255,255,.07)", border: m.from === 0 ? "1px solid rgba(226,194,125,.18)" : "1px solid rgba(255,255,255,.08)", borderBottomRightRadius: m.from === 0 ? 3 : 17, borderBottomLeftRadius: m.from !== 0 ? 3 : 17, textAlign: m.type === "gift" ? "center" : "left" }}>
              {m.type === "gift" && <span style={{ fontSize: 22, display: "block", marginBottom: 3 }}>{m.gift?.em}</span>}
              {m.type === "photo" && <span style={{ fontSize: 15 }}>📸 </span>}
              <p style={{ margin: 0, fontSize: 14, color: "#fff" }}>{m.text}</p>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,.3)", display: "block", textAlign: "right", marginTop: 2 }}>{m.time}</span>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* input */}
      <div style={{ display: "flex", gap: 7, padding: "9px 13px", background: "rgba(8,8,18,.98)", borderTop: "1px solid rgba(255,255,255,.06)", flexShrink: 0 }}>
        <button onClick={onPhoto}
          style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "0 11px", color: !isVip && photoCnt >= 3 ? "#f59e0b" : "#888", cursor: "pointer", fontSize: 15, fontFamily: "inherit" }}>
          📷{!isVip && photoCnt >= 3 && <span style={{ fontSize: 8 }}>⚠</span>}
        </button>
        <input style={{ flex: 1, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 15, padding: "11px 13px", color: "#f9fafb", fontSize: 14, outline: "none", fontFamily: "inherit" }}
          placeholder="Mesaj yaz..." value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} />
        <button onClick={send} style={{ background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 15, padding: "0 16px", color: "#080812", fontSize: 17, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>➤</button>
      </div>
      <p style={{ textAlign: "center", color: "#333", fontSize: 10, padding: "3px 0 6px", background: "rgba(8,8,18,.98)" }}>
        {isVip ? "📷 Sonsuz foto (VIP)" : `📷 ${Math.max(0, 3 - photoCnt)}/3 pulsuz · Əlavə: 50 coin`}
      </p>
    </div>
  );
}

// ── MESSAGES TAB ──────────────────────────────────────────────────
function MsgsTab({ convos, onOpen }) {
  const users = Object.keys(convos).map(id => USERS.find(u => u.id === parseInt(id))).filter(Boolean);
  return (
    <div style={c.page}>
      <p style={c.ptitle}>💬 Mesajlar</p>
      {users.length === 0 && (
        <div style={{ textAlign: "center", padding: "50px 20px" }}>
          <span style={{ fontSize: 48 }}>💬</span>
          <p style={{ color: "#4b5563", marginTop: 12, fontSize: 14, lineHeight: 1.6 }}>Kəşf səhifəsindən tanış tap,<br />💬 düyməsinə vur, mesaj göndər!</p>
        </div>
      )}
      {users.map(u => {
        const msgs = convos[u.id] || [];
        const last = msgs[msgs.length - 1];
        return (
          <div key={u.id} onClick={() => onOpen(u)}
            style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "12px 13px", marginBottom: 8, cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(226,194,125,.09)", border: "1px solid rgba(226,194,125,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{u.av}</div>
              {u.online && <span style={{ position: "absolute", bottom: 0, right: -2, width: 9, height: 9, background: "#10b981", borderRadius: "50%", border: "2px solid #080812" }} />}
            </div>
            <div style={{ flex: 1, minWidth: 0, marginLeft: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{u.name} {u.vip && <span style={c.vmini}>VIP</span>}</p>
                {last && <span style={{ color: "#6b7280", fontSize: 11 }}>{last.time}</span>}
              </div>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {last ? (last.from === 0 ? "Sən: " : "") + last.text.slice(0, 42) : "Mesaj yoxdur"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── GAMES ────────────────────────────────────────────────────────
function GamesTab({ coins, setCoins, showT }) {
  const [active, setActive] = useState(null);
  const GL = [
    { id: "quiz",   em: "🧠", name: "Quiz Savaşı",  desc: "6 sual · hər düzgün 10 coin" },
    { id: "memory", em: "🃏", name: "Yaddaş Oyunu", desc: "Cütləri tap · 50 coin qazan" },
    { id: "ttt",    em: "⭕", name: "X-O Oyunu",    desc: "AI-ə qarşı oyna"             },
    { id: "word",   em: "🔤", name: "Söz Tap",      desc: "Hərfləri yığ · 20 coin qazan"},
  ];
  return (
    <div style={c.page}>
      <p style={c.ptitle}>🎮 Oyunlar</p>
      {!active ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {GL.map(g => (
            <div key={g.id} onClick={() => setActive(g.id)}
              style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 18, padding: "18px 13px", cursor: "pointer", textAlign: "center" }}>
              <span style={{ fontSize: 36 }}>{g.em}</span>
              <p style={{ color: "#f9fafb", fontWeight: 700, fontSize: 13, margin: "9px 0 3px" }}>{g.name}</p>
              <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{g.desc}</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <button onClick={() => setActive(null)} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 9, padding: "7px 13px", color: "#888", cursor: "pointer", fontSize: 12, marginBottom: 14, fontFamily: "inherit" }}>← Geri</button>
          {active === "quiz"   && <QuizG   coins={coins} setCoins={setCoins} showT={showT} />}
          {active === "memory" && <MemG    coins={coins} setCoins={setCoins} showT={showT} />}
          {active === "ttt"    && <TttG />}
          {active === "word"   && <WordG   coins={coins} setCoins={setCoins} showT={showT} />}
        </>
      )}
    </div>
  );
}

function QuizG({ coins, setCoins, showT }) {
  const [qi, setQi]         = useState(0);
  const [score, setScore]   = useState(0);
  const [chosen, setChosen] = useState(null);
  const [done, setDone]     = useState(false);
  const q = QUIZ[qi];
  const pick = idx => {
    if (chosen !== null) return;
    setChosen(idx);
    if (idx === q.a) setScore(s => s + 1);
    setTimeout(() => { if (qi + 1 >= QUIZ.length) setDone(true); else { setQi(i => i + 1); setChosen(null); } }, 900);
  };
  if (done) {
    const e = score * 10;
    return (
      <div style={{ textAlign: "center", padding: "24px 0" }}>
        <span style={{ fontSize: 50 }}>{score >= 5 ? "🏆" : score >= 3 ? "🌟" : "😅"}</span>
        <p style={{ color: "#f9fafb", fontSize: 18, fontWeight: 700, margin: "10px 0 4px" }}>{score}/{QUIZ.length} düzgün</p>
        <p style={{ color: "#e2c27d", marginBottom: 16 }}>+{e} coin!</p>
        <button onClick={() => { setCoins(cx => cx + e); showT(`+${e} coin! 🧠`, "ok"); setQi(0); setScore(0); setChosen(null); setDone(false); }} style={c.btn}>Al + Yenidən</button>
      </div>
    );
  }
  return (
    <div>
      <div style={{ height: 3, background: "rgba(255,255,255,.06)", borderRadius: 2, marginBottom: 8 }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg,#e2c27d,#f0a060)", borderRadius: 2, width: `${((qi + 1) / QUIZ.length) * 100}%`, transition: "width .4s" }} />
      </div>
      <p style={{ color: "#6b7280", fontSize: 12, textAlign: "center", margin: "0 0 12px" }}>Sual {qi + 1}/{QUIZ.length} · Bal: {score}</p>
      <div style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 16, padding: 16 }}>
        <p style={{ color: "#f9fafb", fontSize: 15, fontWeight: 700, margin: "0 0 14px", lineHeight: 1.5 }}>{q.q}</p>
        {q.opts.map((opt, i) => {
          let bg = "rgba(255,255,255,.04)", border = "1px solid rgba(255,255,255,.09)";
          if (chosen !== null) { if (i === q.a) { bg = "rgba(16,185,129,.2)"; border = "1px solid #10b981"; } else if (i === chosen) { bg = "rgba(239,68,68,.2)"; border = "1px solid #ef4444"; } }
          return <button key={i} onClick={() => pick(i)} style={{ borderRadius: 11, padding: "11px 13px", cursor: "pointer", textAlign: "left", width: "100%", color: "#d1d5db", fontSize: 13, fontFamily: "inherit", marginBottom: 8, background: bg, border }}>{opt}</button>;
        })}
      </div>
    </div>
  );
}

function MemG({ coins, setCoins, showT }) {
  const mk = () => [...MEM, ...MEM].sort(() => Math.random() - .5).map((v, i) => ({ id: i, val: v, f: false, m: false }));
  const [cards, setCards] = useState(mk);
  const [sel, setSel]     = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon]     = useState(false);
  const flip = id => {
    if (sel.length >= 2 || cards.find(c => c.id === id)?.f || cards.find(c => c.id === id)?.m) return;
    const upd = cards.map(c => c.id === id ? { ...c, f: true } : c);
    const nS = [...sel, id];
    setCards(upd); setSel(nS); setMoves(mv => mv + 1);
    if (nS.length === 2) {
      const [a, b] = nS.map(sid => upd.find(c => c.id === sid));
      if (a.val === b.val) { setTimeout(() => { const m2 = upd.map(c => nS.includes(c.id) ? { ...c, m: true } : c); setCards(m2); setSel([]); if (m2.every(c => c.m)) setWon(true); }, 400); }
      else { setTimeout(() => { setCards(upd.map(c => nS.includes(c.id) ? { ...c, f: false } : c)); setSel([]); }, 800); }
    }
  };
  if (won) return (
    <div style={{ textAlign: "center", padding: "24px 0" }}>
      <span style={{ fontSize: 50 }}>🏆</span>
      <p style={{ color: "#f9fafb", fontWeight: 700, fontSize: 18, margin: "10px 0 4px" }}>{moves} addımda!</p>
      <p style={{ color: "#e2c27d", marginBottom: 16 }}>+50 coin!</p>
      <button onClick={() => { setCoins(cx => cx + 50); showT("+50 coin! 🃏", "ok"); setCards(mk()); setSel([]); setMoves(0); setWon(false); }} style={c.btn}>Al + Yenidən</button>
    </div>
  );
  return (
    <div>
      <p style={{ color: "#6b7280", textAlign: "center", fontSize: 12, margin: "0 0 12px" }}>Addım: {moves} · Cütləri tap (+50 coin)</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
        {cards.map(card => (
          <button key={card.id} onClick={() => flip(card.id)}
            style={{ border: `1px solid ${card.m ? "rgba(16,185,129,.2)" : card.f ? "rgba(226,194,125,.2)" : "rgba(255,255,255,.09)"}`, borderRadius: 11, height: 65, cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", background: card.m ? "rgba(16,185,129,.1)" : card.f ? "rgba(226,194,125,.1)" : "rgba(255,255,255,.04)", fontFamily: "inherit" }}>
            {(card.f || card.m) ? card.val : "?"}
          </button>
        ))}
      </div>
      <button onClick={() => { setCards(mk()); setSel([]); setMoves(0); }} style={{ ...c.ghost, marginTop: 12 }}>Yenidən</button>
    </div>
  );
}

function TttG() {
  const [board, setBoard]   = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);
  const [ai, setAi]         = useState(false);
  const chk = b => { for (const [a, b2, c2] of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]) if (b[a] && b[a] === b[b2] && b[a] === b[c2]) return b[a]; return null; };
  const click = i => {
    if (board[i] || winner || ai) return;
    const nb = [...board]; nb[i] = "X"; const w = chk(nb); setBoard(nb); setWinner(w);
    if (w || nb.every(Boolean)) return;
    setAi(true);
    setTimeout(() => { const e = nb.map((v, idx) => v ? null : idx).filter(v => v !== null); const m = e[Math.floor(Math.random() * e.length)]; const nb2 = [...nb]; nb2[m] = "O"; setBoard(nb2); setWinner(chk(nb2)); setAi(false); }, 600);
  };
  const reset = () => { setBoard(Array(9).fill(null)); setWinner(null); setAi(false); };
  const st = winner ? (winner === "X" ? "🏆 Qazandın!" : "🤖 AI qazandı!") : board.every(Boolean) ? "🤝 Bərabər!" : ai ? "🤖 AI düşünür..." : "Sənin növbən (✕)";
  return (
    <div>
      <p style={{ color: "#9ca3af", textAlign: "center", fontSize: 13, margin: "0 0 12px" }}>{st}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, maxWidth: 254, margin: "0 auto 12px" }}>
        {board.map((cell, i) => (
          <button key={i} onClick={() => click(i)}
            style={{ background: cell ? "rgba(99,102,241,.1)" : "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 13, height: 76, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
            <span style={{ color: cell === "X" ? "#f472b6" : "#60a5fa", fontSize: 30, fontWeight: 900 }}>{cell}</span>
          </button>
        ))}
      </div>
      <button onClick={reset} style={c.btn}>🔄 Yenidən</button>
    </div>
  );
}

function WordG({ coins, setCoins, showT }) {
  const [wi, setWi]           = useState(0);
  const [guessed, setGuessed] = useState([]);
  const [wrong, setWrong]     = useState([]);
  const [inp, setInp]         = useState("");
  const wd = WORDS[wi].w;
  const won = wd.split("").every(ch => guessed.includes(ch));
  const lost = wrong.length >= 6;
  const HANG = ["😐","😟","😨","😰","😱","💀"];
  const guess = () => {
    const ch = inp.toUpperCase().trim()[0]; setInp("");
    if (!ch || guessed.includes(ch) || wrong.includes(ch)) return;
    if (wd.includes(ch)) setGuessed(g => [...g, ch]); else setWrong(w => [...w, ch]);
  };
  return (
    <div>
      <p style={{ color: "#9ca3af", textAlign: "center", fontSize: 12, margin: "0 0 4px" }}>İpucu: {WORDS[wi].h}</p>
      <p style={{ textAlign: "center", fontSize: 34, margin: "0 0 10px" }}>{HANG[Math.min(wrong.length, 5)]}</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 12 }}>
        {wd.split("").map((ch, i) => (
          <div key={i} style={{ width: 30, height: 38, borderBottom: "2px solid #e2c27d", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#f9fafb", fontSize: 17, fontWeight: 700 }}>{guessed.includes(ch) ? ch : ""}</span>
          </div>
        ))}
      </div>
      {won && <p style={{ color: "#10b981", textAlign: "center", fontWeight: 700, marginBottom: 10 }}>🎉 Qazandın! +20 coin</p>}
      {lost && <p style={{ color: "#ef4444", textAlign: "center", fontWeight: 700, marginBottom: 10 }}>Söz: {wd}</p>}
      {!won && !lost && (
        <div style={{ display: "flex", gap: 8, maxWidth: 260, margin: "0 auto 10px" }}>
          <input style={{ ...c.inp, flex: 1 }} placeholder="Hərf daxil et..." value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && guess()} maxLength={1} />
          <button onClick={guess} style={{ ...c.btn, width: 50, padding: 0 }}>→</button>
        </div>
      )}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap", justifyContent: "center", marginBottom: 10 }}>
        {wrong.map(ch => <span key={ch} style={{ color: "#ef4444", fontSize: 15, fontWeight: 700 }}>{ch}</span>)}
      </div>
      {(won || lost) && (
        <button onClick={() => { if (won) { setCoins(cx => cx + 20); showT("+20 coin! 🔤", "ok"); } setWi(i => (i + 1) % WORDS.length); setGuessed([]); setWrong([]); }} style={c.btn}>
          Növbəti →
        </button>
      )}
    </div>
  );
}

// ── STORE ────────────────────────────────────────────────────────
function StoreTab({ coins, isVip, setCoins, setIsVip, ghost, setGhost, showT, openDep, me }) {
  const [ref, setRef]     = useState("");
  const [copied, setCopied] = useState(false);
  const myRef = `TEPIS-${me?.name?.split(" ")[0]?.toUpperCase() || "USER"}`;

  return (
    <div style={c.page}>
      <p style={c.ptitle}>🛍 Mağaza</p>

      {/* balance */}
      <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.16)", borderRadius: 16, padding: "13px 15px", display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <span style={{ fontSize: 20 }}>◈</span>
        <div>
          <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 19, margin: 0 }}>{coins}</p>
          <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>AZT Coin</p>
        </div>
        <button onClick={openDep} style={{ marginLeft: "auto", ...c.btn, width: "auto", padding: "7px 14px", fontSize: 12 }}>+ Depozit et</button>
      </div>

      {/* vip banner */}
      {isVip && (
        <div style={{ background: "rgba(226,194,125,.06)", border: "1px solid rgba(226,194,125,.18)", borderRadius: 14, padding: "12px 15px", display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <span style={{ fontSize: 20 }}>👑</span>
          <div>
            <p style={{ color: "#fbbf24", fontWeight: 700, margin: 0 }}>VIP Üzvsünüz</p>
            <p style={{ color: "#92400e", fontSize: 11, margin: 0 }}>Sonsuz foto · Story VIP nişanı · Gizli rejim</p>
          </div>
        </div>
      )}

      {/* ghost */}
      {isVip && (
        <div style={{ marginBottom: 16 }}>
          <p style={c.slbl}>👻 Gizli Rejim</p>
          <div style={{ background: ghost ? "rgba(147,197,253,.05)" : "rgba(255,255,255,.025)", border: `1px solid ${ghost ? "rgba(147,197,253,.22)" : "rgba(255,255,255,.08)"}`, borderRadius: 13, padding: "12px 15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0 }}>Gizli rejim {ghost ? "aktivdir" : "deaktivdir"}</p>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0" }}>Siyahılarda görünməzsən</p>
            </div>
            <button onClick={() => { setGhost(!ghost); showT(ghost ? "Söndürüldü" : "Gizli rejim! 👻"); }}
              style={{ background: ghost ? "rgba(147,197,253,.12)" : "rgba(255,255,255,.07)", border: "none", borderRadius: 18, padding: "6px 14px", color: ghost ? "#93c5fd" : "#888", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
              {ghost ? "Söndür" : "Yandır"}
            </button>
          </div>
        </div>
      )}

      {/* coin packs */}
      <p style={c.slbl}>◈ Coin Paketlər</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {PACKS.map(pk => (
          <div key={pk.id} style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, padding: "12px 13px", display: "flex", alignItems: "center", position: "relative" }}>
            {pk.tag && <span style={{ position: "absolute", top: -8, right: 8, background: "#ef4444", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{pk.tag}</span>}
            <div style={{ flex: 1 }}>
              <p style={{ color: "#f9fafb", fontWeight: 700, margin: 0, fontSize: 14 }}>{pk.label}</p>
              <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>◈ {pk.coin} AZT Coin</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <button onClick={() => { setCoins(cx => cx + pk.coin); showT(`+${pk.coin} coin! ◈`, "ok"); }}
                style={{ background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 9, padding: "6px 12px", color: "#080812", fontWeight: 700, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
                {pk.azn} AZN
              </button>
              <button onClick={() => { if (coins < pk.coin) { showT("Coin kifayət deyil!", "err"); openDep(); return; } setCoins(cx => cx + pk.coin); showT(`+${pk.coin} coin! ◈`, "ok"); }}
                style={{ background: "rgba(226,194,125,.09)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 9, padding: "5px 10px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
                ◈ coin ilə
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* vip packs */}
      <p style={c.slbl}>👑 VIP Paketlər</p>
      <p style={{ color: "#6b7280", fontSize: 12, margin: "0 0 10px", lineHeight: 1.6 }}>Sonsuz foto · Story VIP nişanı · Gizli rejim · Prioritet uyğunlaşma</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {VIP.map(vp => (
          <div key={vp.id} style={{ background: "rgba(226,194,125,.04)", border: "1px solid rgba(226,194,125,.15)", borderRadius: 14, padding: "12px 13px", display: "flex", alignItems: "center", position: "relative" }}>
            {vp.tag && <span style={{ position: "absolute", top: -8, right: 8, background: "#7c3aed", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{vp.tag}</span>}
            <div style={{ flex: 1 }}>
              <p style={{ color: "#fbbf24", fontWeight: 700, margin: 0, fontSize: 14 }}>{vp.label}</p>
              <p style={{ color: "#92400e", fontSize: 11, margin: 0 }}>Sonsuz foto · Story VIP · Gizli rejim</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <button onClick={() => { setIsVip(true); showT("👑 VIP aktiv edildi!", "ok"); }}
                style={{ background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 9, padding: "6px 12px", color: "#080812", fontWeight: 700, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
                {vp.azn} AZN
              </button>
              <button onClick={() => { if (coins < vp.coin) { showT("Coin kifayət deyil!", "err"); openDep(); return; } setCoins(cx => cx - vp.coin); setIsVip(true); showT("👑 VIP aktiv edildi!", "ok"); }}
                style={{ background: "rgba(226,194,125,.09)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 9, padding: "5px 10px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
                ◈ {vp.coin} coin
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* referral */}
      <p style={c.slbl}>🔗 Dəvət et, Qazan!</p>
      <div style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 16, padding: 14, marginBottom: 28 }}>
        <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 10px" }}>Hər dəvət üçün <b style={{ color: "#fbbf24" }}>50 coin</b>!</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <div style={{ flex: 1, background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.16)", borderRadius: 9, padding: "8px 12px", color: "#e2c27d", fontWeight: 700, fontSize: 13, letterSpacing: .6 }}>{myRef}</div>
          <button onClick={() => { setCopied(true); showT("Kod kopyalandı! 🔗"); setTimeout(() => setCopied(false), 2000); }}
            style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 9, padding: "0 12px", color: "#888", cursor: "pointer", fontSize: 16, fontFamily: "inherit" }}>
            {copied ? "✅" : "📋"}
          </button>
        </div>
        <input style={c.inp} placeholder="Dost kodunu daxil et..." value={ref} onChange={e => setRef(e.target.value)} />
        <button onClick={() => { if (ref.startsWith("TEPIS-") && ref.length > 8) { setCoins(cx => cx + 50); showT("+50 coin! 🎉", "ok"); setRef(""); } else showT("Yanlış kod!", "err"); }}
          style={{ ...c.btn, marginTop: 8 }}>
          Tətbiq et
        </button>
      </div>
    </div>
  );
}

// ── MY PROFILE ───────────────────────────────────────────────────
function MyProfile({ me, coins, isVip, ghost, myAv, setMyAv, myBio, setMyBio, friends, following, onProfile, showT }) {
  const [editBio, setEditBio] = useState(false);
  const [sec, setSec]         = useState("info");
  const fRef = useRef(null);
  const pick = e => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { setMyAv(ev.target.result); showT("Profil şəkli yeniləndi! 📸"); }; r.readAsDataURL(f); };
  const fUs = USERS.filter(u => friends.includes(u.id));
  const flUs = USERS.filter(u => following.includes(u.id));

  return (
    <div style={c.page}>
      {/* avatar */}
      <div style={{ textAlign: "center", marginBottom: 18 }}>
        <div onClick={() => fRef.current?.click()}
          style={{ width: 90, height: 90, borderRadius: "50%", background: "rgba(226,194,125,.08)", border: "2px solid rgba(226,194,125,.24)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", cursor: "pointer", position: "relative", overflow: "hidden" }}>
          {myAv ? <img src={myAv} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /> : <span style={{ fontSize: 42 }}>{me?.av}</span>}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,.52)", textAlign: "center", padding: "4px 0", fontSize: 12 }}>📷</div>
          {isVip && <span style={{ position: "absolute", top: -3, right: -3, fontSize: 20 }}>👑</span>}
          {ghost && <span style={{ position: "absolute", bottom: -2, left: -2, fontSize: 16 }}>👻</span>}
        </div>
        <input ref={fRef} type="file" accept="image/*" style={{ display: "none" }} onChange={pick} />
        <h2 style={{ color: "#f9fafb", fontSize: 21, fontWeight: 800, margin: "0 0 3px" }}>{me?.name}</h2>
        <p style={{ color: "#6b7280", fontSize: 12, margin: 0 }}>{me?.age} yaş · {me?.gender === "m" ? "Oğlan" : "Qız"}</p>
        {isVip && <div style={{ marginTop: 6 }}><span style={c.vtag}>👑 VIP</span></div>}
        {ghost && <p style={{ color: "#888", fontSize: 11, marginTop: 4 }}>👻 Gizli rejimdəsiniz</p>}
        <p style={{ color: "#e2c27d", fontSize: 13, margin: "7px 0 0", fontWeight: 700 }}>◈ {coins} AZT Coin</p>
      </div>

      {/* tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[["info","Məlumat"], ["dost",`Dostlar (${friends.length})`], ["izl",`İzlənilən (${following.length})`]].map(([k, l]) => (
          <button key={k} onClick={() => setSec(k)}
            style={{ flex: 1, background: sec === k ? "rgba(226,194,125,.08)" : "rgba(255,255,255,.025)", border: `1px solid ${sec === k ? "rgba(226,194,125,.3)" : "rgba(255,255,255,.08)"}`, borderRadius: 12, padding: "9px 4px", cursor: "pointer", fontFamily: "inherit" }}>
            <p style={{ color: sec === k ? "#e2c27d" : "#666", fontWeight: 700, margin: 0, fontSize: 11 }}>{l}</p>
          </button>
        ))}
      </div>

      {sec === "info" && (
        <>
          <p style={c.lbl}>Bio</p>
          {editBio ? (
            <>
              <textarea style={{ ...c.inp, minHeight: 70, resize: "none", marginBottom: 8 }} value={myBio} onChange={e => setMyBio(e.target.value)} placeholder="Özün haqqında yaz..." maxLength={160} />
              <button onClick={() => setEditBio(false)} style={c.btn}>Yadda saxla ✓</button>
            </>
          ) : (
            <div onClick={() => setEditBio(true)} style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 13px", cursor: "pointer", minHeight: 50, marginBottom: 16 }}>
              <p style={{ color: myBio ? "#d1d5db" : "#555", margin: 0, fontSize: 14 }}>{myBio || "Bio əlavə et... ✏️"}</p>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 14 }}>
            {[["💬","Mesaj","∞"],["🎮","Oyun","7"],["👥","Dost",friends.length],["◈","Coin",coins]].map(([ic, lb, vl]) => (
              <div key={lb} style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "13px 8px", textAlign: "center" }}>
                <span style={{ fontSize: 19 }}>{ic}</span>
                <p style={{ color: "#e2c27d", fontWeight: 800, margin: "5px 0 2px", fontSize: 14 }}>{vl}</p>
                <p style={{ color: "#6b7280", fontSize: 9, margin: 0 }}>{lb}</p>
              </div>
            ))}
          </div>
        </>
      )}
      {sec === "dost" && (
        <div>
          {fUs.length === 0 && <p style={c.muted}>Hələ dost yoxdur</p>}
          {fUs.map(u => (
            <div key={u.id} onClick={() => onProfile(u)}
              style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "11px 13px", marginBottom: 8, cursor: "pointer" }}>
              <span style={{ fontSize: 24 }}>{u.av}</span>
              <div style={{ flex: 1 }}>
                <p style={{ color: "#f9fafb", margin: 0, fontWeight: 600, fontSize: 13 }}>{u.name}</p>
                <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{u.online ? "🟢 Online" : "⚫ Offline"}</p>
              </div>
              {u.vip && <span style={c.vmini}>VIP</span>}
            </div>
          ))}
        </div>
      )}
      {sec === "izl" && (
        <div>
          {flUs.length === 0 && <p style={c.muted}>Hələ heç kimi izləmirsən</p>}
          {flUs.map(u => (
            <div key={u.id} onClick={() => onProfile(u)}
              style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "11px 13px", marginBottom: 8, cursor: "pointer" }}>
              <span style={{ fontSize: 24 }}>{u.av}</span>
              <div style={{ flex: 1 }}>
                <p style={{ color: "#f9fafb", margin: 0, fontWeight: 600, fontSize: 13 }}>{u.name}</p>
                <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{u.age} yaş</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── DEPOSIT PAGE ─────────────────────────────────────────────────
function DepositPage({ coins, onClose, onBuy }) {
  const [method, setMethod] = useState(null);
  const [amount, setAmount] = useState(null);
  const [step, setStep]     = useState(1);
  const VISA   = "4169 7388 0012 3456";
  const IBAN   = "AZ29NABZ01350100000000001944";
  const CRYPTO = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";
  const AMTS   = [{ azn: "1.00", coin: 100 }, { azn: "5.00", coin: 600 }, { azn: "10.00", coin: 1300 }, { azn: "20.00", coin: 2800, tag: "Sərfəli" }];

  return (
    <div style={c.wrap}>
      <div style={{ overflowY: "auto", flex: 1, padding: "18px 15px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,.06)", border: "none", borderRadius: 9, padding: "7px 12px", color: "#f9fafb", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>←</button>
          <p style={{ color: "#f9fafb", fontSize: 17, fontWeight: 700, margin: 0 }}>◈ Depozit et</p>
        </div>
        <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.16)", borderRadius: 14, padding: "12px 15px", display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
          <span>◈</span>
          <span style={{ color: "#fbbf24", fontWeight: 800, fontSize: 18 }}>{coins} AZT</span>
          <span style={{ color: "#6b7280", fontSize: 12 }}>cari balans</span>
        </div>

        {step === 1 && (
          <>
            <p style={c.slbl}>Məbləğ seç</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
              {AMTS.map(a => (
                <button key={a.coin} onClick={() => setAmount(a)}
                  style={{ background: amount?.coin === a.coin ? "rgba(226,194,125,.12)" : "rgba(255,255,255,.04)", border: `1px solid ${amount?.coin === a.coin ? "rgba(226,194,125,.32)" : "rgba(255,255,255,.09)"}`, borderRadius: 14, padding: "14px 10px", cursor: "pointer", textAlign: "center", fontFamily: "inherit", position: "relative" }}>
                  {a.tag && <span style={{ position: "absolute", top: -7, right: 6, background: "#ef4444", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{a.tag}</span>}
                  <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 17, margin: "0 0 2px" }}>{a.azn} AZN</p>
                  <p style={{ color: "#9ca3af", fontSize: 11, margin: 0 }}>◈ {a.coin} Coin</p>
                </button>
              ))}
            </div>
            <p style={c.slbl}>Ödəniş üsulu</p>
            {[
              { k: "visa",   icon: "💳", t: "Visa / MasterCard",  s: "Bank kartı ilə ödəniş"          },
              { k: "azt",    icon: "🏦", t: "AZT Bank (IBAN)",    s: "Bank hesabından köçürmə"         },
              { k: "crypto", icon: "₿",  t: "Kripto (AZT Coin)",  s: "TRC-20 USDT · Tron şəbəkəsi"    },
            ].map(m => (
              <button key={m.k} onClick={() => { if (!amount) return; setMethod(m.k); setStep(2); }}
                style={{ background: method === m.k ? "rgba(226,194,125,.07)" : "rgba(255,255,255,.03)", border: `1px solid ${method === m.k ? "rgba(226,194,125,.22)" : "rgba(255,255,255,.08)"}`, borderRadius: 14, padding: "13px 15px", cursor: "pointer", display: "flex", alignItems: "center", width: "100%", fontFamily: "inherit", marginBottom: 8 }}>
                <span style={{ fontSize: 22 }}>{m.icon}</span>
                <div style={{ flex: 1, textAlign: "left", marginLeft: 12 }}>
                  <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{m.t}</p>
                  <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{m.s}</p>
                </div>
                <span style={{ color: "#555" }}>→</span>
              </button>
            ))}
            {!amount && <p style={{ color: "#ef4444", textAlign: "center", fontSize: 12, marginTop: 6 }}>Zəhmət olmasa məbləğ seçin</p>}
          </>
        )}

        {step === 2 && method === "visa" && (
          <div>
            <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 14, padding: "15px 16px", marginBottom: 12 }}>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 5px" }}>Bu karta ödəniş edin:</p>
              <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 17, letterSpacing: 2, margin: "0 0 4px" }}>{VISA}</p>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: 0 }}>Məbləğ: <b style={{ color: "#f9fafb" }}>{amount?.azn} AZN</b></p>
            </div>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 15px", marginBottom: 14 }}>
              <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.8, margin: 0 }}>
                1. Yuxarıdakı karta <b>{amount?.azn} AZN</b> köçürün<br />
                2. Ödəniş çekinin şəklini bizə göndərin<br />
                3. 5–10 dəq. ərzində balansınız artırılacaq ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={c.btn}>✅ Çek göndərildi (simulasiya)</button>
            <button onClick={() => setStep(1)} style={{ ...c.ghost, marginTop: 8 }}>← Geri</button>
          </div>
        )}

        {step === 2 && method === "azt" && (
          <div>
            <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 14, padding: "15px 16px", marginBottom: 12 }}>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 5px" }}>AZT Bank IBAN:</p>
              <p style={{ color: "#fbbf24", fontWeight: 700, fontSize: 13, margin: "0 0 4px", wordBreak: "break-all" }}>{IBAN}</p>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: 0 }}>Məbləğ: <b style={{ color: "#f9fafb" }}>{amount?.azn} AZN</b></p>
            </div>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 15px", marginBottom: 14 }}>
              <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.8, margin: 0 }}>
                1. IBAN-a <b>{amount?.azn} AZN</b> köçürün<br />
                2. Köçürmə çekini şəkil kimi bizə göndərin<br />
                3. Balansınız qısa müddətdə artırılacaq ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={c.btn}>✅ Köçürüldü (simulasiya)</button>
            <button onClick={() => setStep(1)} style={{ ...c.ghost, marginTop: 8 }}>← Geri</button>
          </div>
        )}

        {step === 2 && method === "crypto" && (
          <div>
            <div style={{ background: "rgba(16,185,129,.06)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 14, padding: "15px 16px", marginBottom: 12 }}>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 4px" }}>🔐 Kripto Cüzdan Ünvanı (TRC-20 · Tron)</p>
              <p style={{ color: "#10b981", fontWeight: 700, fontSize: 12, margin: "0 0 5px", wordBreak: "break-all" }}>{CRYPTO}</p>
              <p style={{ color: "#9ca3af", fontSize: 11, margin: 0 }}>Şəbəkə: <b style={{ color: "#f9fafb" }}>TRC-20</b> · Məbləğ: <b style={{ color: "#f9fafb" }}>${amount?.azn} USDT</b></p>
            </div>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 15px", marginBottom: 14 }}>
              <p style={{ color: "#fbbf24", fontSize: 12, fontWeight: 700, margin: "0 0 7px" }}>⚠️ Vacib:</p>
              <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.8, margin: 0 }}>
                1. Yalnız <b>TRC-20 (Tron)</b> şəbəkəsindən istifadə edin<br />
                2. ERC-20 ilə göndərməyin — coinlər itirilər!<br />
                3. Txid (tranzaksiya ID-ni) bizə göndərin<br />
                4. 1–3 blok sonra aktivləşir ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={c.btn}>✅ Ödədim (simulasiya)</button>
            <button onClick={() => setStep(1)} style={{ ...c.ghost, marginTop: 8 }}>← Geri</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── COMMON STYLES ────────────────────────────────────────────────
const c = {
  wrap:   { background: "#080812", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column", fontFamily: "'Georgia',serif", overflowX: "hidden" },
  body:   { flex: 1, overflowY: "auto", paddingBottom: 74 },
  page:   { padding: "16px 15px 0" },
  ptitle: { color: "#f9fafb", fontSize: 21, fontWeight: 800, margin: "0 0 16px", letterSpacing: -.5 },
  nav:    { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(8,8,18,.97)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,.06)", display: "flex", zIndex: 100 },
  nb:     { flex: 1, background: "none", border: "none", cursor: "pointer", padding: "10px 2px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, position: "relative", fontFamily: "inherit" },
  dot:    { position: "absolute", top: 7, right: "16%", width: 7, height: 7, background: "#ef4444", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "#fff", fontWeight: 700 },
  toast:  { position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)", borderRadius: 22, padding: "10px 20px", color: "#fff", fontWeight: 700, fontSize: 13, zIndex: 9999, boxShadow: "0 6px 28px rgba(0,0,0,.6)", maxWidth: "90%", textAlign: "center", whiteSpace: "nowrap" },
  // register
  regBg:  { minHeight: "100vh", background: "radial-gradient(ellipse at 20% 10%,rgba(226,194,125,.12) 0%,transparent 50%),radial-gradient(ellipse at 80% 90%,rgba(240,160,96,.08) 0%,transparent 50%),#080812", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, fontFamily: "'Georgia',serif" },
  regBox: { width: "100%", maxWidth: 390, background: "rgba(12,12,28,.97)", borderRadius: 26, padding: 28, border: "1px solid rgba(226,194,125,.14)", boxShadow: "0 0 80px rgba(226,194,125,.07),0 40px 80px rgba(0,0,0,.7)" },
  logo:   { width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,#e2c27d,#f0a060)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 900, color: "#080812", margin: "0 auto 10px", boxShadow: "0 0 32px rgba(226,194,125,.3)" },
  brand:  { fontSize: 44, fontWeight: 900, background: "linear-gradient(135deg,#e2c27d,#f9fafb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", margin: 0, letterSpacing: -2, lineHeight: 1 },
  btn:    { background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 13, padding: "13px 18px", color: "#080812", fontSize: 14, fontWeight: 800, cursor: "pointer", width: "100%", fontFamily: "inherit" },
  ghost:  { background: "none", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "10px", color: "#666", cursor: "pointer", fontSize: 13, width: "100%", fontFamily: "inherit" },
  lbl:    { color: "#6b7280", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, margin: "0 0 6px", textTransform: "uppercase" },
  inp:    { width: "100%", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "11px 13px", color: "#f9fafb", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit" },
  // shared
  slbl:   { color: "#4b5563", fontSize: 10, fontWeight: 700, letterSpacing: 1.4, margin: "0 0 9px", textTransform: "uppercase" },
  muted:  { color: "#374151", fontSize: 13, textAlign: "center", padding: "14px 0" },
  panel:  { background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.12)", borderRadius: 16, padding: 12, marginBottom: 12 },
  ptit:   { color: "#e2c27d", fontWeight: 700, margin: "0 0 10px", fontSize: 13 },
  iconBtn:{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "9px 13px", color: "#f9fafb", cursor: "pointer", fontSize: 18, fontFamily: "inherit" },
  vtag:   { background: "linear-gradient(90deg,#e2c27d,#f0a060)", color: "#080812", borderRadius: 18, padding: "3px 11px", fontSize: 11, fontWeight: 700, display: "inline-block" },
  vmini:  { background: "linear-gradient(90deg,#e2c27d,#f0a060)", borderRadius: 5, padding: "1px 5px", fontSize: 9, color: "#080812", fontWeight: 700 },
};

