# Homepage: Option F, Cinematic 3D (Oxblood & Bone)

This is the exact code of the approved homepage design. Save the code block at the bottom as `index.html` and open it in a browser. It needs only an internet connection for Google Fonts.

## What matches the approved design
- Fonts: **Instrument Serif** (headings), **Manrope** (body), **IBM Plex Mono** (labels and dates)
- Colours: hero `#4A0E1C`, page `#EFE8DC`, cards `#F9F4EA`, ink `#1A0D10`, accent `#7A1530`, highlight `#F4B6A6`, "In progress" blue `#2F5D8A`
- 3D hero stage, extruded "Data Science" type, perspective floor, drawing signal line, status ticker, tilted project cards
- Completed / In progress / Planned status system, and all `[placeholders]` where real content is missing

## Differences from the canvas (fixes)
- Buttons and "Details →" no longer wrap onto two lines
- Page is fluid (not fixed at 1280px) with tablet and mobile layouts: the 3D stage becomes a flat card stack, grids become one column
- Added `<main>`, `<footer>`, a skip link, visible focus rings, a meta description and `prefers-reduced-motion` support

## To replace before going live
- `[Your name]`, `[Company]`, `[University]`, dates, skills, project titles and links
- "Your portrait" box: replace it with `<img src="..." alt="...">` and keep the same width and height
- Every `href="#"`: set the real page links, resume PDF, email, LinkedIn and GitHub

## Not included yet (next phase)
- Mobile menu open/close and the light/dark toggle (the button is in the markup, JavaScript comes later)
- Other pages, the Admin Dashboard, and dynamic content from the database

## index.html

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Your Name | Electronics Engineer transitioning into Data Science</title>
<meta name="description" content="Portfolio of [Your name]: Electronics &amp; Telecommunication engineer, former QA intern, now pursuing a Master's in Data Science at Symbiosis.">
<meta name="theme-color" content="#4A0E1C">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&amp;family=Manrope:wght@400;500;600;700&amp;family=IBM+Plex+Mono:wght@500&amp;display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0}a{text-decoration:none;color:inherit}
.r{font-family:Manrope,sans-serif;color:#1A0D10;background:#EFE8DC;width:1280px;line-height:1.6;font-size:16px;overflow:hidden}
h1,h2,h3{font-family:'Instrument Serif',serif;font-weight:400;margin:0;letter-spacing:-.01em;line-height:1}
h2{font-size:72px}h3{font-size:32px}p{margin:0}em{font-style:italic}
.m{font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#6A565A}
.s{padding:112px 72px}.card{background:#F9F4EA;border:1px solid #DCD1BE;border-radius:4px;overflow:hidden}
.btn{display:inline-flex;align-items:center;min-height:54px;padding:0 30px;border-radius:999px;font-weight:600;font-size:15px}
.b1{background:#F4B6A6;color:#4A0E1C}.b2{border:1px solid rgba(245,238,226,.28);color:#F5EEE2}.b3{border:1px solid #1A0D10;color:#1A0D10}
.chip{display:inline-block;padding:3px 12px;border-radius:999px;border:1px solid #BBAE97;color:#4A383C;font-size:14px}
.st{display:inline-flex;align-items:center;gap:8px;font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase}
.st i{width:10px;height:10px;border-radius:50%;display:inline-block}
.c{color:#7A1530}.c i{background:#7A1530}.i{color:#2F5D8A}.i i{border:2px solid #2F5D8A}.p{color:#6A565A}.p i{border:2px dashed #6A565A}
.hd .c{color:#F5EEE2}.hd .c i{background:#F5EEE2}.hd .i{color:#F4B6A6}.hd .i i{border-color:#F4B6A6}.hd .p{color:#E2C3BC}.hd .p i{border-color:#E2C3BC}
.pl{display:flex;align-items:center;justify-content:center;color:#6A565A;font-size:14px;background:#E4DAC9}
.sh{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:56px}

.x3{text-shadow:1px 1px 0 #2A0810,2px 2px 0 #2A0810,3px 3px 0 #2A0810,4px 4px 0 #2A0810,5px 5px 0 #2A0810,6px 6px 0 #2A0810,7px 7px 0 #2A0810,8px 8px 18px rgba(0,0,0,.5)}
.g{position:absolute;border-radius:20px;border:1px solid rgba(245,238,226,.28);background:rgba(245,238,226,.09);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 40px 70px -20px rgba(0,0,0,.55);font-size:15px}
.fa{animation:fa 7s ease-in-out infinite}.fb{animation:fb 6s ease-in-out infinite}.fc{animation:fc 8s ease-in-out infinite}.fd{animation:fd 9s ease-in-out infinite}
@keyframes fa{0%,100%{transform:translateZ(60px)}50%{transform:translateZ(60px) translateY(-14px)}}
@keyframes fb{0%,100%{transform:translateZ(170px)}50%{transform:translateZ(170px) translateY(-18px)}}
@keyframes fc{0%,100%{transform:translateZ(120px)}50%{transform:translateZ(120px) translateY(-12px)}}
@keyframes fd{0%,100%{transform:translateZ(20px)}50%{transform:translateZ(20px) translateY(-10px)}}
.rise{opacity:0;animation:rise .9s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes rise{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
.drift{animation:drift 14s ease-in-out infinite alternate}@keyframes drift{from{transform:translate(0,0)}to{transform:translate(-4%,5%)}}
.floor{animation:floor 6s linear infinite}@keyframes floor{to{background-position:0 80px}}
.wave{stroke-dasharray:2400;stroke-dashoffset:2400;animation:draw 3.5s ease-out .4s forwards}@keyframes draw{to{stroke-dashoffset:0}}
.mq{animation:mq 38s linear infinite}@keyframes mq{to{transform:translateX(-50%)}}
.pj{perspective:1800px}.pj .card{transform:rotateY(-5deg) rotateX(1.5deg);transform-origin:left center;box-shadow:0 40px 60px -28px rgba(26,13,16,.4)}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.rise{opacity:1}.wave{stroke-dashoffset:0}}

.btn{white-space:nowrap}.c,.card .c{white-space:nowrap}
.skip{position:absolute;left:-999px;top:8px;background:#F4B6A6;color:#1A0D10;padding:10px 16px;border-radius:8px;z-index:10}.skip:focus{left:8px}
a:focus-visible,button:focus-visible{outline:3px solid #F4B6A6;outline-offset:3px;box-shadow:0 0 0 6px #1A0D10}
.r{width:100%}
@media (max-width:960px){
 .nv{display:none!important}.mb{display:inline-flex!important;align-items:center;justify-content:center}
 .tb{padding:0 20px!important}
 .hero{height:auto!important;padding-bottom:56px}
 .hc{width:auto!important;padding:48px 20px 0!important}
 h1{font-size:56px!important}h2{font-size:42px!important}
 .stage{position:relative!important;right:auto!important;top:auto!important;width:auto!important;height:auto!important;perspective:none!important;margin:40px 20px 0}
 .s3d{transform:none!important;height:auto!important;transform-style:flat!important}
 .g{position:relative!important;left:auto!important;right:auto!important;top:auto!important;width:100%!important;animation:none!important;transform:none!important;margin-bottom:14px}
 .fa{height:300px!important}
 .s{padding:72px 20px!important}
 [style*="grid-template-columns"]{grid-template-columns:1fr!important}
 .pj .card{transform:none!important}
 .rb,.ct{padding:64px 20px!important}.rb{flex-direction:column;align-items:flex-start!important}
 .ft{padding:40px 20px!important}
 .sh{flex-direction:column;align-items:flex-start!important;gap:12px}
}
@media (max-width:480px){h1{font-size:46px!important}h2{font-size:36px!important}.x3{text-shadow:1px 1px 0 #2A0810,2px 2px 0 #2A0810,3px 3px 0 #2A0810}}
</style>
</head>
<body>
<div class="r"><a class="skip" href="#main">Skip to main content</a>
<div class="hd hero" style="position:relative;overflow:hidden;background:#4A0E1C;color:#F5EEE2;height:940px">
<div class="drift" style="position:absolute;inset:-10%;background:radial-gradient(45% 50% at 75% 40%,rgba(244,182,166,.32),transparent 70%)"></div>
<div style="position:absolute;left:-50%;bottom:-60px;width:200%;height:460px;transform:perspective(560px) rotateX(64deg);transform-origin:50% 100%;background-image:linear-gradient(rgba(245,238,226,.28) 1px,transparent 1px),linear-gradient(90deg,rgba(245,238,226,.28) 1px,transparent 1px);background-size:80px 80px;-webkit-mask-image:linear-gradient(transparent,#000 70%);mask-image:linear-gradient(transparent,#000 70%);opacity:.55" class="floor"></div>
<svg viewBox="0 0 1280 300" preserveAspectRatio="none" style="position:absolute;left:0;top:330px;width:100%;height:240px;opacity:.5" aria-hidden="true"><path class="wave" d="M0 150 C 80 40, 140 260, 220 150 S 360 60, 440 150 S 560 220, 640 150 S 760 120, 840 150 S 1000 150, 1280 150" fill="none" stroke="#F4B6A6" stroke-width="1.5"></path></svg>
<div style="position:absolute;inset:0;background:radial-gradient(110% 90% at 50% 45%,transparent 55%,rgba(0,0,0,.45))"></div>
<div class="tb" style="position:relative;display:flex;justify-content:space-between;align-items:center;height:96px;padding:0 72px;border-bottom:1px solid rgba(245,238,226,.28)">
<div style="font-family:'Instrument Serif',serif;font-size:30px;font-style:italic">S. M.</div>
<nav class="nv" aria-label="Primary" style="display:flex;gap:34px;align-items:center;font-size:15px;color:#E2C3BC"><a href="#" style="color:#F5EEE2">Home</a><a href="#">About</a><a href="#">Experience</a><a href="#">Projects</a><a href="#">Education</a><a href="#">Resume</a><a href="#" class="btn b1" style="min-height:42px;padding:0 22px">Contact</a></nav><button class="mb" aria-label="Open menu" aria-expanded="false" style="display:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(245,238,226,.3);background:transparent;color:#F5EEE2"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 8h16M4 16h16"></path></svg></button></div>
<div class="hc" style="position:relative;padding:72px 72px 0;display:flex;flex-direction:column;gap:30px;width:700px">
<p class="m rise" style="color:#F4B6A6;animation-delay:.1s">Electronics &amp; Telecom &nbsp;→&nbsp; Data Science</p>
<h1 class="rise" style="font-size:104px;line-height:.95;animation-delay:.25s">Electronics Engineer transitioning into <em class="x3" style="color:#F4B6A6">Data Science</em></h1>
<p class="rise" style="font-size:19px;color:#E2C3BC;max-width:540px;animation-delay:.45s">I studied Electronics &amp; Telecommunication Engineering, worked in software testing as a QA intern, and am now pursuing a Master's in Data Science at Symbiosis.</p>
<div class="rise" style="display:flex;gap:14px;animation-delay:.6s"><a href="#" class="btn b1">View Projects</a><a href="#" class="btn b2">Download Resume</a></div></div>
<div class="stage" aria-label="Journey status panels" style="position:absolute;right:40px;top:150px;width:560px;height:700px;perspective:1500px">
<div class="s3d" style="position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateY(-24deg) rotateX(8deg) rotateZ(2deg)">
<div class="g fa" style="left:150px;top:40px;width:310px;height:430px;display:flex;align-items:center;justify-content:center;color:#E2C3BC;font-size:14px">Your portrait</div>
<div class="g fb" style="left:0;top:330px;width:270px;padding:22px;display:flex;flex-direction:column;gap:8px"><span class="st c"><i></i>Completed</span><span>B.E. Electronics &amp; Telecom · QA internship</span></div>
<div class="g fc" style="right:0;top:130px;width:250px;padding:22px;display:flex;flex-direction:column;gap:8px"><span class="st i"><i></i>In progress</span><span>Master's in Data Science, Symbiosis</span></div>
<div class="g fd" style="left:90px;top:540px;width:300px;padding:22px;display:flex;flex-direction:column;gap:8px;border-style:dashed"><span class="st p"><i></i>Planned · a goal</span><span style="color:#E2C3BC">[Your first data science role]</span></div></div></div></div>
<main id="main"><div class="hd" style="background:#1A0D10;color:#F5EEE2;padding:22px 0;overflow:hidden;white-space:nowrap"><div class="mq" style="display:inline-flex;gap:56px;padding-left:56px"><span class="st c"><i></i>Completed · B.E. E&amp;TC, QA internship</span><span class="st i"><i></i>In progress · Master's in Data Science</span><span class="st p"><i></i>Planned · [Your goal]</span><span class="st c"><i></i>Completed · B.E. E&amp;TC, QA internship</span><span class="st i"><i></i>In progress · Master's in Data Science</span><span class="st p"><i></i>Planned · [Your goal]</span><span class="st c"><i></i>Completed · B.E. E&amp;TC, QA internship</span><span class="st i"><i></i>In progress · Master's in Data Science</span><span class="st p"><i></i>Planned · [Your goal]</span><span class="st c"><i></i>Completed · B.E. E&amp;TC, QA internship</span><span class="st i"><i></i>In progress · Master's in Data Science</span><span class="st p"><i></i>Planned · [Your goal]</span></div></div>
<div class="s"><div class="sh"><div style="display:flex;flex-direction:column;gap:16px"><div class="m">The story so far</div><h2>Four chapters, <em>one signal</em></h2></div><a href="#" class="c" style="font-weight:600">See full journey →</a></div><div style="border-top:1px solid #1A0D10"><div style="display:grid;grid-template-columns:120px 1fr 300px;align-items:center;gap:24px;padding:30px 0;border-bottom:1px solid #BBAE97;"><div style="font-family:'Instrument Serif',serif;font-style:italic;font-size:72px;line-height:1;color:#7A1530;text-shadow:1px 1px 0 #BBAE97,2px 2px 0 #BBAE97,3px 3px 0 #BBAE97,4px 4px 0 #BBAE97,5px 5px 0 #BBAE97">01</div><div><div style="font-family:'Instrument Serif',serif;font-size:46px;line-height:1.05">Signal</div><div class="m" style="margin-top:8px">B.E. Electronics &amp; Telecommunication</div></div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start"><span class="st c"><i></i>Completed</span><span class="m">[dates]</span></div></div><div style="display:grid;grid-template-columns:120px 1fr 300px;align-items:center;gap:24px;padding:30px 0;border-bottom:1px solid #BBAE97;"><div style="font-family:'Instrument Serif',serif;font-style:italic;font-size:72px;line-height:1;color:#7A1530;text-shadow:1px 1px 0 #BBAE97,2px 2px 0 #BBAE97,3px 3px 0 #BBAE97,4px 4px 0 #BBAE97,5px 5px 0 #BBAE97">02</div><div><div style="font-family:'Instrument Serif',serif;font-size:46px;line-height:1.05">Rigor</div><div class="m" style="margin-top:8px">QA Internship · [Company]</div></div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start"><span class="st c"><i></i>Completed</span><span class="m">[dates]</span></div></div><div style="display:grid;grid-template-columns:120px 1fr 300px;align-items:center;gap:24px;padding:30px 0;border-bottom:1px solid #BBAE97;"><div style="font-family:'Instrument Serif',serif;font-style:italic;font-size:72px;line-height:1;color:#7A1530;text-shadow:1px 1px 0 #BBAE97,2px 2px 0 #BBAE97,3px 3px 0 #BBAE97,4px 4px 0 #BBAE97,5px 5px 0 #BBAE97">03</div><div><div style="font-family:'Instrument Serif',serif;font-size:46px;line-height:1.05">Insight</div><div class="m" style="margin-top:8px">Master's in Data Science · Symbiosis</div></div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start"><span class="st i"><i></i>In progress</span><span class="m">[dates]</span></div></div><div style="display:grid;grid-template-columns:120px 1fr 300px;align-items:center;gap:24px;padding:30px 0;border-bottom:1px dashed #BBAE97;color:#6A565A;"><div style="font-family:'Instrument Serif',serif;font-style:italic;font-size:72px;line-height:1;color:#7A1530;text-shadow:1px 1px 0 #BBAE97,2px 2px 0 #BBAE97,3px 3px 0 #BBAE97,4px 4px 0 #BBAE97,5px 5px 0 #BBAE97">04</div><div><div style="font-family:'Instrument Serif',serif;font-size:46px;line-height:1.05">Next</div><div class="m" style="margin-top:8px">[Career goal]</div></div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start"><span class="st p"><i></i>Planned</span><span class="m">[dates]</span></div></div></div></div><div class="s" style="padding-top:0"><div class="sh"><div style="display:flex;flex-direction:column;gap:16px"><div class="m">Selected work</div><h2>Projects</h2></div><a href="#" class="c" style="font-weight:600">All projects →</a></div><div class="pj" style="display:grid;grid-template-columns:7fr 5fr;gap:28px;align-items:start"><div class="card"><div class="pl" style="height:430px">Project thumbnail</div><div style="padding:24px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="m">Data Science</span><span class="st i"><i></i>In progress</span></div><h3>[Project title]</h3><p style="color:#4A383C;font-size:15px">[One line on what it is and does.]</p><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip">[Tool]</span><span class="chip">[Tool]</span></div><div style="display:flex;justify-content:space-between;font-size:14px;font-weight:600;margin-top:4px"><span class="c">Details →</span><span class="m">[Year]</span></div></div></div><div style="display:flex;flex-direction:column;gap:28px"><div class="card"><div class="pl" style="height:110px">Project thumbnail</div><div style="padding:24px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="m">Engineering</span><span class="st c"><i></i>Completed</span></div><h3>[Project title]</h3><p style="color:#4A383C;font-size:15px">[One line on what it is and does.]</p><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip">[Tool]</span><span class="chip">[Tool]</span></div><div style="display:flex;justify-content:space-between;font-size:14px;font-weight:600;margin-top:4px"><span class="c">Details →</span><span class="m">[Year]</span></div></div></div><div class="card"><div class="pl" style="height:110px">Project thumbnail</div><div style="padding:24px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="m">QA</span><span class="st c"><i></i>Completed</span></div><h3>[Project title]</h3><p style="color:#4A383C;font-size:15px">[One line on what it is and does.]</p><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip">[Tool]</span><span class="chip">[Tool]</span></div><div style="display:flex;justify-content:space-between;font-size:14px;font-weight:600;margin-top:4px"><span class="c">Details →</span><span class="m">[Year]</span></div></div></div></div></div></div><div class="s" style="padding-top:0"><div style="text-align:center;margin-bottom:56px;display:flex;flex-direction:column;gap:16px;align-items:center"><div class="m">Cast &amp; crew</div><h2>What I <em>work with</em></h2></div><div style="display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #1A0D10;border-bottom:1px solid #BBAE97"><div style="padding:32px 24px;text-align:center;display:flex;flex-direction:column;gap:14px"><div class="m" style="color:#7A1530">Programming</div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px;font-style:italic;color:#6A565A">[Skill]<div class="m">Learning</div></div></div><div style="padding:32px 24px;text-align:center;border-left:1px solid #BBAE97;display:flex;flex-direction:column;gap:14px"><div class="m" style="color:#7A1530">Data &amp; ML</div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px;font-style:italic;color:#6A565A">[Skill]<div class="m">Learning</div></div></div><div style="padding:32px 24px;text-align:center;border-left:1px solid #BBAE97;display:flex;flex-direction:column;gap:14px"><div class="m" style="color:#7A1530">Testing &amp; QA</div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px;font-style:italic;color:#6A565A">[Skill]<div class="m">Learning</div></div></div><div style="padding:32px 24px;text-align:center;border-left:1px solid #BBAE97;display:flex;flex-direction:column;gap:14px"><div class="m" style="color:#7A1530">Electronics</div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px">[Skill]<div class="m">[level]</div></div><div style="font-family:'Instrument Serif',serif;font-size:30px;font-style:italic;color:#6A565A">[Skill]<div class="m">Learning</div></div></div></div></div>
<div class="s" style="padding-top:0"><div style="display:grid;grid-template-columns:1fr 1fr;gap:48px;border-top:1px solid #1A0D10;padding-top:40px"><div style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;gap:16px;align-items:center"><div class="m" style="color:#7A1530">Experience</div><span class="st c"><i></i>Completed</span></div><h2 style="font-size:60px">QA Intern, <em>[Company]</em></h2><div class="m">[Start – End]</div></div><div style="display:flex;flex-direction:column;gap:12px;color:#4A383C;font-size:17px;padding-top:34px"><p>— [What you tested]</p><p>— [Tools you used]</p><p>— [What you learned]</p><a href="#" class="c" style="font-weight:600;margin-top:8px">View full experience →</a></div></div></div>
<div class="s" style="padding-top:0"><div style="display:grid;grid-template-columns:1fr 1fr;gap:28px"><div class="card" style="padding:40px;display:flex;flex-direction:column;gap:14px"><div class="m" style="color:#7A1530">Education</div><span class="st i"><i></i>In progress</span><h3 style="font-size:44px">Master's in Data Science</h3><p style="color:#4A383C">Symbiosis · [dates]</p><span class="st c" style="margin-top:12px"><i></i>Completed</span><h3 style="font-size:44px">B.E. Electronics &amp; Telecommunication</h3><p style="color:#4A383C">[University] · [dates]</p></div><div style="border:1px dashed #6A565A;border-radius:4px;padding:40px;display:flex;flex-direction:column;gap:14px"><div class="m">Where I'm headed</div><span class="st p"><i></i>Planned</span><h3 style="font-size:44px">[Career goal]</h3><p style="color:#4A383C">Goals, not achievements. The directions I'm working toward.</p></div></div></div>
<div class="hd rb" style="background:#1A0D10;color:#F5EEE2;padding:72px;display:flex;justify-content:space-between;align-items:center;gap:32px"><div><h2 style="font-size:64px">The full picture, <em style="color:#F4B6A6">one page</em></h2><p style="color:#E2C3BC;margin-top:12px">Last updated: [date]</p></div><div style="display:flex;gap:14px"><a href="#" class="btn b1">View Resume</a><a href="#" class="btn b2">Download PDF</a></div></div>
<div class="hd ct" style="position:relative;overflow:hidden;background:#4A0E1C;color:#F5EEE2;padding:150px 72px;text-align:center"><div style="position:absolute;inset:0;background:radial-gradient(50% 80% at 50% 120%,rgba(244,182,166,.32),transparent 70%)"></div><div style="position:relative;display:flex;flex-direction:column;align-items:center;gap:28px"><div class="m" style="color:#F4B6A6">Final scene</div><h2 style="font-size:132px;line-height:.92;max-width:1000px">The next scene starts with a <em class="x3" style="color:#F4B6A6">conversation.</em></h2><p style="color:#E2C3BC;max-width:520px">Email, LinkedIn and GitHub. I'll reply as soon as I can.</p><div style="display:flex;gap:14px"><a href="#" class="btn b1">Email me</a><a href="#" class="btn b2">LinkedIn</a><a href="#" class="btn b2">GitHub</a></div></div></div>
</main><footer class="ft" style="padding:56px 72px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;color:#4A383C;font-size:15px"><div><div style="font-family:'Instrument Serif',serif;font-style:italic;font-size:30px;color:#1A0D10">S. M.</div><p>Electronics Engineer transitioning into Data Science.</p></div><div style="display:flex;flex-direction:column;gap:6px"><a href="#">About</a><a href="#">Experience</a><a href="#">Projects</a><a href="#">Education</a><a href="#">Resume</a></div><div style="display:flex;flex-direction:column;gap:6px"><a href="#">Email</a><a href="#">LinkedIn</a><a href="#">GitHub</a><p style="margin-top:12px;font-size:13px">© [Year] [Your name]</p></div></footer>
</div>
</body>
</html>
```
