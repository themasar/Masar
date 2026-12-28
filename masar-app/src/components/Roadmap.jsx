import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom"; // ضفنا ده عشان زر العودة
import {
    FaHome, FaBookOpen, FaRegEdit, FaCalendarAlt, FaChartLine, FaCog, FaUser,
} from "react-icons/fa";
import { Bell, ArrowLeft, Lock, Minus, Plus } from "lucide-react";

const nav = [
    { label: "لوحة التحكم", icon: FaHome },
    { label: "خريطة الطريق", icon: FaBookOpen },
    { label: "المهام والمشاريع", icon: FaRegEdit },
    { label: "جدول التعلّم", icon: FaCalendarAlt },
    { label: "تقدّمي", icon: FaChartLine },
    { label: "الإعدادات", icon: FaCog },
];

const phases = [
    {
        n: "01",
        title: "أساسيات البيانات والذكاء الاصطناعي",
        desc: "ابدأ من المفاهيم الأساسية وتعلّم كيف تتحول البيانات إلى قرار",
        weeks: "4 أسابيع",
        lessons: [
            { t: "ما هو الذكاء الاصطناعي؟", type: "درس", unlocked: true },
            { t: "تنظيف البيانات", type: "درس" },
            { t: "تنظيف البيانات", type: "درس" },
            { t: "تنظيف البيانات", type: "درس" },
        ],
    },
    { n: "02", title: "التعلّم الآلي", desc: "تدرّب على بناء نماذج التنبؤ وتقييم نتائجها", weeks: "5 أسابيع", locked: true },
    { n: "03", title: "تطبيقات الذكاء الاصطناعي", desc: "طبّق نماذج الذكاء الاصطناعي على سوق العمل", weeks: "4 أسابيع", locked: true },
    { n: "04", title: "مشروع التخرج والاستعداد للعمل", desc: "أنجز مشروع بيانات متكامل لحل مشكلة حقيقية", weeks: "4 أسابيع", locked: true },
];

const css = `
@import url("https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap");

.rm-page{
  --bg:#0a1424; --card:#0d1829; --border:#203149; --blue:#3b82f6;
  --muted:#8393ad; --lime:#e8f24b; --green:#22c55e;
  display:flex; gap:28px; min-height:100vh; padding:24px; color:#fff;
  font-family:"Cairo",sans-serif; background:var(--bg);
}
.rm-page *{box-sizing:border-box}
.rm-page button{font-family:inherit}

/* ===== Sidebar (212px) ===== */
.rm-side{width:212px;flex-shrink:0;position:sticky;top:24px;height:calc(100vh - 48px);min-height:620px;
  display:flex;flex-direction:column;padding:24px 12px 20px;border-radius:16px;
  border:1px solid var(--border);background:var(--card)}
.rm-logo{display:flex;justify-content:center;height:44px;align-items:center;margin-bottom:48px;transition:transform .3s}
.rm-logo:hover{transform:scale(1.1) rotate(-3deg)}
.rm-nav{display:flex;flex-direction:column;gap:8px;flex:1}
.rm-nav-item{position:relative;display:flex;align-items:center;gap:12px;height:41px;padding:0 14px;
  border-radius:10px;color:#e6ecf7;font-size:12.5px;font-weight:600;cursor:pointer;
  background:transparent;border:1px solid transparent;text-align:right;width:100%;
  transition:background .2s, transform .2s, border-color .2s}
.rm-nav-item svg{font-size:15px;color:#c3cee2;flex-shrink:0;transition:transform .2s}
.rm-nav-item:first-child svg{color:#3b82f6}
.rm-nav-item:hover{background:rgba(59,130,246,.1);transform:translateX(-3px)}
.rm-nav-item:hover svg{transform:scale(1.18)}
.rm-nav-item:active{transform:scale(.97)}
.rm-nav-item.active{background:#13284a;border-color:#1c3a6b}
.rm-nav-item.active svg{color:#dbe7ff}
.rm-nav-item.active::after{content:"";position:absolute;right:5px;top:22%;height:56%;width:3px;
  border-radius:3px;background:#60a5fa}
.rm-side-user{display:flex;align-items:center;gap:10px;padding:14px 4px 0;border-top:1px solid var(--border)}
.rm-avatar{width:30px;height:30px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;
  background:linear-gradient(135deg,#38bdf8,#2563eb);color:#fff;font-size:13px;
  object-fit: cover; /* تمت الإضافة عشان الصورة تظبط */
}
.rm-user-name{font-size:11.5px;font-weight:700;line-height:1.3}
.rm-user-sub{font-size:9.5px;color:var(--muted)}

/* ===== Main ===== */
.rm-main{flex:1;min-width:0;padding-top:16px}
.rm-topbar{display:flex;justify-content:space-between;align-items:center;height:44px;margin-bottom:38px}
.rm-top-user{display:flex;align-items:center;gap:10px;height:44px;padding:0 8px 0 16px;border-radius:12px;
  border:1px solid var(--border);background:var(--card);font-size:12px;font-weight:700;
  transition:transform .2s, border-color .2s;cursor:pointer}
.rm-top-user:hover{transform:translateY(-2px);border-color:#60a5fa}
.rm-top-actions{display:flex;align-items:center;gap:10px}
.rm-icon-btn,.rm-back{position:relative;background:var(--card);border:1px solid var(--border);
  color:#fff;border-radius:10px;height:40px;cursor:pointer;transition:all .2s}
.rm-icon-btn{width:40px;display:grid;place-items:center}
.rm-icon-btn .dot{position:absolute;top:10px;right:11px;width:7px;height:7px;border-radius:50%;background:#ef4444}
.rm-icon-btn.ring svg{animation:ring .5s}
.rm-back{display:flex;align-items:center;gap:8px;padding:0 16px;font-size:11px;font-weight:600}
.rm-back svg{transition:transform .2s}
.rm-back:hover svg{transform:translateX(-4px)}
.rm-icon-btn:hover,.rm-back:hover{border-color:#60a5fa;background:#12284b;transform:translateY(-2px)}
.rm-icon-btn:active,.rm-back:active{transform:scale(.94)}
.rm-container{max-width:924px}

/* hero (924 x 160) */
.rm-hero{position:relative;height:160px;display:flex;flex-direction:column;justify-content:center;
  padding:0 48px 0 24px;border-radius:16px;border:1px solid var(--border);background:var(--card);
  transition:transform .3s, border-color .3s}
.rm-hero:hover{transform:translateY(-3px);border-color:#2f4a73}
.rm-hero::before{content:"";position:absolute;right:28px;top:34px;bottom:34px;width:3px;
  border-radius:3px;background:#4f94f7}
.rm-badge{align-self:flex-start;background:#162c52;color:#a9c8ff;font-size:10px;
  font-weight:600;padding:3px 16px;border-radius:6px;margin-bottom:8px}
.rm-hero h1{margin:0 0 4px;font-size:28px;font-weight:800;line-height:1.3}
.rm-hero p{margin:0;color:#aab7cf;font-size:11.5px}
.rm-h2{font-size:21px;font-weight:800;margin:36px 0 30px;line-height:1.4}

/* phase */
.rm-phase{border-radius:14px;margin-bottom:14px;border:1px solid var(--border);
  background:var(--card);transition:border-color .25s, transform .25s}
.rm-phase:hover{transform:translateY(-2px);border-color:#34527d}
.rm-phase.open{border-color:#2b5aa8}
.rm-phase-head{display:flex;align-items:center;gap:16px;padding:20px 22px;cursor:pointer}
.rm-num{width:42px;height:42px;border-radius:9px;display:grid;place-items:center;flex-shrink:0;
  font-weight:800;font-size:13px;color:#8fbaff;background:#10264a;
  border:1px solid #2b5aa8;transition:transform .25s}
.rm-phase-head:hover .rm-num{transform:scale(1.08) rotate(-4deg)}
.rm-phase:not(.open) .rm-num{background:#0b1627;border-color:var(--border);color:#9fb0cc}
.rm-phase-text{flex:1;min-width:0}
.rm-phase-text h3{margin:0;font-size:16px;font-weight:700;line-height:1.4}
.rm-phase-text p{margin:2px 0 0;color:var(--muted);font-size:10.5px}
.rm-locked{display:block;color:var(--muted);font-size:9px;margin-bottom:0}
.rm-phase-meta{display:flex;align-items:center;gap:12px}
.rm-weeks{border:1px solid var(--border);background:#0b1627;border-radius:9px;
  padding:5px 14px;text-align:center;line-height:1.3;min-width:66px}
.rm-weeks b{display:block;font-size:10.5px}
.rm-weeks span{font-size:8.5px;color:var(--muted)}
.rm-toggle{width:28px;height:28px;border-radius:7px;border:1px solid var(--border);
  background:#0b1627;color:#fff;display:grid;place-items:center;cursor:pointer;
  transition:transform .2s, background .2s}
.rm-phase.open .rm-toggle{border-color:#2b5aa8;background:#10264a}
.rm-toggle:hover{transform:scale(1.15);background:#16315c}
.rm-toggle:active{transform:scale(.9)}

.rm-collapse{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease}
.rm-collapse.open{grid-template-rows:1fr}
.rm-collapse > div{overflow:hidden}
.rm-lessons{padding:0 22px 22px;display:flex;flex-direction:column;gap:10px}
.rm-lockmsg{margin:0 22px 18px;padding:10px 14px;border-radius:10px;color:var(--muted);
  font-size:11px;border:1px dashed var(--border);display:flex;gap:8px;align-items:center}

/* lessons */
.rm-lesson{display:flex;justify-content:space-between;align-items:center;cursor:pointer;height:54px;
  background:#0a1424;border:1px solid var(--border);border-radius:10px;
  padding:0 16px;transition:transform .2s, border-color .2s, background .2s}
.rm-lesson:hover{transform:translateX(-4px);border-color:#4a76b8}
.rm-lesson:active{transform:scale(.985)}
.rm-lesson.current{background:#0d1f3c;border-color:#2b5aa8}
.rm-lesson.shake{animation:shake .4s}
.rm-lesson-right{display:flex;align-items:center;gap:12px}
.rm-lesson-n{width:24px;height:24px;border-radius:6px;background:#12306b;border:1px solid #2b5aa8;
  display:grid;place-items:center;font-size:10px;font-weight:700;color:#cfe1ff}
.rm-lock{color:#8393ad}
.rm-lesson-t{font-size:13px;font-weight:700}
.rm-lesson-left{display:flex;align-items:center;gap:8px}
.rm-tag{font-size:9px;padding:2px 10px;border-radius:5px;font-weight:600}
.rm-tag.blue{background:#12306b;color:#9cc2ff}
.rm-tag.green{background:#0f3a24;color:#4ade80}
.rm-start{background:var(--lime);color:#111;border:0;border-radius:7px;height:30px;padding:0 18px;
  font-weight:800;font-size:11px;cursor:pointer;transition:transform .2s, box-shadow .2s}
.rm-start:hover{transform:scale(1.08);box-shadow:0 0 16px rgba(232,242,75,.45)}
.rm-start:active{transform:scale(.93)}
.rm-preview{background:transparent;color:#fff;border:1px solid var(--border);border-radius:7px;
  height:30px;padding:0 18px;font-size:10.5px;font-weight:600;cursor:pointer;transition:all .2s}
.rm-preview:hover{background:rgba(255,255,255,.07);border-color:#60a5fa;transform:scale(1.06)}
.rm-preview:active{transform:scale(.93)}

@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
@keyframes ring{0%,100%{transform:rotate(0)}25%{transform:rotate(18deg)}50%{transform:rotate(-16deg)}75%{transform:rotate(10deg)}}
`;

function Logo() {
    return (
        <svg width="48" height="40" viewBox="0 0 64 52" fill="none" stroke="#7fa8e6"
            strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            <path d="M4 46V6l14 14L32 6l14 14L60 6v40L46 32 32 46 18 32z" />
            <path d="M12 38V18l6 6M52 38V18l-6 6" opacity=".7" />
        </svg>
    );
}

export default function Roadmap() {
    const navigate = useNavigate(); // تعريف دالة التنقل
    const [open, setOpen] = useState(0);
    const [activeNav, setActiveNav] = useState(1);
    const [sel, setSel] = useState(0);
    const [started, setStarted] = useState(false);
    const [shake, setShake] = useState(-1);
    const [bell, setBell] = useState({ dot: true, ring: false });
    const [userName, setUserName] = useState("متعلّم مسار");

    useEffect(() => {
        const load = async () => {
            const { data } = await supabase.auth.getSession();
            if (!data.session) return;

            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/identity/profile`, {
                headers: { Authorization: `Bearer ${data.session.access_token}` },
            });
            if (!res.ok) return;

            const { firstName, lastName } = await res.json();
            const fullName = [firstName, lastName].filter(Boolean).join(" ");
            if (fullName) setUserName(fullName);
        };

        load().catch(console.error);
    }, []);
    const clickLesson = (k, l) => {
        if (l.unlocked || k === sel) return setSel(k);
        setShake(k);
        setTimeout(() => setShake(-1), 400);
    };

    return (
        <div className="rm-page" dir="rtl">
            <style>{css}</style>

            <aside className="rm-side">
                <div className="rm-logo"><Logo /></div>
                <nav className="rm-nav">
                    {nav.map(({ label, icon: Icon }, i) => (
                        <button
                            key={label}
                            className={"rm-nav-item" + (activeNav === i ? " active" : "")}
                            onClick={() => setActiveNav(i)}
                        >
                            <Icon />
                            <span>{label}</span>
                        </button>
                    ))}
                </nav>
                <div className="rm-side-user">
                    {/* الصورة الشخصية في القائمة الجانبية */}
                    <img src="/profile.jpg" alt="User" className="rm-avatar" />
                    <div>
                        <div className="rm-user-name">{userName}</div>
                        <div className="rm-user-sub">الخطة المجانية</div>
                    </div>
                </div>
            </aside>

            <main className="rm-main">
                <div className="rm-topbar">
                    <div className="rm-top-user">
                        {/* الصورة الشخصية في الشريط العلوي */}
                        <img src="/profile.jpg" alt="User" className="rm-avatar" />
                        <span>{userName}</span>
                    </div>
                    <div className="rm-top-actions">
                        <button
                            className={"rm-icon-btn" + (bell.ring ? " ring" : "")}
                            onClick={() => {
                                setBell({ dot: false, ring: true });
                                setTimeout(() => setBell((b) => ({ ...b, ring: false })), 500);
                            }}
                        >
                            <Bell size={16} />
                            {bell.dot && <span className="dot" />}
                        </button>

                        {/* زر العودة معدل عشان يروح على /home */}
                        <button className="rm-back" onClick={() => navigate("/home")}>
                            <ArrowLeft size={14} /> العودة للرئيسية
                        </button>
                    </div>
                </div>

                <div className="rm-container">
                    <section className="rm-hero">
                        <span className="rm-badge">مسارك الحالي</span>
                        <h1>الذكاء الاصطناعي</h1>
                        <p>استكشاف عالم البيانات، نماذج التنبؤ، وتطبيقات تعلّم الآلة المتقدمة</p>
                    </section>

                    <h2 className="rm-h2">مراحل المسار</h2>

                    {phases.map((p, i) => {
                        const isOpen = open === i;
                        return (
                            <section key={p.n} className={"rm-phase" + (isOpen ? " open" : "")}>
                                <div className="rm-phase-head" onClick={() => setOpen(isOpen ? -1 : i)}>
                                    <div className="rm-num">{p.n}</div>
                                    <div className="rm-phase-text">
                                        {p.locked && <small className="rm-locked">مرحلة مقفلة</small>}
                                        <h3>{p.title}</h3>
                                        <p>{p.desc}</p>
                                    </div>
                                    <div className="rm-phase-meta">
                                        <div className="rm-weeks">
                                            <b>{p.weeks}</b>
                                            <span>4 دروس</span>
                                        </div>
                                        <button className="rm-toggle" aria-label="toggle">
                                            {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                                        </button>
                                    </div>
                                </div>

                                <div className={"rm-collapse" + (isOpen ? " open" : "")}>
                                    <div>
                                        {p.lessons ? (
                                            <div className="rm-lessons">
                                                {p.lessons.map((l, k) => {
                                                    const current = sel === k;
                                                    return (
                                                        <div
                                                            key={k}
                                                            className={"rm-lesson" + (current ? " current" : "") + (shake === k ? " shake" : "")}
                                                            onClick={() => clickLesson(k, l)}
                                                        >
                                                            <div className="rm-lesson-right">
                                                                {l.unlocked
                                                                    ? <span className="rm-lesson-n">{k + 1}</span>
                                                                    : <Lock size={14} className="rm-lock" />}
                                                                <span className="rm-lesson-t">{l.t}</span>
                                                            </div>
                                                            <div className="rm-lesson-left">
                                                                <span className="rm-tag blue">{l.type}</span>
                                                                <span className="rm-tag green">٢٠ دقيقة</span>
                                                                {current ? (
                                                                    <button
                                                                        className="rm-start"
                                                                        onClick={(e) => { e.stopPropagation(); setStarted(true); }}
                                                                    >
                                                                        {started ? "متابعة" : "ابدأ الآن"}
                                                                    </button>
                                                                ) : (
                                                                    <button className="rm-preview" onClick={(e) => e.stopPropagation()}>
                                                                        معاينة
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <div className="rm-lockmsg">
                                                <Lock size={14} /> أكمل المرحلة السابقة لفتح هذه المرحلة
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </section>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}