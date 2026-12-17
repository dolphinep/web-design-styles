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

const q = new URLSearchParams(location.search).get("s") as Style | null;
const S: Style = q && (STYLES as readonly string[]).includes(q) ? q : "flat";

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
    <div className={`page s-${S}`} data-style={S}>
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
          <span className="kicker">{S === "swiss" ? "01 — อาหารเช้า" : "เปิด 6 โมงเช้า ทุกวัน"}</span>
          <h1 data-ui="headline">
            ไข่ดาวขอบกรอบ
            <br />
            ไข่แดงเยิ้ม
          </h1>
          <p>ข้าวไข่ดาว โจ๊ก ขนมปังไข่กระทะ ทำสดทุกจาน ส่งถึงออฟฟิศก่อน 9 โมง</p>
          <div className="row">
            <button data-ui="cta" className="btn big">
              สั่งอาหารเช้า
            </button>
            <button className="btn ghost big">ดูเมนู</button>
          </div>
        </div>
        <div data-ui="hero-image" className="hero-img">
          <div className="plate">
            <Egg size={250} />
            <Egg size={150} tilt={30} />
          </div>
        </div>
      </section>

      <section data-ui="menu" className="menu">
        {MENU.map((m, i) => (
          <article key={m.n} className="card" data-ui={`card-${i + 1}`}>
            <div className="thumb">
              <Egg size={84} tilt={i * 20 - 10} />
            </div>
            <div className="info">
              <div className="name">
                {m.n}
                {m.t && <span className="tag">{m.t}</span>}
              </div>
              <div className="price">{m.p} บาท</div>
            </div>
            <button className="btn add" aria-label="เพิ่ม">
              +
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
