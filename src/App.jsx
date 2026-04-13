import { useState, useRef, useEffect, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";

const sb = createClient(
  "https://ccbngwselexmpcqvakiy.supabase.co",
  "sb_publishable_skQ7OP9hTOcX_n8K56mF7w_rd2L8vIU"
);

function mkId() { return Math.random().toString(36).slice(2,10) + Date.now().toString(36); }
function tStr(ts) {
  if (!ts) return "";
  try { const d = new Date(ts); return `${d.getHours()}:${String(d.getMinutes()).padStart(2,"0")}`; }
  catch { return ""; }
}
function userEm(u) { return u?.gender === "m" ? "👨" : "👩"; }

const GIFTS=[
  {id:1,em:"🌹",name:"Qızılgül",coin:10},{id:2,em:"🌸",name:"Çiçək",coin:15},
  {id:3,em:"🍭",name:"Şirin",coin:8},{id:4,em:"🍫",name:"Şokolad",coin:20},
  {id:5,em:"🍓",name:"Çiyələk",coin:12},{id:6,em:"🎂",name:"Tort",coin:50},
  {id:7,em:"🎁",name:"Hədiyyə",coin:30},{id:8,em:"🌙",name:"Ay",coin:60},
  {id:9,em:"⭐",name:"Ulduz",coin:40},{id:10,em:"🧸",name:"Ayıcıq",coin:100},
  {id:11,em:"💎",name:"Brilliant",coin:500},{id:12,em:"👑",name:"Tac",coin:300},
  {id:13,em:"🏆",name:"Kubok",coin:200},{id:14,em:"🚀",name:"Raket",coin:150},
  {id:15,em:"🦄",name:"Unicorn",coin:250},{id:16,em:"🌺",name:"Ləçək",coin:18},
  {id:17,em:"🌻",name:"Günəbaxan",coin:28},{id:18,em:"💐",name:"Buket",coin:80},
  {id:19,em:"🌈",name:"Göy qurşağı",coin:90},{id:20,em:"🎵",name:"Musiqi",coin:35},
];
const PACKS=[
  {id:1,coin:100,azn:"0.99",label:"100 Coin",tag:null},
  {id:2,coin:500,azn:"3.99",label:"500 Coin",tag:"Populyar"},
  {id:3,coin:1200,azn:"7.99",label:"1200 Coin",tag:"Sərfəli"},
];
const VIPS=[
  {id:1,coin:499,azn:"4.99",label:"VIP 1 Ay",tag:null},
  {id:2,coin:1199,azn:"11.99",label:"VIP 3 Ay",tag:"Tövsiyə"},
];
const QUIZ=[
  {q:"Azərbaycanın paytaxtı?",opts:["Gəncə","Bakı","Sumqayıt","Lənkəran"],a:1},
  {q:"2+2×2=?",opts:["8","6","4","5"],a:1},
  {q:"Ən böyük okean?",opts:["Atlantik","Hind","Sakit","Arktik"],a:2},
  {q:"Su neçə dərəcədə qaynayır?",opts:["90","95","100","105"],a:2},
  {q:"Ən böyük planet?",opts:["Saturn","Yupiter","Uran","Neptun"],a:1},
];
const MEMV=["🌹","🎵","⭐","🦋","🍓","🏆","🌙","💎"];
const WORDS=[{w:"BAKI",h:"Azərbaycanın paytaxtı"},{w:"NEFT",h:"Qara qızıl"},{w:"DOST",h:"Yaxın insan"}];
const BGS=["#1a3a5c","#2a1a4e","#1a3a2a","#3a1a1a","#2a1a3a","#1a2a3a"];

// ── Styles ────────────────────────────────────────────────────
const S={
  app:{background:"#080812",minHeight:"100vh",maxWidth:430,margin:"0 auto",display:"flex",flexDirection:"column",fontFamily:"Georgia,serif",overflowX:"hidden"},
  scr:{flex:1,overflowY:"auto",paddingBottom:76},
  pg:{padding:"16px 15px 0"},
  nav:{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"rgba(8,8,18,.97)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(255,255,255,.07)",display:"flex",zIndex:100},
  nb:{flex:1,background:"none",border:"none",cursor:"pointer",padding:"10px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,fontFamily:"Georgia,serif"},
  ndot:{position:"absolute",top:6,right:"14%",width:7,height:7,background:"#ef4444",borderRadius:"50%"},
  toast:{position:"fixed",top:14,left:"50%",transform:"translateX(-50%)",borderRadius:22,padding:"10px 20px",color:"#fff",fontWeight:700,fontSize:13,zIndex:9999,maxWidth:"88%",textAlign:"center",boxShadow:"0 4px 20px rgba(0,0,0,.5)"},
  regBg:{minHeight:"100vh",background:"radial-gradient(ellipse at 20% 10%,rgba(226,194,125,.12) 0%,transparent 50%),#080812",display:"flex",alignItems:"center",justifyContent:"center",padding:16,fontFamily:"Georgia,serif"},
  regBox:{width:"100%",maxWidth:390,background:"rgba(12,12,28,.97)",borderRadius:26,padding:28,border:"1px solid rgba(226,194,125,.14)"},
  logo:{width:64,height:64,borderRadius:"50%",background:"linear-gradient(135deg,#e2c27d,#f0a060)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,fontWeight:900,color:"#080812",margin:"0 auto 10px"},
  brand:{fontSize:44,fontWeight:900,background:"linear-gradient(135deg,#e2c27d,#f9fafb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",margin:0,letterSpacing:-2,lineHeight:1},
  btn:{background:"linear-gradient(135deg,#e2c27d,#f0a060)",border:"none",borderRadius:13,padding:"13px 18px",color:"#080812",fontSize:14,fontWeight:800,cursor:"pointer",width:"100%",fontFamily:"inherit"},
  bsm:{background:"linear-gradient(135deg,#e2c27d,#f0a060)",border:"none",borderRadius:10,padding:"7px 13px",color:"#080812",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"},
  ghost:{background:"none",border:"1px solid rgba(255,255,255,.1)",borderRadius:11,padding:"10px",color:"#666",cursor:"pointer",fontSize:13,width:"100%",fontFamily:"inherit"},
  lbl:{color:"#6b7280",fontSize:11,fontWeight:700,letterSpacing:1.2,margin:"0 0 6px",textTransform:"uppercase"},
  inp:{width:"100%",background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",borderRadius:11,padding:"11px 13px",color:"#f9fafb",fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:"inherit"},
  slbl:{color:"#4b5563",fontSize:10,fontWeight:700,letterSpacing:1.4,margin:"0 0 8px",textTransform:"uppercase"},
  muted:{color:"#374151",fontSize:13,textAlign:"center",padding:"20px 0"},
  panel:{background:"rgba(12,12,28,.98)",border:"1px solid rgba(226,194,125,.12)",borderRadius:16,padding:14,marginBottom:12},
  pt:{color:"#e2c27d",fontWeight:700,margin:"0 0 10px",fontSize:13},
  iBtn:{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",borderRadius:11,padding:"9px 13px",color:"#f9fafb",cursor:"pointer",fontSize:18,fontFamily:"inherit"},
  vtag:{background:"linear-gradient(90deg,#e2c27d,#f0a060)",color:"#080812",borderRadius:18,padding:"3px 10px",fontSize:11,fontWeight:700,display:"inline-block"},
  vm:{background:"linear-gradient(90deg,#e2c27d,#f0a060)",borderRadius:5,padding:"1px 5px",fontSize:9,color:"#080812",fontWeight:700},
  ptit:{color:"#f9fafb",fontSize:21,fontWeight:800,margin:"0 0 16px"},
  card:{background:"rgba(255,255,255,.025)",border:"1px solid rgba(255,255,255,.07)",borderRadius:14,padding:"12px 13px",marginBottom:8},
};

// ── ROOT ──────────────────────────────────────────────────────
export default function App() {
  const [page,    setPage]    = useState("loading");
  const [me,      setMe]      = useState(null);
  const [tab,     setTab]     = useState(0);
  const [coins,   setCoinsL]  = useState(600);
  const [isVip,   setIsVipL]  = useState(false);
  const [ghost,   setGhostL]  = useState(false);
  const [myAv,    setMyAvL]   = useState(null);
  const [myBio,   setMyBioL]  = useState("");
  const [users,   setUsers]   = useState([]);
  const [friends, setFriends] = useState([]);
  const [sentReq, setSentReq] = useState([]);
  const [notifs,  setNotifs]  = useState([]);
  const [stories, setStories] = useState([]);
  const [chatMap, setChatMap] = useState({});
  const [photoLog,setPhotoLog]= useState({});
  const [mf,      setMf]      = useState(null);
  const [matched, setMatched] = useState(null);
  const [sq,      setSq]      = useState("");
  const [ov,      setOv]      = useState(null);
  const [toast,   setToast]   = useState(null);
  const myId = useRef(null);
  const chans = useRef({});

  const T = (msg, type="ok") => { setToast({msg,type}); setTimeout(()=>setToast(null),2600); };

  // ── Init: load or create user ──
  useEffect(() => {
    let id = localStorage.getItem("tepish_uid");
    if (!id) { id = mkId(); localStorage.setItem("tepish_uid", id); }
    myId.current = id;

    sb.from("users").select("*").eq("id", id).maybeSingle().then(({ data, error }) => {
      if (data) {
        setMe(data);
        setCoinsL(data.coins ?? 600);
        setIsVipL(data.is_vip ?? false);
        setGhostL(data.ghost ?? false);
        setMyAvL(data.avatar ?? null);
        setMyBioL(data.bio ?? "");
        sb.from("users").update({ online: true }).eq("id", id);
        setPage("main");
      } else {
        setPage("reg");
      }
    });

    window.addEventListener("beforeunload", () => {
      if (myId.current) sb.from("users").update({ online: false }).eq("id", myId.current);
    });
  }, []);

  // ── Load users realtime ──
  useEffect(() => {
    if (page !== "main") return;
    const load = () => {
      sb.from("users").select("*")
        .neq("id", myId.current)
        .eq("ghost", false)
        .order("created_at", { ascending: false })
        .limit(50)
        .then(({ data }) => { if (data) setUsers(data); });
    };
    load();
    const ch = sb.channel("users_ch")
      .on("postgres_changes", { event: "*", schema: "public", table: "users" }, () => load())
      .subscribe();
    return () => { sb.removeChannel(ch); };
  }, [page]);

  // ── Load stories realtime ──
  useEffect(() => {
    if (page !== "main") return;
    const loadStories = () => {
      // Load stories visible to me:
      // - audience="everyone" → always visible
      // - audience="friends" → only if I'm in their friends list
      sb.from("stories").select("*")
        .order("created_at", { ascending: false })
        .limit(50)
        .then(({ data }) => {
          if (!data) return;
          // Filter: show my own + everyone's + friends-only if I'm friend
          const visible = data.filter(s => {
            if (s.uid === myId.current) return true;
            if (s.audience === "friends") return friends.includes(s.uid);
            return true; // audience="everyone"
          });
          setStories(visible);
        });
    };
    loadStories();
    const ch = sb.channel("stories_ch")
      .on("postgres_changes", { event: "*", schema: "public", table: "stories" }, () => loadStories())
      .subscribe();
    return () => { sb.removeChannel(ch); };
  }, [page, friends]);

  // ── Load notifications realtime ──
  useEffect(() => {
    if (!myId.current || page !== "main") return;
    const load = () => {
      sb.from("notifications").select("*")
        .eq("to_id", myId.current)
        .order("created_at", { ascending: false })
        .limit(20)
        .then(({ data }) => { if (data) setNotifs(data); });
    };
    load();
    const ch = sb.channel("notif_ch")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications",
        filter: `to_id=eq.${myId.current}` }, () => load())
      .subscribe();
    return () => { sb.removeChannel(ch); };
  }, [page]);

  // ── Load friends ──
  useEffect(() => {
    if (!myId.current || page !== "main") return;
    sb.from("friend_requests").select("*")
      .or(`from_id.eq.${myId.current},to_id.eq.${myId.current}`)
      .then(({ data }) => {
        if (!data) return;
        setFriends(data.filter(r => r.status === "accepted")
          .map(r => r.from_id === myId.current ? r.to_id : r.from_id));
        setSentReq(data.filter(r => r.from_id === myId.current && r.status === "pending")
          .map(r => r.to_id));
      });
  }, [page]);

  // ── DB helpers ──
  const upMe = async (f) => { await sb.from("users").update(f).eq("id", myId.current); };
  const setCoins = async (v) => { setCoinsL(v); await upMe({ coins: v }); };
  const setIsVip = async (v) => { setIsVipL(v); await upMe({ is_vip: v }); };
  const setGhost = async (v) => { setGhostL(v); await upMe({ ghost: v }); };
  const setMyBio = async (v) => { setMyBioL(v); await upMe({ bio: v }); };

  // ── Upload to Supabase Storage ──
  const uploadFile = async (file, path) => {
    try {
      const { error } = await sb.storage.from("tepish").upload(path, file, { upsert: true });
      if (error) { T("Yükləmə xətası: " + error.message, "err"); return null; }
      const { data } = sb.storage.from("tepish").getPublicUrl(path);
      return data?.publicUrl || null;
    } catch (e) { T("Yükləmə xətası!", "err"); return null; }
  };

  const uploadAvatar = async (file) => {
    T("Yüklənir...");
    const url = await uploadFile(file, `avatars/${myId.current}`);
    if (!url) return;
    setMyAvL(url);
    await upMe({ avatar: url });
    T("Profil şəkli yeniləndi! 📸", "ok");
  };

  // ── Register ──
  const doReg = async (name, gender, age) => {
    setPage("loading");
    const d = {
      id: myId.current, name: name.trim(), gender, age: parseInt(age),
      bio: "", avatar: null, coins: 600, is_vip: false, ghost: false,
      online: true, av: gender === "m" ? "👨" : "👩"
    };
    const { error } = await sb.from("users").insert(d);
    if (error) { T("Qeydiyyat xətası: " + error.message, "err"); setPage("reg"); return; }
    setMe(d); setCoinsL(600); setPage("main");
    T("Xoş gəldin! 🎉 600 AZT Coin hədiyyə!", "ok");
  };

  // ── Friend request ──
  const sendReq = async (u) => {
    if (sentReq.includes(u.id) || friends.includes(u.id)) return;
    setSentReq(p => [...p, u.id]);
    await sb.from("friend_requests").insert({
      id: `${myId.current}_${u.id}`, from_id: myId.current,
      from_name: me?.name, to_id: u.id, to_name: u.name, status: "pending"
    });
    await sb.from("notifications").insert({
      to_id: u.id, from_id: myId.current, from_name: me?.name,
      text: `${me?.name} sənə dostluq istəyi göndərdi! 👋`, type: "request", read: false
    });
    T(`${u.name}-ə istək göndərildi 📨`);
  };

  // ── Open chat ──
  const openChat = (user) => {
    const cid = [myId.current, user.id].sort().join("_");
    sb.from("messages").select("*").eq("chat_id", cid)
      .order("created_at", { ascending: true }).limit(80)
      .then(({ data }) => { if (data) setChatMap(p => ({ ...p, [user.id]: data })); });
    if (!chans.current[cid]) {
      const ch = sb.channel(`chat_${cid}`)
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages",
          filter: `chat_id=eq.${cid}` },
          pl => setChatMap(p => ({ ...p, [user.id]: [...(p[user.id] || []), pl.new] })))
        .subscribe();
      chans.current[cid] = ch;
    }
    setOv({ type: "chat", data: user });
  };

  // ── Send message ──
  const sendMsg = async (u, text) => {
    const cid = [myId.current, u.id].sort().join("_");
    await sb.from("messages").insert({
      chat_id: cid, from_id: myId.current, to_id: u.id, text, type: "text"
    });
  };

  // ── Send photo ──
  const sendPhoto = async (u, file) => {
    const key = `${u.id}_${new Date().toDateString()}`;
    const cnt = photoLog[key] || 0;
    if (cnt >= 3 && !isVip) {
      if (coins < 50) { T("Coin kifayət deyil!", "err"); setOv({ type: "deposit" }); return; }
      await setCoins(coins - 50); T("Əlavə foto: -50 coin");
    }
    setPhotoLog(p => ({ ...p, [key]: cnt + 1 }));
    T("Foto yüklənir...");
    const url = await uploadFile(file, `photos/${myId.current}/${Date.now()}`);
    if (!url) return;
    const cid = [myId.current, u.id].sort().join("_");
    await sb.from("messages").insert({
      chat_id: cid, from_id: myId.current, to_id: u.id,
      text: "📸 Foto", type: "photo", photo_url: url
    });
    T(`Foto göndərildi! (${Math.min(cnt+1,3)}/3 pulsuz)`);
  };

  // ── Send gift ──
  const sendGift = async (u, g) => {
    if (coins < g.coin) { T("Coin kifayət deyil!", "err"); setOv({ type: "deposit" }); return; }
    await setCoins(coins - g.coin);
    const earn = Math.floor(g.coin * 0.7);
    const { data: rd } = await sb.from("users").select("coins").eq("id", u.id).maybeSingle();
    if (rd) await sb.from("users").update({ coins: (rd.coins || 0) + earn }).eq("id", u.id);
    const cid = [myId.current, u.id].sort().join("_");
    await sb.from("messages").insert({
      chat_id: cid, from_id: myId.current, to_id: u.id,
      text: `${g.em} ${g.name} hədiyyə etdim!`, type: "gift", gift: g
    });
    await sb.from("notifications").insert({
      to_id: u.id, from_id: myId.current, from_name: me?.name,
      text: `${me?.name} sənə ${g.em} ${g.name} hədiyyə etdi! (+${earn} coin)`,
      type: "gift", read: false
    });
    T(`${g.em} Göndərildi! -${g.coin} coin`, "ok");
  };

  // ── Random match ──
  const doMatch = async () => {
    if (coins < 25) { T("Coin kifayət deyil!", "err"); setOv({ type: "deposit" }); return; }
    const pool = users.filter(u => mf ? u.gender === mf : true);
    if (!pool.length) { T("Aktiv istifadəçi yoxdur 😔", "err"); return; }
    setMatched(pool[Math.floor(Math.random() * pool.length)]);
    await setCoins(coins - 25);
    T("Tapıldı! -25 coin");
  };

  const doSkip = async () => {
    if (coins < 25) { T("Coin lazımdır!", "err"); return; }
    const pool = users.filter(u => mf ? u.gender === mf : true).filter(u => u.id !== matched?.id);
    if (!pool.length) { setMatched(null); return; }
    setMatched(pool[Math.floor(Math.random() * pool.length)]);
    await setCoins(coins - 25);
    T("Yeni tanış! -25 coin");
  };

  // ── Add story ──
  const addStory = async (file, caption, bg, audience) => {
    let imgUrl = null;
    if (file) {
      T("Şəkil yüklənir...");
      imgUrl = await uploadFile(file, `stories/${myId.current}/${Date.now()}`);
      if (!imgUrl) return;
    }
    if (!imgUrl && !caption.trim()) { T("Şəkil və ya mətn daxil et!", "err"); return; }
    await sb.from("stories").insert({
      uid: myId.current, uname: me?.name,
      uav: me?.av || userEm(me),
      vip: isVip, img_url: imgUrl, caption, bg,
      likes: 0, liked_by: [], views: [],
      audience: audience || "everyone"
    });
    T("Story paylaşıldı! 📖", "ok");
  };

  // ── Like story ──
  const likeStory = async (st) => {
    const liked = (st.liked_by || []).includes(myId.current);
    await sb.from("stories").update({
      likes: liked ? Math.max(0, st.likes - 1) : st.likes + 1,
      liked_by: liked
        ? (st.liked_by || []).filter(i => i !== myId.current)
        : [...(st.liked_by || []), myId.current]
    }).eq("id", st.id);
  };

  // ── View story (record viewer name, not id) ──
  const viewStory = async (st) => {
    // Record viewer using their NAME (so it displays correctly)
    const viewerName = me?.name || "İstifadəçi";
    const alreadyViewed = (st.views || []).some(v =>
      typeof v === "string" ? v === viewerName : v === myId.current
    );
    if (!alreadyViewed) {
      await sb.from("stories").update({
        views: [...(st.views || []), viewerName]
      }).eq("id", st.id);
    }
    setOv({ type: "story", data: st });
  };

  // ── Mark notifs read ──
  const markRead = async () => {
    await sb.from("notifications").update({ read: true })
      .eq("to_id", myId.current).eq("read", false);
    setNotifs(p => p.map(n => ({ ...n, read: true })));
  };

  const unread = notifs.filter(n => !n.read).length;

  // Search: filter by name prefix OR partial match
  const searched = sq.trim().length > 0
    ? users.filter(u => u.name?.toLowerCase().includes(sq.toLowerCase()))
    : [];

  const tbg = toast?.type === "err" ? "#ef4444" : "#10b981";

  // ── Loading ──
  if (page === "loading") return (
    <div style={{ background: "#080812", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, fontFamily: "Georgia,serif" }}>
      <div style={{ ...S.logo, width: 72, height: 72, fontSize: 32 }}>T</div>
      <p style={{ color: "#e2c27d", fontSize: 16 }}>Yüklənir...</p>
    </div>
  );

  if (page === "reg") return <RegPage onDone={doReg} />;

  // ── Overlays ──
  if (ov?.type === "deposit") return (
    <DepositPage coins={coins} onClose={() => setOv(null)}
      onBuy={async amt => { await setCoins(coins + amt); T(`+${amt} coin! 🎉`); setOv(null); }} />
  );

  if (ov?.type === "story") {
    const live = stories.find(s => s.id === ov.data.id) || ov.data;
    const idx = stories.findIndex(s => s.id === ov.data.id);
    const isOwner = live.uid === myId.current;
    return <StoryViewer story={live} idx={idx} total={stories.length}
      myId={myId.current} isOwner={isOwner}
      onClose={() => setOv(null)}
      onNext={() => idx < stories.length - 1 ? setOv({ type: "story", data: stories[idx + 1] }) : setOv(null)}
      onPrev={() => idx > 0 && setOv({ type: "story", data: stories[idx - 1] })}
      onLike={() => likeStory(live)} />;
  }

  if (ov?.type === "profile") return (
    <ProfileView user={ov.data} myId={myId.current} friends={friends} sentReq={sentReq} coins={coins}
      onBack={() => setOv(null)} onReq={() => sendReq(ov.data)}
      onMsg={u => { openChat(u); }}
      onGift={(u, g) => sendGift(u, g)}
      showT={T} openDep={() => setOv({ type: "deposit" })} />
  );

  if (ov?.type === "chat") return (
    <ChatPage user={ov.data} myId={myId.current}
      messages={chatMap[ov.data.id] || []}
      photoCnt={photoLog[`${ov.data.id}_${new Date().toDateString()}`] || 0}
      coins={coins} isVip={isVip}
      onBack={() => setOv(null)}
      onSend={t => sendMsg(ov.data, t)}
      onPhoto={f => sendPhoto(ov.data, f)}
      onGift={g => sendGift(ov.data, g)}
      openDep={() => setOv({ type: "deposit" })} />
  );

  const TABS = ["🏠","▶","🎮","🛍","💬","👤"];
  const TLBL = ["Kəşf","Stori","Oyunlar","Mağaza","Mesaj","Profil"];

  return (
    <div style={S.app}>
      {toast && <div style={{ ...S.toast, background: tbg }}>{toast.msg}</div>}
      <div style={S.scr}>
        {tab===0 && <HomeTab me={me} coins={coins} ghost={ghost}
          mf={mf} setMf={setMf} matched={matched} setMatched={setMatched}
          onMatch={doMatch} onSkip={doSkip}
          sq={sq} setSq={setSq} searched={searched}
          users={users} friends={friends} sentReq={sentReq}
          notifs={notifs} unread={unread} stories={stories} myId={myId.current}
          onViewStory={viewStory} onMarkRead={markRead}
          onProfile={u => setOv({ type: "profile", data: u })}
          onChat={openChat} onReq={sendReq} />}
        {tab===1 && <StoriesTab me={me} myId={myId.current} isVip={isVip}
          stories={stories} friends={friends}
          onView={viewStory} onAdd={addStory} onLike={likeStory} />}
        {tab===2 && <GamesTab coins={coins} setCoins={setCoins} showT={T} />}
        {tab===3 && <StoreTab coins={coins} isVip={isVip} setCoins={setCoins} setIsVip={setIsVip}
          ghost={ghost} setGhost={setGhost} showT={T}
          openDep={() => setOv({ type: "deposit" })} me={me} />}
        {tab===4 && <MsgsTab myId={myId.current} users={users} onOpen={u => openChat(u)} />}
        {tab===5 && <MyProfileTab me={me} myId={myId.current} coins={coins} isVip={isVip} ghost={ghost}
          myAv={myAv} uploadAvatar={uploadAvatar}
          myBio={myBio} setMyBio={setMyBio}
          friends={friends} users={users}
          onProfile={u => setOv({ type: "profile", data: u })} showT={T} />}
      </div>
      <nav style={S.nav}>
        {TABS.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{ ...S.nb, color: tab===i?"#e2c27d":"#555" }}>
            <span style={{ fontSize: tab===i?20:16 }}>{t}</span>
            <span style={{ fontSize: 9, opacity: tab===i?1:.4, fontWeight: tab===i?700:400 }}>{TLBL[i]}</span>
            {i===0 && unread>0 && <span style={S.ndot} />}
          </button>
        ))}
      </nav>
    </div>
  );
}

// ── REGISTER ─────────────────────────────────────────────────
function RegPage({ onDone }) {
  const [step, setStep]     = useState(1);
  const [name, setName]     = useState("");
  const [gender, setGender] = useState("");
  const [age, setAge]       = useState("");
  const an = parseInt(age);
  const ok = name.trim().length > 1 && gender && age && an >= 13 && an <= 80;
  return (
    <div style={S.regBg}>
      <div style={S.regBox}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={S.logo}>T</div>
          <h1 style={S.brand}>Təpiş</h1>
          <p style={{ color: "#6b7280", fontSize: 13, margin: "4px 0 0" }}>Yeni dostlar. Yeni hisslər.</p>
        </div>
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[["✦","Real tanışlıq"],["▶","Story + şəkil"],["🎁","20 Hədiyyə"],["👑","VIP sistemi"],["🎮","4 Oyun"],["👻","Gizli rejim"]].map(([ic,t]) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 10px", background: "rgba(226,194,125,.05)", border: "1px solid rgba(226,194,125,.1)", borderRadius: 10 }}>
                  <span style={{ color: "#e2c27d" }}>{ic}</span>
                  <span style={{ color: "#d1d5db", fontSize: 12 }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(251,191,36,.08)", border: "1px solid rgba(251,191,36,.18)", borderRadius: 12, padding: "11px 14px", display: "flex", gap: 10, alignItems: "center" }}>
              <span>🎁</span>
              <span style={{ color: "#fbbf24", fontWeight: 700, fontSize: 13 }}>Qeydiyyat hədiyyəsi: 600 AZT Coin</span>
            </div>
            <button onClick={() => setStep(2)} style={S.btn}>Başla →</button>
          </div>
        )}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <div>
              <p style={S.lbl}>Adın</p>
              <input autoFocus style={S.inp} placeholder="Adını daxil et..." value={name} onChange={e => setName(e.target.value)} maxLength={22} />
            </div>
            <div>
              <p style={S.lbl}>Yaş</p>
              <input style={S.inp} placeholder="13–80" type="number" value={age} onChange={e => setAge(e.target.value)} />
              {age && (an<13||an>80) && <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>13–80 arasında olmalıdır</p>}
            </div>
            <div>
              <p style={S.lbl}>Cins</p>
              <div style={{ display: "flex", gap: 10 }}>
                {[{v:"m",em:"👨",l:"Oğlan"},{v:"f",em:"👩",l:"Qız"}].map(g => (
                  <button key={g.v} onClick={() => setGender(g.v)}
                    style={{ flex: 1, background: gender===g.v?"rgba(226,194,125,.14)":"rgba(255,255,255,.03)", border: `2px solid ${gender===g.v?"#e2c27d":"rgba(255,255,255,.08)"}`, borderRadius: 13, padding: "13px 10px", color: gender===g.v?"#e2c27d":"#888", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                    <span style={{ fontSize: 30 }}>{g.em}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{g.l}</span>
                  </button>
                ))}
              </div>
            </div>
            <button onClick={() => ok && onDone(name, gender, age)} disabled={!ok} style={{ ...S.btn, opacity: ok?1:.3 }}>Qeydiyyatdan keç 🚀</button>
            <button onClick={() => setStep(1)} style={S.ghost}>← Geri</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── HOME TAB ─────────────────────────────────────────────────
function HomeTab({ me, coins, ghost, mf, setMf, matched, setMatched, onMatch, onSkip,
  sq, setSq, searched, users, friends, sentReq, notifs, unread, stories, myId,
  onViewStory, onMarkRead, onProfile, onChat, onReq }) {
  const [showN, setShowN] = useState(false);
  return (
    <div style={S.pg}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <p style={{ color: "#f9fafb", fontSize: 19, fontWeight: 800, margin: 0 }}>Salam, {me?.name?.split(" ")[0]} {ghost?"👻":""} 👋</p>
          <p style={{ color: "#e2c27d", fontSize: 13, margin: "3px 0 0", fontWeight: 600 }}>◈ {coins} AZT</p>
        </div>
        <button onClick={() => { setShowN(!showN); if (!showN) onMarkRead(); }}
          style={{ ...S.iBtn, position: "relative" }}>
          🔔{unread > 0 && <span style={S.ndot} />}
        </button>
      </div>

      {showN && (
        <div style={S.panel}>
          <p style={S.pt}>Bildirişlər</p>
          {notifs.length === 0 && <p style={S.muted}>Bildiriş yoxdur</p>}
          {notifs.slice(0, 10).map(n => (
            <div key={n.id} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
              <span>{n.type==="accept"?"✅":n.type==="gift"?"🎁":"📨"}</span>
              <span style={{ fontSize: 12, color: "#d1d5db", flex: 1 }}>{n.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* Stories strip */}
      {stories.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <p style={S.slbl}>◉ Storiler</p>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
            {stories.slice(0, 8).map(st => (
              <div key={st.id} onClick={() => onViewStory(st)}
                style={{ width: 64, minWidth: 64, height: 84, borderRadius: 14, background: st.bg||BGS[0], border: "2px solid rgba(226,194,125,.3)", cursor: "pointer", flexShrink: 0, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {st.img_url
                  ? <img src={st.img_url} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
                  : <span style={{ fontSize: 26 }}>{st.uav}</span>}
                {st.vip && <span style={{ position: "absolute", top: 2, right: 2, fontSize: 9, color: "#e2c27d", background: "rgba(0,0,0,.5)", borderRadius: 4, padding: "1px 3px" }}>★</span>}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,.55)", padding: "3px", textAlign: "center" }}>
                  <p style={{ color: "#fff", fontSize: 9, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{st.uname?.split(" ")[0]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 13, padding: "10px 13px", marginBottom: 14 }}>
        <span style={{ color: "#555", marginRight: 8 }}>🔍</span>
        <input style={{ background: "none", border: "none", outline: "none", color: "#f9fafb", fontSize: 14, flex: 1, fontFamily: "inherit" }}
          placeholder="Ad axtar..." value={sq} onChange={e => setSq(e.target.value)} />
        {sq && <button onClick={() => setSq("")} style={{ background: "none", border: "none", color: "#555", cursor: "pointer", fontSize: 16 }}>✕</button>}
      </div>

      {sq ? (
        <div>
          {searched.length === 0 && <p style={S.muted}>"{sq}" üçün nəticə yoxdur</p>}
          {searched.map(u => <URow key={u.id} u={u} friends={friends} sentReq={sentReq}
            onView={() => onProfile(u)} onMsg={() => onChat(u)} onReq={() => onReq(u)} />)}
        </div>
      ) : (
        <>
          <p style={S.slbl}>✦ Random Tanışlıq</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {[{v:null,l:"🔀 Hamısı"},{v:"m",l:"👨 Oğlanlar"},{v:"f",l:"👩 Qızlar"}].map(f => (
              <button key={String(f.v)} onClick={() => { setMf(f.v); setMatched(null); }}
                style={{ background: mf===f.v?"rgba(226,194,125,.14)":"rgba(255,255,255,.04)", border: `1px solid ${mf===f.v?"rgba(226,194,125,.35)":"rgba(255,255,255,.09)"}`, borderRadius: 18, padding: "7px 13px", color: mf===f.v?"#e2c27d":"#888", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
                {f.l}
              </button>
            ))}
          </div>

          {users.length === 0 && !matched && (
            <div style={{ ...S.card, textAlign: "center", padding: 24 }}>
              <span style={{ fontSize: 40 }}>👥</span>
              <p style={{ color: "#555", fontSize: 14, margin: "10px 0 0" }}>Hələ başqa istifadəçi yoxdur.<br />Dostlarınla paylaş!</p>
            </div>
          )}

          {!matched && users.length > 0 && (
            <button onClick={onMatch}
              style={{ width: "100%", background: "linear-gradient(135deg,rgba(226,194,125,.15),rgba(240,160,96,.08))", border: "1px solid rgba(226,194,125,.22)", borderRadius: 18, padding: "16px 18px", color: "#e2c27d", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, marginBottom: 16, fontFamily: "inherit" }}>
              <span style={{ fontSize: 24 }}>✦</span>
              <div style={{ textAlign: "left" }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>Tanış tap</p>
                <p style={{ margin: 0, fontSize: 11, opacity: .7 }}>-25 AZT Coin · {users.length} aktiv istifadəçi</p>
              </div>
            </button>
          )}

          {matched && (
            <div style={{ ...S.card, textAlign: "center", padding: 22, marginBottom: 16 }}>
              {matched.avatar
                ? <img src={matched.avatar} style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }} alt="" />
                : <span style={{ fontSize: 52 }}>{userEm(matched)}</span>}
              {matched.is_vip && <div style={{ marginTop: 4 }}><span style={S.vtag}>👑 VIP</span></div>}
              <p style={{ color: "#f9fafb", fontSize: 18, fontWeight: 700, margin: "10px 0 4px" }}>{matched.name}</p>
              <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 6px" }}>{matched.age} yaş{matched.bio ? ` · ${matched.bio.slice(0,35)}` : ""}</p>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "0 0 14px" }}>{matched.online?"🟢 Online":"⚫ Offline"}</p>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => onProfile(matched)} style={S.bsm}>Profil gör</button>
                <button onClick={() => onChat(matched)} style={{ ...S.bsm, background: "rgba(16,185,129,.2)", color: "#10b981", border: "1px solid rgba(16,185,129,.3)" }}>💬 Mesaj</button>
                <button onClick={onSkip} style={{ ...S.bsm, background: "rgba(255,255,255,.06)", color: "#888", border: "1px solid rgba(255,255,255,.1)" }}>⏭ Keç</button>
              </div>
            </div>
          )}

          <p style={{ ...S.slbl, marginTop: 18 }}>◉ Yeni Qoşulanlar ({users.length})</p>
          {users.length === 0 && <p style={S.muted}>Hələ başqa istifadəçi yoxdur</p>}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingBottom: 24 }}>
            {users.map(u => <URow key={u.id} u={u} friends={friends} sentReq={sentReq}
              onView={() => onProfile(u)} onMsg={() => onChat(u)} onReq={() => onReq(u)} />)}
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
    <div style={S.card}>
      <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
        <div style={{ position: "relative", flexShrink: 0, cursor: "pointer" }} onClick={onView}>
          {u.avatar
            ? <img src={u.avatar} style={{ width: 46, height: 46, borderRadius: "50%", objectFit: "cover" }} alt="" />
            : <div style={{ width: 46, height: 46, borderRadius: "50%", background: "rgba(226,194,125,.08)", border: "1px solid rgba(226,194,125,.14)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{userEm(u)}</div>}
          {u.online && <span style={{ position: "absolute", bottom: 0, right: -2, width: 10, height: 10, background: "#10b981", borderRadius: "50%", border: "2px solid #080812" }} />}
        </div>
        <div style={{ flex: 1, minWidth: 0, cursor: "pointer" }} onClick={onView}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{u.name}</p>
            {u.is_vip && <span style={S.vm}>VIP</span>}
          </div>
          <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.bio || "Bio yoxdur"}</p>
          <p style={{ color: "#374151", fontSize: 11, margin: "2px 0 0" }}>{u.age} yaş</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          <button onClick={onMsg} style={{ background: "rgba(16,185,129,.1)", border: "1px solid rgba(16,185,129,.25)", borderRadius: 10, padding: "5px 10px", color: "#10b981", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>💬</button>
          <button onClick={e => { e.stopPropagation(); if (!iF && !iS) onReq(); }}
            style={{ background: "rgba(226,194,125,.08)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 10, padding: "5px 8px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit", opacity: (iF||iS)?.45:1 }}>
            {iF?"✓ Dost":iS?"Gönd.":"+ İstək"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── STORIES TAB ──────────────────────────────────────────────
function StoriesTab({ me, myId, isVip, stories, friends, onView, onAdd, onLike }) {
  const [addMode, setAddMode]   = useState(false);
  const [cap, setCap]           = useState("");
  const [file, setFile]         = useState(null);
  const [prev, setPrev]         = useState(null);
  const [selBg, setSelBg]       = useState(BGS[0]);
  const [audience, setAudience] = useState("everyone");
  const [saving, setSaving]     = useState(false);
  const fRef = useRef(null);

  const pick = e => {
    const f = e.target.files?.[0]; if (!f) return;
    setFile(f);
    const r = new FileReader(); r.onload = ev => setPrev(ev.target.result); r.readAsDataURL(f);
  };

  const submit = async () => {
    if (!file && !cap.trim()) return;
    setSaving(true);
    await onAdd(file, cap, selBg, audience);
    setSaving(false); setAddMode(false); setCap(""); setFile(null); setPrev(null); setAudience("everyone");
  };

  const mine  = stories.filter(s => s.uid === myId);
  const other = stories.filter(s => s.uid !== myId);

  return (
    <div style={S.pg}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <p style={S.ptit}>▶ Storiler</p>
        <button onClick={() => setAddMode(!addMode)}
          style={{ background: "rgba(226,194,125,.1)", border: "1px solid rgba(226,194,125,.25)", borderRadius: 10, padding: "8px 13px", color: "#e2c27d", cursor: "pointer", fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>
          + Yeni Story
        </button>
      </div>

      {addMode && (
        <div style={{ ...S.panel, marginBottom: 18 }}>
          <p style={S.pt}>Yeni Story Paylaş</p>
          {/* Photo upload */}
          <div onClick={() => fRef.current?.click()}
            style={{ borderRadius: 14, background: prev?"transparent":selBg, border: "2px dashed rgba(226,194,125,.4)", minHeight: 140, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginBottom: 12, overflow: "hidden", position: "relative" }}>
            {prev
              ? <img src={prev} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 12 }} alt="" />
              : <div style={{ textAlign: "center" }}>
                  <span style={{ fontSize: 40 }}>📷</span>
                  <p style={{ color: "#6b7280", fontSize: 13, margin: "6px 0 0" }}>Şəkil seç (isteğe bağlı)</p>
                </div>}
            {prev && <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,.6)", borderRadius: 8, padding: "4px 9px", color: "#fff", fontSize: 11 }}>Dəyiş 📷</div>}
          </div>
          <input ref={fRef} type="file" accept="image/*" style={{ display: "none" }} onChange={pick} />

          <p style={S.lbl}>Başlıq</p>
          <input style={{ ...S.inp, marginBottom: 10 }} placeholder="Açıqlama yaz..." value={cap} onChange={e => setCap(e.target.value)} maxLength={100} />

          <p style={S.lbl}>Fon rəngi</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {BGS.map(bg => <button key={bg} onClick={() => setSelBg(bg)} style={{ width: 26, height: 26, borderRadius: "50%", background: bg, border: selBg===bg?"2px solid #e2c27d":"2px solid transparent", cursor: "pointer" }} />)}
          </div>

          {/* Audience selector */}
          <p style={S.lbl}>Kim görə bilər?</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            {[{v:"everyone",l:"🌍 Hamı"},{v:"friends",l:"👥 Dostlar"}].map(a => (
              <button key={a.v} onClick={() => setAudience(a.v)}
                style={{ flex: 1, background: audience===a.v?"rgba(226,194,125,.14)":"rgba(255,255,255,.04)", border: `1px solid ${audience===a.v?"rgba(226,194,125,.35)":"rgba(255,255,255,.09)"}`, borderRadius: 10, padding: "8px", color: audience===a.v?"#e2c27d":"#888", cursor: "pointer", fontSize: 12, fontFamily: "inherit", fontWeight: audience===a.v?700:400 }}>
                {a.l}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={submit} disabled={saving || (!file && !cap.trim())} style={{ ...S.btn, flex: 1, opacity: (saving||(!file&&!cap.trim()))?.5:1 }}>
              {saving ? "Yüklənir..." : "Paylaş"}
            </button>
            <button onClick={() => { setAddMode(false); setPrev(null); setCap(""); }} style={{ ...S.ghost, flex: 1 }}>Ləğv</button>
          </div>
        </div>
      )}

      {mine.length > 0 && (
        <div style={{ marginBottom: 18 }}>
          <p style={S.slbl}>Mənim Storilərim</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {mine.map(st => <SCard key={st.id} st={st} myId={myId} onView={() => onView(st)} onLike={() => onLike(st)} />)}
          </div>
        </div>
      )}

      <p style={S.slbl}>Digərlərinin Storiləri ({other.length})</p>
      {other.length === 0 && <p style={S.muted}>Hələ story yoxdur</p>}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingBottom: 20 }}>
        {other.map(st => <SCard key={st.id} st={st} myId={myId} onView={() => onView(st)} onLike={() => onLike(st)} />)}
      </div>
    </div>
  );
}

function SCard({ st, myId, onView, onLike }) {
  const liked = (st.liked_by || []).includes(myId);
  return (
    <div style={{ width: 104, borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)", flexShrink: 0 }}>
      <div onClick={onView} style={{ height: 126, background: st.bg||BGS[0], display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
        {st.img_url
          ? <img src={st.img_url} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
          : <span style={{ fontSize: 42 }}>{st.uav}</span>}
        {st.vip && <span style={{ position: "absolute", top: 4, right: 4, fontSize: 10, color: "#e2c27d", background: "rgba(0,0,0,.4)", borderRadius: 5, padding: "1px 4px" }}>★</span>}
        {st.audience === "friends" && <span style={{ position: "absolute", bottom: 4, left: 4, fontSize: 9, color: "#93c5fd", background: "rgba(0,0,0,.5)", borderRadius: 4, padding: "1px 4px" }}>👥</span>}
      </div>
      <div style={{ background: "rgba(12,12,28,.92)", padding: "7px 8px" }}>
        <p style={{ color: "#f9fafb", fontSize: 11, margin: 0, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{st.uname?.split(" ")[0]}</p>
        {st.caption && <p style={{ color: "#888", fontSize: 10, margin: "2px 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{st.caption}</p>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
          <button onClick={e => { e.stopPropagation(); onLike(); }}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 15, padding: 0, fontFamily: "inherit" }}>
            {liked?"❤️":"🤍"} <span style={{ color: "#888", fontSize: 10 }}>{st.likes||0}</span>
          </button>
          <span style={{ color: "#6b7280", fontSize: 10 }}>👁 {st.views?.length||0}</span>
        </div>
      </div>
    </div>
  );
}

// ── STORY VIEWER ─────────────────────────────────────────────
function StoryViewer({ story, idx, total, myId, isOwner, onClose, onNext, onPrev, onLike }) {
  const [showV, setShowV] = useState(false);
  const liked = (story.liked_by || []).includes(myId);
  useEffect(() => { const t = setTimeout(onNext, 6000); return () => clearTimeout(t); }, [story.id]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000", display: "flex", flexDirection: "column", zIndex: 999, fontFamily: "Georgia,serif" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "rgba(255,255,255,.15)", zIndex: 3 }}>
        <div style={{ height: "100%", background: "rgba(255,255,255,.8)", animation: "sp 6s linear forwards" }} />
      </div>
      <style>{`@keyframes sp{from{width:0}to{width:100%}}`}</style>
      <div style={{ flex: 1, position: "relative", background: story.bg||"#111" }}>
        {story.img_url
          ? <img src={story.img_url} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
          : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 80 }}>{story.uav}</span></div>}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,rgba(0,0,0,.45) 0%,transparent 30%,transparent 60%,rgba(0,0,0,.7) 100%)" }} />
        <div style={{ position: "absolute", top: 14, left: 0, right: 0, padding: "0 14px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 26 }}>{story.uav}</span>
            <p style={{ color: "#fff", fontWeight: 700, margin: 0, fontSize: 14 }}>{story.uname}</p>
            {story.vip && <span style={{ background: "linear-gradient(90deg,#e2c27d,#f0a060)", color: "#000", borderRadius: 7, padding: "2px 7px", fontSize: 10, fontWeight: 700 }}>👑</span>}
          </div>
          <button onClick={onClose} style={{ background: "rgba(0,0,0,.5)", border: "none", borderRadius: 10, padding: "7px 12px", color: "#fff", cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        {story.caption && <p style={{ position: "absolute", bottom: 12, left: 0, right: 0, color: "#fff", textAlign: "center", fontSize: 18, fontWeight: 600, padding: "0 24px", textShadow: "0 2px 10px rgba(0,0,0,.9)", zIndex: 2 }}>{story.caption}</p>}
        <div onClick={onPrev} style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "35%", zIndex: 1 }} />
        <div onClick={onNext} style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "35%", zIndex: 1 }} />
      </div>
      <div style={{ background: "rgba(0,0,0,.88)", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* Only owner sees viewers */}
        {isOwner ? (
          <button onClick={() => setShowV(!showV)} style={{ background: "none", border: "none", color: "rgba(255,255,255,.7)", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
            👁 {story.views?.length||0} baxış
          </button>
        ) : (
          <span style={{ color: "rgba(255,255,255,.4)", fontSize: 12 }}>{idx+1}/{total}</span>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {!isOwner && <span style={{ color: "rgba(255,255,255,.4)", fontSize: 12 }}></span>}
          <button onClick={onLike} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 28, fontFamily: "inherit" }}>{liked?"❤️":"🤍"}</button>
          <span style={{ color: "rgba(255,255,255,.7)", fontSize: 13 }}>{story.likes||0}</span>
        </div>
      </div>
      {/* Viewers panel - only owner */}
      {showV && isOwner && (
        <div style={{ background: "rgba(10,10,24,.97)", borderTop: "1px solid rgba(255,255,255,.08)", padding: "14px 16px", maxHeight: 200, overflowY: "auto" }}>
          <p style={{ color: "#e2c27d", fontWeight: 700, margin: "0 0 10px", fontSize: 13 }}>👁 Baxanlar ({story.views?.length||0})</p>
          {(!story.views || story.views.length === 0) && <p style={{ color: "#555", fontSize: 13 }}>Hələ heç kim baxmayıb</p>}
          {(story.views || []).map((v, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
              <span>👤</span>
              <span style={{ color: "#d1d5db", fontSize: 13 }}>{typeof v === "string" ? v : "İstifadəçi"}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── PROFILE VIEW ─────────────────────────────────────────────
function ProfileView({ user, myId, friends, sentReq, coins, onBack, onReq, onMsg, onGift, showT, openDep }) {
  const [showG, setShowG] = useState(false);
  const iF = friends.includes(user.id);
  const iS = sentReq.includes(user.id);
  return (
    <div style={S.app}>
      <div style={{ overflowY: "auto", flex: 1, paddingBottom: 20 }}>
        <div style={{ height: 180, background: `linear-gradient(180deg,${BGS[0]}cc 0%,#080812 100%)`, position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 16 }}>
          <button onClick={onBack} style={{ position: "absolute", top: 14, left: 14, background: "rgba(0,0,0,.45)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 9, padding: "7px 12px", color: "#f9fafb", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>←</button>
          {user.avatar
            ? <img src={user.avatar} style={{ width: 84, height: 84, borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(226,194,125,.35)" }} alt="" />
            : <span style={{ fontSize: 70 }}>{userEm(user)}</span>}
          {user.is_vip && <span style={{ ...S.vtag, position: "absolute", bottom: 16, right: 16 }}>👑 VIP</span>}
        </div>
        <div style={{ padding: "0 16px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 14, marginBottom: 12 }}>
            <div>
              <h2 style={{ color: "#f9fafb", fontSize: 21, fontWeight: 800, margin: 0 }}>{user.name}</h2>
              <p style={{ color: user.online?"#10b981":"#6b7280", fontSize: 12, margin: "3px 0 0" }}>{user.online?"● Online":"● Offline"} · {user.age} yaş</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {iF
                ? <button onClick={() => onMsg(user)} style={S.bsm}>💬 Mesaj</button>
                : <button onClick={() => onReq(user)} disabled={iS} style={{ ...S.bsm, opacity: iS?.4:1, background: "rgba(226,194,125,.12)", color: "#e2c27d", border: "1px solid rgba(226,194,125,.25)" }}>{iS?"✓ Göndərildi":"+ İstək"}</button>}
              <button onClick={() => setShowG(!showG)} style={S.iBtn}>🎁</button>
            </div>
          </div>
          {user.bio && <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.6, margin: "0 0 14px" }}>{user.bio}</p>}
          {showG && (
            <div style={S.panel}>
              <p style={S.pt}>🎁 Hədiyyə göndər</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 7 }}>
                {GIFTS.map(g => (
                  <button key={g.id} onClick={() => { if(coins<g.coin){showT("Coin kifayət deyil!","err");openDep();return;} onGift(user,g); setShowG(false); }}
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

// ── CHAT PAGE ────────────────────────────────────────────────
function ChatPage({ user, myId, messages, photoCnt, coins, isVip, onBack, onSend, onPhoto, onGift, openDep }) {
  const [inp, setInp]     = useState("");
  const [showG, setShowG] = useState(false);
  const fRef   = useRef(null);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  const send = () => { if (!inp.trim()) return; onSend(inp.trim()); setInp(""); };
  const freeLeft = isVip ? 99 : Math.max(0, 3 - photoCnt);
  return (
    <div style={{ ...S.app, display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ display: "flex", alignItems: "center", background: "rgba(8,8,18,.98)", padding: "11px 13px", borderBottom: "1px solid rgba(255,255,255,.06)", gap: 6, flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,.06)", border: "none", borderRadius: 9, padding: "7px 12px", color: "#f9fafb", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>←</button>
        {user.avatar
          ? <img src={user.avatar} style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} alt="" />
          : <span style={{ fontSize: 26 }}>{userEm(user)}</span>}
        <div style={{ flex: 1, marginLeft: 4 }}>
          <p style={{ color: "#f9fafb", fontWeight: 700, margin: 0, fontSize: 14 }}>{user.name}{user.is_vip && <span style={{ ...S.vm, marginLeft: 5 }}>VIP</span>}</p>
          <p style={{ color: user.online?"#10b981":"#6b7280", fontSize: 11, margin: 0 }}>{user.online?"● Online":"● Offline"}</p>
        </div>
        <button onClick={() => setShowG(!showG)} style={S.iBtn}>🎁</button>
      </div>
      {showG && (
        <div style={{ background: "rgba(12,12,28,.98)", borderBottom: "1px solid rgba(255,255,255,.06)", padding: "10px 12px" }}>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
            {GIFTS.slice(0, 12).map(g => (
              <button key={g.id} onClick={() => { onGift(g); setShowG(false); }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 10, padding: "7px 9px", cursor: "pointer", flexShrink: 0, fontFamily: "inherit" }}>
                <span style={{ fontSize: 22 }}>{g.em}</span>
                <span style={{ fontSize: 9, color: "#fbbf24" }}>◈{g.coin}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 13px" }}>
        {messages.length === 0 && <p style={{ color: "#374151", textAlign: "center", padding: "30px 0", fontSize: 13 }}>Mesajlaşmağa başla! 👋</p>}
        {messages.map((m, i) => (
          <div key={m.id||i} style={{ display: "flex", justifyContent: m.from_id===myId?"flex-end":"flex-start", marginBottom: 10 }}>
            <div style={{ maxWidth: "76%", borderRadius: 17, padding: "10px 13px",
              background: m.from_id===myId?(m.type==="gift"?"rgba(226,194,125,.12)":"linear-gradient(135deg,rgba(226,194,125,.22),rgba(240,160,96,.15))"):"rgba(255,255,255,.07)",
              border: m.from_id===myId?"1px solid rgba(226,194,125,.18)":"1px solid rgba(255,255,255,.08)",
              borderBottomRightRadius: m.from_id===myId?3:17, borderBottomLeftRadius: m.from_id!==myId?3:17,
              textAlign: m.type==="gift"?"center":"left" }}>
              {m.type==="gift" && <span style={{ fontSize: 24, display: "block", marginBottom: 4 }}>{m.gift?.em}</span>}
              {m.type==="photo" && m.photo_url && <img src={m.photo_url} style={{ maxWidth: "100%", borderRadius: 10, marginBottom: 4, display: "block" }} alt="foto" />}
              <p style={{ margin: 0, fontSize: 14, color: "#fff" }}>{m.text}</p>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,.3)", display: "block", textAlign: "right", marginTop: 2 }}>{tStr(m.created_at)}</span>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div style={{ display: "flex", gap: 7, padding: "9px 13px", background: "rgba(8,8,18,.98)", borderTop: "1px solid rgba(255,255,255,.06)", flexShrink: 0 }}>
        <button onClick={() => fRef.current?.click()}
          style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "0 12px", color: freeLeft===0&&!isVip?"#f59e0b":"#888", cursor: "pointer", fontSize: 15, fontFamily: "inherit" }}>
          📷{!isVip && photoCnt>=3 && <span style={{ fontSize: 8 }}>⚠</span>}
        </button>
        <input ref={fRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => { if(e.target.files?.[0]) onPhoto(e.target.files[0]); }} />
        <input style={{ flex: 1, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 15, padding: "11px 13px", color: "#f9fafb", fontSize: 14, outline: "none", fontFamily: "inherit" }}
          placeholder="Mesaj yaz..." value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key==="Enter"&&send()} />
        <button onClick={send} style={{ background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 15, padding: "0 16px", color: "#080812", fontSize: 17, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>➤</button>
      </div>
      <p style={{ textAlign: "center", color: "#333", fontSize: 10, padding: "3px 0 6px", background: "rgba(8,8,18,.98)" }}>
        {isVip?"📷 Sonsuz foto (VIP)":`📷 ${freeLeft}/3 pulsuz · Əlavə: 50 coin`}
      </p>
    </div>
  );
}

// ── MESSAGES TAB ─────────────────────────────────────────────
function MsgsTab({ myId, users, onOpen }) {
  const [list, setList] = useState([]);
  useEffect(() => {
    if (!myId) return;
    sb.from("messages").select("chat_id,text,from_id,to_id,created_at")
      .or(`from_id.eq.${myId},to_id.eq.${myId}`)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!data) return;
        const seen = new Set(); const uniq = [];
        for (const m of data) {
          const oid = m.from_id===myId ? m.to_id : m.from_id;
          if (!seen.has(oid)) { seen.add(oid); uniq.push({ ...m, oid }); }
        }
        setList(uniq);
      });
  }, [myId]);
  return (
    <div style={S.pg}>
      <p style={S.ptit}>💬 Mesajlar</p>
      {list.length === 0 && (
        <div style={{ textAlign: "center", padding: "50px 20px" }}>
          <span style={{ fontSize: 50 }}>💬</span>
          <p style={{ color: "#4b5563", marginTop: 12, fontSize: 14, lineHeight: 1.6 }}>Hələ mesajlaşma yoxdur.<br />Kəşf səhifəsindən tanış tap!</p>
        </div>
      )}
      {list.map(ch => {
        const u = users.find(x => x.id===ch.oid) || { id: ch.oid, name: "İstifadəçi", online: false, gender: "m" };
        return (
          <div key={ch.oid} onClick={() => onOpen(u)}
            style={{ ...S.card, display: "flex", alignItems: "center", cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              {u.avatar
                ? <img src={u.avatar} style={{ width: 46, height: 46, borderRadius: "50%", objectFit: "cover" }} alt="" />
                : <div style={{ width: 46, height: 46, borderRadius: "50%", background: "rgba(226,194,125,.09)", border: "1px solid rgba(226,194,125,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{userEm(u)}</div>}
              {u.online && <span style={{ position: "absolute", bottom: 0, right: -2, width: 10, height: 10, background: "#10b981", borderRadius: "50%", border: "2px solid #080812" }} />}
            </div>
            <div style={{ flex: 1, minWidth: 0, marginLeft: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{u.name}{u.is_vip&&<span style={{ ...S.vm, marginLeft: 4 }}>VIP</span>}</p>
                <span style={{ color: "#6b7280", fontSize: 11 }}>{tStr(ch.created_at)}</span>
              </div>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {ch.from_id===myId?"Sən: ":""}{ch.text?.slice(0,42)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── GAMES ────────────────────────────────────────────────────
function GamesTab({ coins, setCoins, showT }) {
  const [active, setActive] = useState(null);
  const GL = [
    {id:"quiz",em:"🧠",name:"Quiz Savaşı",desc:"5 sual · hər düzgün 10 coin"},
    {id:"memory",em:"🃏",name:"Yaddaş Oyunu",desc:"Cütləri tap · 50 coin qazan"},
    {id:"ttt",em:"⭕",name:"X-O Oyunu",desc:"AI-ə qarşı oyna"},
    {id:"word",em:"🔤",name:"Söz Tap",desc:"Hərfləri yığ · 20 coin qazan"},
  ];
  return (
    <div style={S.pg}>
      <p style={S.ptit}>🎮 Oyunlar</p>
      {!active ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {GL.map(g => (
            <div key={g.id} onClick={() => setActive(g.id)}
              style={{ ...S.card, textAlign: "center", padding: 18, cursor: "pointer" }}>
              <span style={{ fontSize: 38 }}>{g.em}</span>
              <p style={{ color: "#f9fafb", fontWeight: 700, fontSize: 13, margin: "9px 0 3px" }}>{g.name}</p>
              <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{g.desc}</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <button onClick={() => setActive(null)} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 9, padding: "7px 13px", color: "#888", cursor: "pointer", fontSize: 12, marginBottom: 14, fontFamily: "inherit" }}>← Geri</button>
          {active==="quiz"   && <QuizGame   coins={coins} setCoins={setCoins} showT={showT} />}
          {active==="memory" && <MemoryGame coins={coins} setCoins={setCoins} showT={showT} />}
          {active==="ttt"    && <TttGame />}
          {active==="word"   && <WordGame   coins={coins} setCoins={setCoins} showT={showT} />}
        </>
      )}
    </div>
  );
}

function QuizGame({coins,setCoins,showT}){
  const[qi,setQi]=useState(0);const[score,setScore]=useState(0);const[chosen,setChosen]=useState(null);const[done,setDone]=useState(false);
  const q=QUIZ[qi];
  const pick=idx=>{if(chosen!==null)return;setChosen(idx);if(idx===q.a)setScore(s=>s+1);setTimeout(()=>{if(qi+1>=QUIZ.length)setDone(true);else{setQi(i=>i+1);setChosen(null);}},900);};
  if(done){const e=score*10;return(<div style={{textAlign:"center",padding:"24px 0"}}><span style={{fontSize:52}}>{score>=4?"🏆":score>=2?"🌟":"😅"}</span><p style={{color:"#f9fafb",fontSize:18,fontWeight:700,margin:"12px 0 4px"}}>{score}/{QUIZ.length} düzgün</p><p style={{color:"#e2c27d",marginBottom:16}}>+{e} coin!</p><button onClick={async()=>{await setCoins(coins+e);showT(`+${e} coin! 🧠`);setQi(0);setScore(0);setChosen(null);setDone(false);}} style={S.btn}>Al + Yenidən</button></div>);}
  return(<div><div style={{height:3,background:"rgba(255,255,255,.06)",borderRadius:2,marginBottom:8}}><div style={{height:"100%",background:"linear-gradient(90deg,#e2c27d,#f0a060)",borderRadius:2,width:`${((qi+1)/QUIZ.length)*100}%`,transition:"width .4s"}}/></div><p style={{color:"#6b7280",fontSize:12,textAlign:"center",margin:"0 0 12px"}}>Sual {qi+1}/{QUIZ.length} · Bal: {score}</p><div style={{...S.card,padding:16}}><p style={{color:"#f9fafb",fontSize:15,fontWeight:700,margin:"0 0 14px",lineHeight:1.5}}>{q.q}</p>{q.opts.map((opt,i)=>{let bg="rgba(255,255,255,.04)",border="1px solid rgba(255,255,255,.09)";if(chosen!==null){if(i===q.a){bg="rgba(16,185,129,.2)";border="1px solid #10b981";}else if(i===chosen){bg="rgba(239,68,68,.2)";border="1px solid #ef4444";}}return<button key={i} onClick={()=>pick(i)} style={{borderRadius:11,padding:"11px 13px",cursor:"pointer",textAlign:"left",width:"100%",color:"#d1d5db",fontSize:13,fontFamily:"inherit",marginBottom:8,background:bg,border}}>{opt}</button>;})}</div></div>);
}

function MemoryGame({coins,setCoins,showT}){
  const mk=()=>[...MEMV,...MEMV].sort(()=>Math.random()-.5).map((v,i)=>({id:i,val:v,f:false,m:false}));
  const[cards,setCards]=useState(mk);const[sel,setSel]=useState([]);const[moves,setMoves]=useState(0);const[won,setWon]=useState(false);
  const flip=id=>{if(sel.length>=2||cards.find(x=>x.id===id)?.f||cards.find(x=>x.id===id)?.m)return;const upd=cards.map(x=>x.id===id?{...x,f:true}:x);const nS=[...sel,id];setCards(upd);setSel(nS);setMoves(m=>m+1);if(nS.length===2){const[a,b]=nS.map(sid=>upd.find(x=>x.id===sid));if(a.val===b.val){setTimeout(()=>{const m2=upd.map(x=>nS.includes(x.id)?{...x,m:true}:x);setCards(m2);setSel([]);if(m2.every(x=>x.m))setWon(true);},400);}else{setTimeout(()=>{setCards(upd.map(x=>nS.includes(x.id)?{...x,f:false}:x));setSel([]);},800);}}};
  if(won)return(<div style={{textAlign:"center",padding:"24px 0"}}><span style={{fontSize:52}}>🏆</span><p style={{color:"#f9fafb",fontWeight:700,fontSize:18,margin:"12px 0 4px"}}>{moves} addımda!</p><p style={{color:"#e2c27d",marginBottom:16}}>+50 coin!</p><button onClick={async()=>{await setCoins(coins+50);showT("+50 coin! 🃏");setCards(mk());setSel([]);setMoves(0);setWon(false);}} style={S.btn}>Al + Yenidən</button></div>);
  return(<div><p style={{color:"#6b7280",textAlign:"center",fontSize:12,margin:"0 0 12px"}}>Addım: {moves} · Cütləri tap (+50 coin)</p><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>{cards.map(x=>(<button key={x.id} onClick={()=>flip(x.id)} style={{border:`1px solid ${x.m?"rgba(16,185,129,.2)":x.f?"rgba(226,194,125,.2)":"rgba(255,255,255,.09)"}`,borderRadius:11,height:65,cursor:"pointer",fontSize:22,display:"flex",alignItems:"center",justifyContent:"center",background:x.m?"rgba(16,185,129,.1)":x.f?"rgba(226,194,125,.1)":"rgba(255,255,255,.04)",fontFamily:"inherit"}}>{(x.f||x.m)?x.val:"?"}</button>))}</div><button onClick={()=>{setCards(mk());setSel([]);setMoves(0);}} style={{...S.ghost,marginTop:12}}>Yenidən</button></div>);
}

function TttGame(){
  const[board,setBoard]=useState(Array(9).fill(null));const[winner,setWinner]=useState(null);const[ai,setAi]=useState(false);
  const chk=b=>{for(const[a,b2,c2]of[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])if(b[a]&&b[a]===b[b2]&&b[a]===b[c2])return b[a];return null;};
  const click=i=>{if(board[i]||winner||ai)return;const nb=[...board];nb[i]="X";const w=chk(nb);setBoard(nb);setWinner(w);if(w||nb.every(Boolean))return;setAi(true);setTimeout(()=>{const e=nb.map((v,idx)=>v?null:idx).filter(v=>v!==null);const m=e[Math.floor(Math.random()*e.length)];const nb2=[...nb];nb2[m]="O";setBoard(nb2);setWinner(chk(nb2));setAi(false);},600);};
  const reset=()=>{setBoard(Array(9).fill(null));setWinner(null);setAi(false);};
  const st=winner?(winner==="X"?"🏆 Qazandın!":"🤖 AI qazandı!"):board.every(Boolean)?"🤝 Bərabər!":ai?"🤖 AI düşünür...":"Sənin növbən (✕)";
  return(<div><p style={{color:"#9ca3af",textAlign:"center",fontSize:13,margin:"0 0 12px"}}>{st}</p><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,maxWidth:256,margin:"0 auto 12px"}}>{board.map((cell,i)=>(<button key={i} onClick={()=>click(i)} style={{background:cell?"rgba(99,102,241,.1)":"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.09)",borderRadius:13,height:76,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit"}}><span style={{color:cell==="X"?"#f472b6":"#60a5fa",fontSize:32,fontWeight:900}}>{cell}</span></button>))}</div><button onClick={reset} style={S.btn}>🔄 Yenidən</button></div>);
}

function WordGame({coins,setCoins,showT}){
  const[wi,setWi]=useState(0);const[g,setG]=useState([]);const[w,setW]=useState([]);const[inp,setInp]=useState("");
  const wd=WORDS[wi].w;const won=wd.split("").every(ch=>g.includes(ch));const lost=w.length>=6;
  const HANG=["😐","😟","😨","😰","😱","💀"];
  const guess=()=>{const ch=inp.toUpperCase().trim()[0];setInp("");if(!ch||g.includes(ch)||w.includes(ch))return;if(wd.includes(ch))setG(x=>[...x,ch]);else setW(x=>[...x,ch]);};
  return(<div><p style={{color:"#9ca3af",textAlign:"center",fontSize:12,margin:"0 0 4px"}}>İpucu: {WORDS[wi].h}</p><p style={{textAlign:"center",fontSize:36,margin:"0 0 10px"}}>{HANG[Math.min(w.length,5)]}</p><div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:12}}>{wd.split("").map((ch,i)=>(<div key={i} style={{width:30,height:38,borderBottom:"2px solid #e2c27d",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#f9fafb",fontSize:17,fontWeight:700}}>{g.includes(ch)?ch:""}</span></div>))}</div>{won&&<p style={{color:"#10b981",textAlign:"center",fontWeight:700,marginBottom:10}}>🎉 Qazandın! +20 coin</p>}{lost&&<p style={{color:"#ef4444",textAlign:"center",fontWeight:700,marginBottom:10}}>Söz: {wd}</p>}{!won&&!lost&&(<div style={{display:"flex",gap:8,maxWidth:260,margin:"0 auto 10px"}}><input style={{...S.inp,flex:1}} placeholder="Hərf daxil et..." value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&guess()} maxLength={1}/><button onClick={guess} style={{...S.btn,width:50,padding:0}}>→</button></div>)}<div style={{display:"flex",gap:5,flexWrap:"wrap",justifyContent:"center",marginBottom:10}}>{w.map(ch=><span key={ch} style={{color:"#ef4444",fontSize:15,fontWeight:700}}>{ch}</span>)}</div>{(won||lost)&&<button onClick={async()=>{if(won){await setCoins(coins+20);showT("+20 coin! 🔤");}setWi(i=>(i+1)%WORDS.length);setG([]);setW([]);}} style={S.btn}>Növbəti →</button>}</div>);
}

// ── STORE ────────────────────────────────────────────────────
function StoreTab({ coins, isVip, setCoins, setIsVip, ghost, setGhost, showT, openDep, me }) {
  const [ref, setRef]       = useState("");
  const [copied, setCopied] = useState(false);
  const myRef = `TEPIS-${me?.name?.split(" ")[0]?.toUpperCase()||"USER"}`;

  // Buy with AZN (simulated - shows deposit screen)
  const buyWithAzn = () => { openDep(); };

  return (
    <div style={S.pg}>
      <p style={S.ptit}>🛍 Mağaza</p>

      {/* Balance */}
      <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.16)", borderRadius: 16, padding: "13px 15px", display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22 }}>◈</span>
          <div>
            <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 20, margin: 0 }}>{coins}</p>
            <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>AZT Coin</p>
          </div>
        </div>
        <button onClick={openDep} style={{ marginLeft: "auto", ...S.bsm }}>+ Depozit et</button>
      </div>

      {isVip && (
        <div style={{ background: "rgba(226,194,125,.06)", border: "1px solid rgba(226,194,125,.18)", borderRadius: 14, padding: "12px 15px", display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <span style={{ fontSize: 22 }}>👑</span>
          <div>
            <p style={{ color: "#fbbf24", fontWeight: 700, margin: 0 }}>VIP Üzvsünüz</p>
            <p style={{ color: "#92400e", fontSize: 11, margin: 0 }}>Sonsuz foto · Story VIP · Gizli rejim</p>
          </div>
        </div>
      )}

      {isVip && (
        <div style={{ marginBottom: 16 }}>
          <p style={S.slbl}>👻 Gizli Rejim</p>
          <div style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center", background: ghost?"rgba(147,197,253,.04)":"rgba(255,255,255,.025)", border: `1px solid ${ghost?"rgba(147,197,253,.2)":"rgba(255,255,255,.07)"}` }}>
            <div>
              <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0 }}>Gizli rejim {ghost?"aktivdir":"deaktivdir"}</p>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0" }}>Siyahılarda görünməzsən</p>
            </div>
            <button onClick={async () => { await setGhost(!ghost); showT(ghost?"Söndürüldü":"Gizli rejim! 👻"); }}
              style={{ background: ghost?"rgba(147,197,253,.12)":"rgba(255,255,255,.07)", border: "none", borderRadius: 18, padding: "6px 14px", color: ghost?"#93c5fd":"#888", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
              {ghost?"Söndür":"Yandır"}
            </button>
          </div>
        </div>
      )}

      {/* Coin packs */}
      <p style={S.slbl}>◈ Coin Paketlər</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {PACKS.map(pk => (
          <div key={pk.id} style={{ ...S.card, display: "flex", alignItems: "center", position: "relative" }}>
            {pk.tag && <span style={{ position: "absolute", top: -8, right: 8, background: "#ef4444", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{pk.tag}</span>}
            <div style={{ flex: 1 }}>
              <p style={{ color: "#f9fafb", fontWeight: 700, margin: 0, fontSize: 14 }}>{pk.label}</p>
              <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>◈ {pk.coin} AZT Coin</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {/* AZN purchase → goes to deposit */}
              <button onClick={buyWithAzn} style={{ ...S.bsm }}>{pk.azn} AZN</button>
              {/* Coin purchase */}
              <button onClick={async () => {
                if (coins < pk.coin) { showT(`${pk.coin} coin lazımdır!`, "err"); return; }
                await setCoins(coins - pk.coin + pk.coin); showT(`+${pk.coin} coin!`);
              }} style={{ background: "rgba(226,194,125,.09)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 9, padding: "5px 10px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
                ◈ coin ilə
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* VIP packs */}
      <p style={S.slbl}>👑 VIP Paketlər</p>
      <p style={{ color: "#6b7280", fontSize: 12, margin: "0 0 10px", lineHeight: 1.6 }}>Sonsuz foto · Story VIP nişanı · Gizli rejim</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {VIPS.map(vp => (
          <div key={vp.id} style={{ background: "rgba(226,194,125,.04)", border: "1px solid rgba(226,194,125,.14)", borderRadius: 14, padding: "12px 13px", display: "flex", alignItems: "center", position: "relative" }}>
            {vp.tag && <span style={{ position: "absolute", top: -8, right: 8, background: "#7c3aed", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{vp.tag}</span>}
            <div style={{ flex: 1 }}>
              <p style={{ color: "#fbbf24", fontWeight: 700, margin: 0, fontSize: 14 }}>{vp.label}</p>
              <p style={{ color: "#92400e", fontSize: 11, margin: 0 }}>Sonsuz foto · Story VIP · Gizli rejim</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {/* AZN → deposit */}
              <button onClick={buyWithAzn} style={{ ...S.bsm }}>{vp.azn} AZN</button>
              {/* Coin */}
              <button onClick={async () => {
                if (coins < vp.coin) { showT(`${vp.coin} coin lazımdır!`, "err"); openDep(); return; }
                await setCoins(coins - vp.coin);
                await setIsVip(true);
                showT("👑 VIP aktiv edildi!");
              }} style={{ background: "rgba(226,194,125,.09)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 9, padding: "5px 10px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
                ◈ {vp.coin} coin
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Referral */}
      <p style={S.slbl}>🔗 Dəvət et, Qazan!</p>
      <div style={{ ...S.card, padding: 14, marginBottom: 28 }}>
        <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 10px" }}>Hər dəvət üçün <b style={{ color: "#fbbf24" }}>50 coin</b>!</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <div style={{ flex: 1, background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.16)", borderRadius: 9, padding: "8px 12px", color: "#e2c27d", fontWeight: 700, fontSize: 13, letterSpacing: .6 }}>{myRef}</div>
          <button onClick={() => { setCopied(true); showT("Kod kopyalandı! 🔗"); setTimeout(() => setCopied(false), 2000); }}
            style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 9, padding: "0 12px", color: "#888", cursor: "pointer", fontSize: 16, fontFamily: "inherit" }}>
            {copied?"✅":"📋"}
          </button>
        </div>
        <input style={S.inp} placeholder="Dost kodunu daxil et..." value={ref} onChange={e => setRef(e.target.value)} />
        <button onClick={async () => {
          if (ref.startsWith("TEPIS-") && ref.length > 8) { await setCoins(coins+50); showT("+50 coin! 🎉"); setRef(""); }
          else showT("Yanlış kod!", "err");
        }} style={{ ...S.btn, marginTop: 8 }}>Tətbiq et</button>
      </div>
    </div>
  );
}

// ── MY PROFILE ───────────────────────────────────────────────
function MyProfileTab({ me, myId, coins, isVip, ghost, myAv, uploadAvatar, myBio, setMyBio, friends, users, onProfile, showT }) {
  const [editBio, setEditBio] = useState(false);
  const [bioVal, setBioVal]   = useState(myBio);
  const [sec, setSec]         = useState("info");
  const fRef = useRef(null);

  const pick = e => { const f = e.target.files?.[0]; if (!f) return; uploadAvatar(f); };
  const saveBio = async () => { await setMyBio(bioVal); setEditBio(false); showT("Bio yeniləndi!"); };
  const fUs = users.filter(u => friends.includes(u.id));

  return (
    <div style={S.pg}>
      <div style={{ textAlign: "center", marginBottom: 18 }}>
        <div onClick={() => fRef.current?.click()}
          style={{ width: 92, height: 92, borderRadius: "50%", background: "rgba(226,194,125,.08)", border: "2px solid rgba(226,194,125,.24)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", cursor: "pointer", position: "relative", overflow: "hidden" }}>
          {myAv
            ? <img src={myAv} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} alt="" />
            : <span style={{ fontSize: 44 }}>{userEm(me)}</span>}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,.55)", textAlign: "center", padding: "5px 0", fontSize: 12 }}>📷</div>
          {isVip && <span style={{ position: "absolute", top: -3, right: -3, fontSize: 22 }}>👑</span>}
          {ghost && <span style={{ position: "absolute", bottom: -2, left: -2, fontSize: 18 }}>👻</span>}
        </div>
        <input ref={fRef} type="file" accept="image/*" style={{ display: "none" }} onChange={pick} />
        <h2 style={{ color: "#f9fafb", fontSize: 22, fontWeight: 800, margin: "0 0 3px" }}>{me?.name}</h2>
        <p style={{ color: "#6b7280", fontSize: 12, margin: 0 }}>{me?.age} yaş · {me?.gender==="m"?"Oğlan":"Qız"}</p>
        {isVip && <div style={{ marginTop: 7 }}><span style={S.vtag}>👑 VIP</span></div>}
        {ghost && <p style={{ color: "#888", fontSize: 11, marginTop: 5 }}>👻 Gizli rejimdəsiniz</p>}
        <p style={{ color: "#e2c27d", fontSize: 13, margin: "8px 0 0", fontWeight: 700 }}>◈ {coins} AZT Coin</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[["info","Məlumat"],["dost",`Dostlar (${friends.length})`]].map(([k,l]) => (
          <button key={k} onClick={() => setSec(k)}
            style={{ flex: 1, background: sec===k?"rgba(226,194,125,.08)":"rgba(255,255,255,.025)", border: `1px solid ${sec===k?"rgba(226,194,125,.3)":"rgba(255,255,255,.07)"}`, borderRadius: 12, padding: "9px 4px", cursor: "pointer", fontFamily: "inherit" }}>
            <p style={{ color: sec===k?"#e2c27d":"#666", fontWeight: 700, margin: 0, fontSize: 11 }}>{l}</p>
          </button>
        ))}
      </div>

      {sec === "info" && (
        <>
          <p style={S.lbl}>Bio</p>
          {editBio ? (
            <>
              <textarea style={{ ...S.inp, minHeight: 75, resize: "none", marginBottom: 8 }} value={bioVal} onChange={e => setBioVal(e.target.value)} placeholder="Özün haqqında yaz..." maxLength={160} />
              <button onClick={saveBio} style={S.btn}>Yadda saxla ✓</button>
            </>
          ) : (
            <div onClick={() => setEditBio(true)}
              style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 13px", cursor: "pointer", minHeight: 50, marginBottom: 16 }}>
              <p style={{ color: myBio?"#d1d5db":"#555", margin: 0, fontSize: 14 }}>{myBio||"Bio əlavə et... ✏️"}</p>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 14 }}>
            {[["💬","Mesaj","∞"],["🎮","Oyun","7"],["👥","Dost",friends.length],["◈","Coin",coins]].map(([ic,lb,vl]) => (
              <div key={lb} style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "13px 8px", textAlign: "center" }}>
                <span style={{ fontSize: 20 }}>{ic}</span>
                <p style={{ color: "#e2c27d", fontWeight: 800, margin: "5px 0 2px", fontSize: 14 }}>{vl}</p>
                <p style={{ color: "#6b7280", fontSize: 9, margin: 0 }}>{lb}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {sec === "dost" && (
        <div style={{ paddingBottom: 24 }}>
          {fUs.length === 0 && <p style={S.muted}>Hələ dost yoxdur</p>}
          {fUs.map(u => (
            <div key={u.id} onClick={() => onProfile(u)}
              style={{ ...S.card, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              {u.avatar
                ? <img src={u.avatar} style={{ width: 42, height: 42, borderRadius: "50%", objectFit: "cover" }} alt="" />
                : <span style={{ fontSize: 26 }}>{userEm(u)}</span>}
              <div style={{ flex: 1 }}>
                <p style={{ color: "#f9fafb", margin: 0, fontWeight: 600, fontSize: 13 }}>{u.name}</p>
                <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{u.online?"🟢 Online":"⚫ Offline"}</p>
              </div>
              {u.is_vip && <span style={S.vm}>VIP</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── DEPOSIT PAGE ─────────────────────────────────────────────
function DepositPage({ coins, onClose, onBuy }) {
  const [method, setMethod] = useState(null);
  const [amount, setAmount] = useState(null);
  const [step,   setStep]   = useState(1);
  const VISA   = "4169 7388 0012 3456";
  const IBAN   = "AZ29NABZ01350100000000001944";
  const CRYPTO = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";
  const AMTS = [
    {azn:"1.00",coin:100},
    {azn:"5.00",coin:600},
    {azn:"10.00",coin:1300},
    {azn:"20.00",coin:2800,tag:"Sərfəli"},
  ];
  return (
    <div style={S.app}>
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
            <p style={S.slbl}>Məbləğ seç</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
              {AMTS.map(a => (
                <button key={a.coin} onClick={() => setAmount(a)}
                  style={{ background: amount?.coin===a.coin?"rgba(226,194,125,.12)":"rgba(255,255,255,.04)", border: `1px solid ${amount?.coin===a.coin?"rgba(226,194,125,.32)":"rgba(255,255,255,.09)"}`, borderRadius: 14, padding: "14px 10px", cursor: "pointer", textAlign: "center", fontFamily: "inherit", position: "relative" }}>
                  {a.tag && <span style={{ position: "absolute", top: -7, right: 6, background: "#ef4444", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{a.tag}</span>}
                  <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 17, margin: "0 0 2px" }}>{a.azn} AZN</p>
                  <p style={{ color: "#9ca3af", fontSize: 11, margin: 0 }}>◈ {a.coin} Coin</p>
                </button>
              ))}
            </div>
            <p style={S.slbl}>Ödəniş üsulu</p>
            {[
              {k:"visa",icon:"💳",t:"Visa / MasterCard",s:"Bank kartı ilə ödəniş"},
              {k:"azt",icon:"🏦",t:"AZT Bank (IBAN)",s:"Bank köçürməsi"},
              {k:"crypto",icon:"₿",t:"Kripto (AZT Coin)",s:"TRC-20 USDT · Tron şəbəkəsi"},
            ].map(m => (
              <button key={m.k} onClick={() => { if(!amount)return; setMethod(m.k); setStep(2); }}
                style={{ background: method===m.k?"rgba(226,194,125,.07)":"rgba(255,255,255,.03)", border: `1px solid ${method===m.k?"rgba(226,194,125,.22)":"rgba(255,255,255,.08)"}`, borderRadius: 14, padding: "13px 15px", cursor: "pointer", display: "flex", alignItems: "center", width: "100%", fontFamily: "inherit", marginBottom: 8 }}>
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
                2. Ödəniş çekini şəkil kimi <b>@tepishaz_bot</b>-a göndərin<br />
                3. 5–10 dəq. ərzində balansınız artırılacaq ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={S.btn}>✅ Çek göndərildi</button>
            <button onClick={() => setStep(1)} style={{ ...S.ghost, marginTop: 8 }}>← Geri</button>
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
                2. Köçürmə çekini <b>@tepishaz_bot</b>-a göndərin<br />
                3. Balansınız qısa müddətdə artırılacaq ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={S.btn}>✅ Köçürüldü</button>
            <button onClick={() => setStep(1)} style={{ ...S.ghost, marginTop: 8 }}>← Geri</button>
          </div>
        )}

        {step === 2 && method === "crypto" && (
          <div>
            <div style={{ background: "rgba(16,185,129,.06)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 14, padding: "15px 16px", marginBottom: 12 }}>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 4px" }}>🔐 Kripto Cüzdan (TRC-20 · Tron)</p>
              <p style={{ color: "#10b981", fontWeight: 700, fontSize: 12, margin: "0 0 5px", wordBreak: "break-all" }}>{CRYPTO}</p>
              <p style={{ color: "#9ca3af", fontSize: 11, margin: 0 }}>Şəbəkə: <b style={{ color: "#f9fafb" }}>TRC-20</b> · Məbləğ: <b style={{ color: "#f9fafb" }}>${amount?.azn} USDT</b></p>
            </div>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 15px", marginBottom: 14 }}>
              <p style={{ color: "#fbbf24", fontSize: 12, fontWeight: 700, margin: "0 0 7px" }}>⚠️ Vacib:</p>
              <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.8, margin: 0 }}>
                1. Yalnız <b>TRC-20 (Tron)</b> şəbəkəsindən istifadə edin<br />
                2. ERC-20 ilə göndərməyin — coinlər itirilər!<br />
                3. Txid-i <b>@tepishaz_bot</b>-a göndərin<br />
                4. 1–3 blok sonra aktivləşir ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={S.btn}>✅ Ödədim</button>
            <button onClick={() => setStep(1)} style={{ ...S.ghost, marginTop: 8 }}>← Geri</button>
          </div>
        )}
      </div>
    </div>
  );
}



