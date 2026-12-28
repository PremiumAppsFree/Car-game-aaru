# ===== TEAM C2: player profile (name, male/female, country, language), full UI translation, Bengali voices =====
# Run from up13.py just before the last write:  exec(open('teamC2.py').read())

# ---- the translation layer goes first in the game script
r("/* ---------- helpers ---------- */",open('i18n.js').read()+"\n/* ---------- helpers ---------- */",1)

# ---- new saved settings
r("officer:0,driver:0,steer:touch","officer:0,driver:0,lang:'en',voice:'auto',pname:'',pdone:0,steer:touch",1)

# ---- profile chip on the home screen
r('<div id="brand">Marine Circuit</div>','<div id="brand"><span data-i18n="off">Marine Circuit</span><button id="pchip" type="button" aria-label="Player profile"><i id="pcI" data-i18n="off"></i><span><b id="pcN" data-i18n="off"></b><small><span id="pcC"></span> · <span id="pcG"></span> · <span id="pcL" data-i18n="off"></span></small></span></button></div>',1)

# ---- the profile card (first run, and later from the chip or Settings)
PROF='''<div id="profBg" hidden></div>
<section class="sheet" id="prof" hidden role="dialog" aria-modal="true" aria-labelledby="profH">
 <div class="phd"><h1 id="profH">Player profile</h1><button id="pClose" type="button" aria-label="Close"><svg viewBox="0 0 24 24" class="i"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <p>You play as the driver. The police come from your country.</p>
 <label class="row"><span>Your name</span><input id="pName" maxlength="16" placeholder="Driver" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done"></label>
 <div class="row"><span>Driver</span><div class="seg" data-k="driver"><button data-v="1">Male</button><button data-v="2">Female</button></div></div>
 <div class="row"><span>Country</span><div class="seg many" data-k="country"><button data-v="in">India</button><button data-v="bd">Bangladesh</button><button data-v="us">USA</button><button data-v="uk">UK</button><button data-v="ae">UAE</button></div></div>
 <div class="row"><span>Language</span><div class="seg" data-k="lang" data-i18n="off"><button data-v="en" lang="en">English</button><button data-v="hi" lang="hi">हिन्दी</button><button data-v="bn" lang="bn">বাংলা</button></div></div>
 <div class="row"><span>Police voice</span><div class="seg" data-k="voice"><button data-v="auto">Auto</button><button data-v="en" data-i18n="off" lang="en">English</button><button data-v="hi" data-i18n="off" lang="hi">हिन्दी</button><button data-v="bn" data-i18n="off" lang="bn">বাংলা</button></div></div>
 <p class="note2">Auto speaks your language, or your country's language when English is chosen.</p>
 <p id="pNeed">Choose male or female to continue</p>
 <button class="go" id="pSave" type="button">Let's drive</button>
</section>
'''
r('<section class="sheet" id="done" hidden>',PROF+'<section class="sheet" id="done" hidden>',1)

# ---- Settings: Bangladesh police, language, police voice, edit profile
r('<button data-v="ae">UAE</button></div></div>\n<div class="row"><span>Police officer</span>','<button data-v="ae">UAE</button><button data-v="bd">Bangladesh</button></div></div>\n<div class="row"><span>Police officer</span>',1)
r('<div class="row"><span>Race line</span>','<div class="row"><span>Language</span><div class="seg" data-k="lang" data-i18n="off"><button data-v="en" lang="en">English</button><button data-v="hi" lang="hi">हिन्दी</button><button data-v="bn" lang="bn">বাংলা</button></div></div>\n<div class="row"><span>Police voice</span><div class="seg" data-k="voice"><button data-v="auto">Auto</button><button data-v="en" data-i18n="off" lang="en">English</button><button data-v="hi" data-i18n="off" lang="hi">हिन्दी</button><button data-v="bn" data-i18n="off" lang="bn">বাংলা</button></div></div>\n<div class="row"><span>Player</span><button class="alt pedit" type="button">Edit profile</button></div>\n<div class="row"><span>Race line</span>',1)

# ---- looks
r('#toast{position:fixed','''#pchip{display:flex;align-items:center;gap:9px;margin-top:10px;min-height:44px;padding:5px 14px 5px 5px;border-radius:24px;background:#0a0c0eb8;border:1px solid #ffffff2e;font-style:normal;font-stretch:100%;text-align:left;text-shadow:none;backdrop-filter:blur(6px)}
#pchip i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#1c0500;background:linear-gradient(135deg,#ffd34d,var(--hot))}
#pchip i[data-g="2"]{background:linear-gradient(135deg,#ffb3d0,#c23b7a);color:#fff}#pchip>span{display:grid;line-height:1.15;gap:1px}#pchip small{white-space:nowrap}#pchip b{font-size:15px;font-weight:700;max-width:46vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#pchip small{font-size:12px;font-weight:600;color:var(--soft)}
#profBg{position:fixed;inset:0;z-index:30;background:#000a;backdrop-filter:blur(3px)}
#prof.sheet{position:fixed;z-index:31;inset:0;margin:auto;width:min(480px,94vw);height:fit-content;max-height:94vh;border-radius:18px;padding:18px 18px 16px;gap:12px;border:1px solid #ffffff1f;box-shadow:0 18px 60px #000c}
@media(orientation:landscape) and (max-height:500px){#prof.sheet{width:min(760px,96vw);gap:7px;padding:10px 16px 12px}#prof .row{grid-template-columns:150px minmax(0,1fr)}#prof>p{display:none}#prof h1{font-size:21px}#prof .phd{min-height:0}#pClose{width:38px;height:38px}#prof .seg button{min-height:36px}#prof .many button{flex:1 0 18%}#pName{min-height:40px}#prof .go{min-height:46px;font-size:18px}}
@media(orientation:portrait){#credit{top:112px!important}}
#prof .phd{display:flex;align-items:center;justify-content:space-between;gap:12px}#prof h1{font-size:26px}
#pClose{width:44px;height:44px;border-radius:50%;background:var(--deep);display:grid;place-items:center;flex:none}
#pName{min-height:46px;width:100%;border-radius:10px;background:var(--deep);border:1px solid var(--line);color:#fff;padding:0 12px;font:inherit;font-size:16px;user-select:text;-webkit-user-select:text;touch-action:manipulation}
#pName::placeholder{color:#8a96a0}#pNeed{color:#ffd34d!important;font-weight:600}#prof .note2{font-size:13px}
.pedit{min-height:42px;padding:0 14px}
html:lang(hi) body,html:lang(hi) button,html:lang(hi) input{font-family:"Saira","Noto Sans Devanagari","Nirmala UI","Mangal","Kohinoor Devanagari","Devanagari Sangam MN",system-ui,sans-serif}
html:lang(bn) body,html:lang(bn) button,html:lang(bn) input{font-family:"Saira","Noto Sans Bengali","Hind Siliguri","Nirmala UI","Vrinda","Kohinoor Bangla","Bangla Sangam MN",system-ui,sans-serif}
[lang=hi]{font-family:"Saira","Noto Sans Devanagari","Nirmala UI","Mangal","Kohinoor Devanagari",system-ui,sans-serif}[lang=bn]{font-family:"Saira","Noto Sans Bengali","Hind Siliguri","Nirmala UI","Vrinda","Kohinoor Bangla",system-ui,sans-serif}
html:lang(hi) *,html:lang(bn) *,[lang=hi],[lang=bn]{letter-spacing:0!important}
html:lang(hi) :is(#msg,#tag,.sheet h1,.sheet h2,#pos),html:lang(bn) :is(#msg,#tag,.sheet h1,.sheet h2,#pos){font-style:normal}
html:lang(hi) .row>span,html:lang(bn) .row>span{line-height:1.25}
#toast{position:fixed''',1)

# ---- profile logic, right after the settings buttons are wired
r("s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k;opt[k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;save();marks();APPLY[k]?.()});",
"""s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k;opt[k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;save();marks();APPLY[k]?.()});
/* ---------- player profile ---------- */
const LNAME={en:'English',hi:'हिन्दी',bn:'বাংলা'},CNAME2={in:'India',bd:'Bangladesh',us:'USA',uk:'UK',ae:'UAE'};
const pchip=()=>{const n=(opt.pname||'').trim(),g=+opt.driver;$('pcN').textContent=n||I18N.tr('Driver');$('pcI').textContent=(n||'D').slice(0,1).toUpperCase();$('pcI').dataset.g=g;
 $('pcC').textContent=CNAME2[opt.country]||'India';$('pcG').textContent=g===2?'Female':g===1?'Male':'Mix';$('pcL').textContent=LNAME[opt.lang]||'English';$('pcL').lang=opt.lang};
const pval=()=>{const ok=opt.driver===1||opt.driver===2;$('pSave').disabled=!ok;$('pNeed').hidden=ok};
const openProf=()=>{$('pName').value=opt.pname||'';$('pClose').hidden=!opt.pdone;$('pSave').textContent=opt.pdone?'Save':"Let's drive";$('prof').hidden=$('profBg').hidden=false;marks();pval();setTimeout(()=>$(opt.pdone?'pClose':'pName')?.focus({preventScroll:true}),60)};
const closeProf=()=>{$('prof').hidden=$('profBg').hidden=true;pchip()};
$('pName').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')e.target.blur()});$('pName').addEventListener('keyup',e=>e.stopPropagation());
$('pName').oninput=e=>{opt.pname=e.target.value.replace(/[<>"]/g,'').slice(0,16);save();pchip()};
$('pSave').onclick=()=>{if($('pSave').disabled)return;opt.pname=$('pName').value.replace(/[<>"]/g,'').trim().slice(0,16);opt.pdone=1;save();closeProf()};
$('pClose').onclick=()=>{if(opt.pdone)closeProf()};$('profBg').onclick=()=>{if(opt.pdone)closeProf()};
$('pchip').onclick=openProf;document.addEventListener('click',e=>{if(e.target.closest?.('.pedit'))openProf()});
I18N.set(opt.lang);pchip();if(!opt.pdone)openProf();""",1)
r("const APPLY={mode:","const APPLY={lang:()=>{I18N.set(opt.lang);pchip()},country:()=>pchip(),driver:()=>{pchip();pval()},mode:",1)

# ---- police and voices follow the profile (arrest.js code, after it is pasted into the page)
r("const CC=()=>['in','us','uk','ae'].includes(opt.country)?opt.country:'in',VCC=()=>CC()==='ae'?'us':CC();",
  "const CC=()=>['in','bd','us','uk','ae'].includes(opt.country)?opt.country:'in',VCC=()=>{const v=opt.voice||'auto',l=opt.lang,c=CC();if(v==='hi'||v==='auto'&&l==='hi')return 'in';if(v==='bn'||v==='auto'&&l==='bn')return 'bn';if(v==='en')return c==='us'||c==='ae'?'us':'uk';return c==='ae'?'us':c==='bd'?'bn':c};",1)
r("if(CC()==='in'||!window.speechSynthesis)return;","if(!['us','uk'].includes(VCC())||!window.speechSynthesis)return;",1)
r("{in:0xa68a5c,us:0x1f2b48,uk:0x14161a,ae:0x66744f}[cc]","{in:0xa68a5c,bd:0x1e2c60,us:0x1f2b48,uk:0x14161a,ae:0x66744f}[cc]",1)
r("const castNow=()=>CAST??={o:gender(+opt.officer),d:gender(+opt.driver)};","const castNow=()=>(window.__cast=CAST??={o:gender(+opt.officer),d:gender(+opt.driver)});",1)
r("const Of='Officer',D='Driver',","const Of='Officer',D=(opt.pname||'').trim()||'Driver',",1)
# a race that starts (from any button or shortcut) always closes the profile card
r("const begin=()=>{GAR.leave();","const begin=()=>{$('prof').hidden=$('profBg').hidden=true;GAR.leave();",1)
# ===== END TEAM C2 =====
