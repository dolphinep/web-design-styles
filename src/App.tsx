import React from "react";

/**
 * "บ้านไข่ดาว" — the same landing page of a made-up breakfast shop, dressed in one design style per page.
 * ?s=<style> picks the style. Markup stays identical across styles; only CSS (scoped under .s-<style>)
 * and a few decorative layers change, so the video can show "same page, different style name".
 * Every region carries data-ui="<name>" so capture.mjs can record its box for zooming in the video.
 * Food pictures are drawn in CSS (no stock photos).
 */

export const STYLES = [
  "slop", // the generic "make it pretty" look AI tends to give (hook baseline)
  "flat",
  "skeuo",
  "neumorph",
  "glass",
  "brutal",
  "clay",
  "swiss",
  "editorial",
  "y2k",
  "aurora",
] as const;
type Style = (typeof STYLES)[number];

const params = new URLSearchParams(location.search);
const q = params.get("s") as Style | null;
const S: Style = q && (STYLES as readonly string[]).includes(q) ? q : "flat";

/**
 * ?fix=0..8 — the design-terms companion ("ศัพท์ดีไซน์ 8 คำ ไว้สั่ง AI"): the same page starts broken in eight ways and
 * each step fixes exactly one term, in this order. fix=0 = everything broken, fix=8 = everything fixed.
 * Each unfixed term adds a `bad-<term>` class to the page; the fixed look is plain `.s-fix` (see style.css).
 */
export const TERMS = ["contrast", "hierarchy", "whitespace", "proximity", "alignment", "line", "consistency", "color"] as const;
const fixParam = params.get("fix");
/**
 * ?type=<name> — the font-names companion ("10 ชื่อฟอนต์ ไว้สั่ง AI"): the fixed page (fix=8) with only the type changed.
 * &v=<value> drives the adjustable ones (weight 100–900, lh line-height, ls letter-spacing in em) and `display&v=body`;
 * &grid=1 outlines every character of the receipt prices (shows monospace = every character the same width).
 */
export const TYPES = ["serif", "sans", "display", "hand", "mono", "looped", "loopless", "weight", "lh", "ls", "pair"] as const;
const typeParam = params.get("type");
const TYPE = typeParam && (TYPES as readonly string[]).includes(typeParam) ? typeParam : null;
const V = params.get("v");
const GRID = params.get("grid") === "1";
const FIX = TYPE ? 8 : fixParam === null ? null : Math.max(0, Math.min(TERMS.length, Number(fixParam) || 0));
const pageClass =
  FIX === null ? `s-${S}` : ["s-fix", ...TERMS.slice(FIX).map((t) => `bad-${t}`), ...(TYPE ? ["s-type", `t-${TYPE}`, V === "body" ? "t-body" : ""] : [])].filter(Boolean).join(" ");
/** inline CSS variables for the adjustable types */
const typeVars: Record<string, string> =
  TYPE === "weight" ? { "--t-weight": String(Number(V ?? 700)) } : TYPE === "lh" ? { "--t-lh": String(Number(V ?? 1.6)) } : TYPE === "ls" ? { "--t-ls": `${Number(V ?? 0.1)}em` } : {};

/** prices on a little receipt; with ?grid=1 every character gets its own outlined cell */
function Cells({ text }: { text: string }) {
  if (!GRID) return <>{text}</>;
  return <>{[...text].map((c, i) => <span key={i} className="cell">{c}</span>)}</>;
}
function Receipt() {
  const rows: [string, string][] = [["ข้าวไข่ดาวกุนเชียง ×2", "110.00"], ["ขนมปังไข่กระทะ", "65.00"], ["โจ๊กหมูไข่ลวก", "50.00"]];
  return (
    <div className="receipt" data-ui="receipt">
      <div className="r-head">ออเดอร์ <span className="num"><Cells text="#1042" /></span></div>
      {rows.map(([n, p], i) => (
        <div className="r-row" key={n}>
          <span>{n}</span>
          <span className="num" data-ui={`r-price-${i + 1}`}><Cells text={p} /></span>
        </div>
      ))}
      <div className="r-row r-total"><span>รวม</span><span className="num" data-ui="r-total"><Cells text="225.00" /></span></div>
    </div>
  );
}

const MENU = [
  { n: "ข้าวไข่ดาวกุนเชียง", p: 55, t: "ขายดี" },
  { n: "ขนมปังไข่กระทะ", p: 65, t: "ใหม่" },
  { n: "โจ๊กหมูไข่ลวก", p: 50, t: "" },
];

function Egg({ size = 120, tilt = 0 }: { size?: number; tilt?: number }) {
  return (
    <div className="egg" style={{ width: size, height: size * 0.86, transform: `rotate(${tilt}deg)` }}>
      <i style={{ width: size * 0.42, height: size * 0.42 }} />
    </div>
  );
}

/** Decorative layers that some styles need behind/over the page (blobs, stars, textures). */
function Deco() {
  if (S === "glass" || S === "aurora" || S === "slop")
    return (
      <div className="deco" aria-hidden>
        <b className="blob b1" />
        <b className="blob b2" />
        <b className="blob b3" />
      </div>
    );
  if (S === "y2k")
    return (
      <div className="deco" aria-hidden>
        {[
          [6, 18, 46], [88, 12, 30], [52, 6, 22], [94, 70, 40], [3, 78, 26], [44, 92, 34],
        ].map(([x, y, s], i) => (
          <b key={i} className="spark" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s }} />
        ))}
      </div>
    );
  if (S === "editorial")
    return (
      <div className="masthead" data-ui="masthead">
        <span>ฉบับที่ 12 · ธันวาคม 2026</span>
        <span>ร้านอาหารเช้า · ซอยสุขุมวิท 22</span>
      </div>
    );
  return null;
}

export function App() {
  return (
    <div className={`page ${pageClass}`} data-style={TYPE ? `type-${TYPE}` : FIX === null ? S : `fix-${FIX}`} style={typeVars as React.CSSProperties}>
      <Deco />
      <header data-ui="header" className="topnav">
        <div className="logo">
          <i />
          บ้านไข่ดาว
        </div>
        <nav>
          <a>เมนู</a>
          <a>สาขา</a>
          <a>เรื่องของร้าน</a>
        </nav>
        <button className="btn sm" data-ui="nav-cta">
          สั่งเลย
        </button>
      </header>

      <section data-ui="hero" className="hero">
        <div data-ui="hero-text" className="hero-text">
          <span className="kicker" data-ui="kicker">{TYPE ? "FRESH EGGS · SINCE 2016" : S === "swiss" ? "01 — อาหารเช้า" : "เปิด 6 โมงเช้า ทุกวัน"}</span>
          <h1 data-ui="headline">
            ไข่ดาวขอบกรอบ
            <br />
            ไข่แดงเยิ้ม
          </h1>
          <p data-ui="intro">ข้าวไข่ดาว โจ๊ก ขนมปังไข่กระทะ ทำสดทุกจาน ส่งถึงออฟฟิศก่อน 9 โมง</p>
          <div className="row">
            <button data-ui="cta" className="btn big">
              สั่งอาหารเช้า
            </button>
            <button data-ui="ghost" className="btn ghost big">ดูเมนู</button>
          </div>
        </div>
        <div data-ui="hero-image" className="hero-img">
          <div className="plate">
            <Egg size={250} />
            <Egg size={150} tilt={30} />
          </div>
          {TYPE && <Receipt />}
        </div>
      </section>

      <section data-ui="menu" className="menu">
        {MENU.map((m, i) => (
          <article key={m.n} className="card" data-ui={`card-${i + 1}`}>
            <div className="thumb">
              <Egg size={84} tilt={i * 20 - 10} />
            </div>
            <div className="info">
              <div className="name" data-ui={`name-${i + 1}`}>
                {m.n}
                {m.t && <span className="tag">{m.t}</span>}
              </div>
              <div className="price" data-ui={`price-${i + 1}`}>{m.p} บาท</div>
            </div>
            <button className="btn add" aria-label="เพิ่ม" data-ui={`add-${i + 1}`}>
              +
            </button>
          </article>
        ))}
      </section>

      {FIX !== null && (
        <section data-ui="story" className="story">
          <h2>เรื่องของร้าน</h2>
          <p data-ui="story-text">
            บ้านไข่ดาวเริ่มจากรถเข็นหน้าปากซอยเมื่อสิบปีก่อน ทุกวันนี้เรายังทอดไข่ในกระทะเหล็กใบเดิม ใช้ไข่สดจากฟาร์มเล็กๆ
            ที่นครปฐม ทอดทีละฟองให้ขอบกรอบ ไข่แดงยังเยิ้มตอนถึงมือ ข้าวหุงใหม่ทุกเช้า กุนเชียงทำเองไม่ใส่สี
            ถ้าสั่งก่อนเจ็ดโมงครึ่ง เราส่งถึงออฟฟิศย่านสุขุมวิทก่อนเก้าโมง
          </p>
        </section>
      )}

      {FIX !== null && (
        <section data-ui="reviews" className="reviews">
          {[
            ["ไข่แดงเยิ้มจริง ขอบกรอบทุกครั้ง สั่งมาออฟฟิศทุกวันพุธ", "คุณมิน · ทองหล่อ"],
            ["โจ๊กหมูไข่ลวกร้อนถึงมือ ส่งเร็วกว่าที่บอกอีก", "คุณต้น · อโศก"],
            ["ขนมปังไข่กระทะอร่อยมาก ลูกชอบ ต้องสั่งเพิ่มทุกรอบ", "คุณแพร · พร้อมพงษ์"],
          ].map(([q, who]) => (
            <figure key={who} className="review">
              <blockquote>“{q}”</blockquote>
              <figcaption>{who}</figcaption>
            </figure>
          ))}
        </section>
      )}

      {FIX !== null && (
        <footer data-ui="footer" className="foot">
          <div className="logo"><i />บ้านไข่ดาว</div>
          <span>เปิดทุกวัน 06:00–11:00</span>
          <span>ซอยสุขุมวิท 22 · โทร 02-000-0000</span>
        </footer>
      )}
    </div>
  );
}
