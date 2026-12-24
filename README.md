# Web design styles — 10 names to tell an AI

One made-up breakfast shop, **บ้านไข่ดาว** ("fried egg house"), and one landing page, dressed in 10 design styles.
The markup and the words never change. Only the CSS does. If you only ask an AI for "a nice modern website" you tend to get the purple-gradient look below. Name the style and you get the page you want.

Companion code for the breakfastz Short "สไตล์ดีไซน์แต่ละแบบเรียกว่าอะไร? 10 ชื่อ ไว้สั่ง AI ทำเว็บ" ([breakfastz.dev](https://breakfastz.dev)).

```bash
git clone https://github.com/dolphinep/web-design-styles.git
cd web-design-styles
npm install
npm run dev     # http://localhost:5185/?s=glass
```

Every style is one URL: `?s=slop | flat | skeuo | neumorph | glass | brutal | clay | swiss | editorial | y2k | aurora`.
The page is in [`src/App.tsx`](src/App.tsx). Each style is one block in [`src/style.css`](src/style.css), scoped under `.s-<style>`, so you can read a style's whole recipe in one place. The food pictures are drawn in CSS, no stock photos. The page stacks into one column at phone width.

### What you get from "make it pretty and modern" (`?s=slop`)

![Dark page with purple and pink glow, gradient headline and gradient buttons](docs/screenshots/slop.png)

| # | Style | What it looks like | Page |
|---|---|---|---|
| 1 | [Skeuomorphism](#1-skeuomorphism) | Copies real materials: wood, paper, glossy raised buttons | `?s=skeuo` |
| 2 | [Flat design](#2-flat-design) | Solid colours, no shadows, no gloss | `?s=flat` |
| 3 | [Neumorphism](#3-neumorphism) | Everything the colour of the background, raised by a light and a dark shadow | `?s=neumorph` |
| 4 | [Glassmorphism](#4-glassmorphism) | Frosted, see-through panels over bright colour | `?s=glass` |
| 5 | [Claymorphism](#5-claymorphism) | Puffy pastel shapes, like modelling clay | `?s=clay` |
| 6 | [Neubrutalism](#6-neubrutalism) | Thick black borders, hard black shadows, loud colours | `?s=brutal` |
| 7 | [Swiss style](#7-swiss-style) | Strict grid, big sans-serif type, black, white and one red | `?s=swiss` |
| 8 | [Editorial](#8-editorial) | Serif headlines and thin rules, like a magazine | `?s=editorial` |
| 9 | [Y2K](#9-y2k) | Chrome type, glossy buttons, sparkles, pink, blue and silver | `?s=y2k` |
| 10 | [Aurora gradient](#10-aurora-gradient) | Dark background with soft, blurred light | `?s=aurora` |

Each section ends with the prompt shown in the video (Thai). Copy it, change the details, and paste it into your AI coding tool.

## 1. Skeuomorphism

"A design practice incorporating real-world elements into digital interfaces" ([NN/g](https://www.nngroup.com/articles/skeuomorphism/)). It was at its peak in the early 2010s.

![Wooden background, a paper card with a dashed stitch, a white china plate and glossy red buttons](docs/screenshots/skeuo.png)

```text
ทำหน้าเว็บแบบ skeuomorphism: พื้นลายไม้ การ์ดกระดาษ ปุ่มนูนมันวาว
```

## 2. Flat design

"Defined by the absence of glossy or three-dimensional visual effects" ([NN/g](https://www.nngroup.com/articles/flat-design/)). Watch out: with no shadows at all, people can't always tell what is clickable.

![White page, solid blue picture block, solid red buttons, no shadows](docs/screenshots/flat.png)

```text
ทำแบบ flat design สีทึบ ไม่มีเงา แต่ปุ่มต้องดูออกว่ากดได้
```

## 3. Neumorphism

Same colour as the background, shaped by a light shadow on one side and a dark one on the other. The style went viral from one Dribbble shot; even [the article that made the name popular](https://hype4.academy/articles/design/neumorphism-in-user-interfaces) warns that the pressed state "has too little contrast". Buttons and their states need at least 3:1 contrast ([WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).

![Light grey page where cards and buttons bulge out of the background with soft shadows](docs/screenshots/neumorph.png)

```text
ทำแบบ neumorphism พื้นเทาอ่อน เงาสว่าง-มืดคู่กัน ปุ่มหลัก contrast อย่างน้อย 3:1
```

## 4. Glassmorphism

"Different levels of translucency to create depth" ([NN/g](https://www.nngroup.com/articles/glassmorphism/)). In CSS it is [`backdrop-filter: blur()`](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter) on a half-transparent panel. Apple brought glass back in 2025 as [Liquid Glass](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/). Text on glass can be hard to read, so check it.

![Orange to pink to blue gradient with coloured circles blurred behind frosted cards](docs/screenshots/glass.png)

```text
ทำการ์ดแบบ glassmorphism ใช้ backdrop-filter: blur บนพื้นไล่สีสด ตัวหนังสือต้องอ่านง่าย
```

## 5. Claymorphism

"Two inner shadows (dark and light) and an outer (usually darker) shadow to achieve a soft 3D and floating effect" ([Smashing Magazine](https://smashingmagazine.com/2022/03/claymorphism-css-ui-design-trend/)).

![Lilac page with puffy pastel cards and a pink picture block, all with big rounded corners](docs/screenshots/clay.png)

```text
ทำแบบ claymorphism สีพาสเทล มุมมนมาก เงานอก 1 ชั้น เงาใน 2 ชั้น
```

## 6. Neubrutalism

"High contrast, blocky layouts, bold colors, thick borders, and 'unpolished' elements", with "solid, single-color shadows (e.g., a black drop shadow offset by 4px)" ([NN/g](https://www.nngroup.com/articles/neobrutalism/)).

![Cream page, yellow header bar, mint picture block and coloured cards, all with thick black borders and hard black shadows](docs/screenshots/brutal.png)

```text
ทำแบบ neubrutalism ขอบดำ 3px เงาดำทึบเลื่อน 4px สีจัด มุมเหลี่ยม
```

## 7. Swiss style

Also called the International Style: a strict grid and sans-serif type ([Smashing Magazine](https://www.smashingmagazine.com/2009/07/lessons-from-swiss-style-graphic-design/)). The faint red lines are the 12-column grid.

![White page with a huge black headline, a solid red picture block and a strict grid of thin lines](docs/screenshots/swiss.png)

```text
ทำแบบ swiss style กริด 12 คอลัมน์ ตัวหนังสือ sans-serif ใหญ่ชิดซ้าย ใช้แค่ดำ ขาว แดง
```

## 8. Editorial

A magazine page: issue line on top, double rule under the name, serif headline, thin rules between columns.

![Cream page laid out like a magazine with a serif headline, thin rules and a framed picture](docs/screenshots/editorial.png)

```text
ทำแบบ editorial เหมือนนิตยสาร หัวข้อ serif ใหญ่ เส้นคั่นบาง
```

## 9. Y2K

"Metallics, gloss, mirror and 3-D" from the turn of the millennium ([AIGA Eye on Design](https://eyeondesign.aiga.org/the-y2k-aesthetic-is-fully-back-but-can-it-stick-around/)).

![Pastel sky page with a chrome headline, a glossy blue blob, shiny pink pill buttons and sparkles](docs/screenshots/y2k.png)

```text
ทำแบบ Y2K ตัวหนังสือโครเมียม ปุ่มเงาวาว ชมพู ฟ้า เงิน มีประกาย
```

## 10. Aurora gradient

A dark page with two or three big, blurred blobs of colour behind clean white type.

![Near-black page with green, blue and orange light glowing behind the content](docs/screenshots/aurora.png)

```text
ทำแบบ aurora gradient พื้นมืด วงแสงเบลอ 2–3 สี ตัวหนังสือขาวอ่านง่าย
```

## On a phone

| Neubrutalism | Glassmorphism |
|---|---|
| <img src="docs/screenshots/brutal-phone.png" width="300" alt="Neubrutalism page at phone width, picture on top, one card per row"> | <img src="docs/screenshots/glass-phone.png" width="300" alt="Glassmorphism page at phone width"> |

## Screenshots

`npm run capture` (with `npm run dev` running) saves every style to `shots/` at 2×, desktop 1440×900 and phone 390×844, plus `boxes.json`, the box of every `[data-ui]` region (used to zoom in the video). If Playwright asks for a browser, run `npx playwright install chromium` once.

Built with React 18 and Vite 5.

## License

MIT

---

# Bonus: 8 design terms, one fix at a time (`?fix=0..8`)

Companion to the next Short, "ศัพท์ดีไซน์ 8 คำ ไว้สั่ง AI". The same page starts broken in eight ways (`?fix=0`) and each step fixes exactly one term (`?fix=8` = all fixed). Each term that is not fixed yet adds a `bad-<term>` class to the page, so every term's damage is one small block at the end of [`src/style.css`](src/style.css).

| Before (`?fix=0`) | After (`?fix=8`) |
|---|---|
| ![The page with low contrast, flat hierarchy, cramped spacing and too many colours](docs/screenshots/fix-0.png) | ![The same page, fixed](docs/screenshots/fix-8.png) |

| Step | Term | What was broken | Prompt from the video (Thai) | Source |
|---|---|---|---|---|
| 1 | Contrast | Grey-beige text on cream, about 1.6:1 | ตัวหนังสือทุกจุด contrast กับพื้นอย่างน้อย 4.5:1 ตาม WCAG AA | [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| 2 | Visual hierarchy | Headline, intro and buttons all the same size | จัด visual hierarchy: หัวข้อใหญ่สุด รองลงมาเล็กลงทีละขั้น ปุ่มหลักเด่นสุดอันเดียว | [NN/g](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) |
| 3 | Whitespace | Everything packed 4px apart | เพิ่ม whitespace ใช้ระยะเป็นขั้น 8 / 16 / 24 / 32px ทั้งหน้า | [NN/g](https://www.nngroup.com/articles/form-design-white-space/) |
| 4 | Proximity | Each price sits nearer the next dish than its own | จัดกลุ่มด้วย proximity: ของที่เกี่ยวกันชิดกัน ระหว่างกลุ่มห่างกว่า | [NN/g](https://www.nngroup.com/articles/gestalt-proximity/) |
| 5 | Alignment | Left edges at three different places | จัด alignment ให้ทุกอย่างชิดซ้ายตามกริดเดียวกัน | |
| 6 | Line length | The story paragraph runs the full page width | ย่อหน้าเนื้อหากว้างไม่เกิน 65ch (ประมาณ 50–75 ตัวอักษรต่อบรรทัด) | [Baymard](https://baymard.com/blog/line-length-readability) |
| 7 | Consistency | Every button its own shape and colour | ปุ่มที่ทำหน้าที่เดียวกันใช้สไตล์เดียวกันทั้งเว็บ ทำเป็น component + design token | [NN/g](https://www.nngroup.com/articles/consistency-and-standards/) |
| 8 | 60-30-10 | Six colours everywhere, no accent | ใช้สีแบบ 60-30-10: พื้นหลัก 60% สีรอง 30% สี accent 10% เฉพาะปุ่มหลัก | [NN/g](https://www.nngroup.com/articles/color-enhance-design/) |

`node capture-fix.mjs <outDir>` captures every step at 2x (1440×1000) with the box of every `[data-ui]` element.

---

# Bonus 2: 10 font names (`?type=…`)

Companion to "ตัวหนังสือแบบนี้เรียกว่าอะไร? 10 ชื่อฟอนต์ ไว้สั่ง AI". The fixed page (`?fix=8`) with only the type changed. Every font has Thai (Google Fonts), except JetBrains Mono, which is used only on numbers.

| `?type=` | Name | Font on the page |
|---|---|---|
| `serif` | Serif | Noto Serif Thai |
| `sans` | Sans-serif | IBM Plex Sans Thai |
| `display` (`&v=body` sets the body in it too, to show why not) | Display | Chonburi |
| `hand` | Handwriting | Mali |
| `mono` (`&grid=1` outlines every character) | Monospace | JetBrains Mono on the receipt prices |
| `looped` / `loopless` | Thai looped / loopless | Noto Sans Thai Looped / Noto Sans Thai |
| `weight&v=100…900` | Font weight | Noto Sans Thai |
| `lh&v=1.0…1.8` | Line height | story paragraph |
| `ls&v=0…0.2` | Letter-spacing (em) | the all-caps kicker |
| `pair` | Font pairing | Noto Serif Thai headings + IBM Plex Sans Thai Looped body |

| Serif | Display |
|---|---|
| ![The page with Noto Serif Thai](docs/screenshots/type-serif.png) | ![The page with a Chonburi headline](docs/screenshots/type-display.png) |

`node capture-type.mjs <outDir>` captures every page and every slider step at 2x (1440×1000).
