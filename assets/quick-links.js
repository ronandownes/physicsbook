(function resourceMenu(){
 function init(){
  if(document.querySelector("[data-wcm-menu]"))return;
  const base="https://ronandownes.github.io/";
  const links=[["Well Connected Home",""],["Physics — Landing page","physicsbook/"],["Teacher Practice — Landing page","practice/"],["LinkedIn profile","https://www.linkedin.com/in/ronandownes/"],["Calculator","calculator/"],["Formula Tables","ft/"]];
  const here="Well Connected Physics Book";
  const css=document.createElement("style");
  css.textContent=".book-abcd-quick-links,.wc-quick-links{display:none!important}.wcm-trigger{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:4px!important;flex:0 0 auto!important;width:auto!important;height:auto!important;min-height:28px!important;padding:2px 4px!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;cursor:pointer!important;color:inherit!important;line-height:1!important;vertical-align:middle!important}.wcm-trigger img,.wcm-trigger svg{display:block!important;object-fit:contain!important;margin:0!important;flex:none!important}.wcm-trigger.wcm-book svg{width:40px!important;height:40px!important}.wcm-trigger:focus-visible,.wcm-menu a:focus-visible,.wcm-menu button:focus-visible{outline:2px solid #2879c9!important;outline-offset:2px!important}.wcm-menu{position:fixed!important;z-index:2147483646!important;width:220px!important;max-width:calc(100vw - 16px)!important;max-height:calc(100dvh - 16px)!important;overflow:auto!important;background:#fff!important;color:#233044!important;border:1px solid #ccd5df!important;border-radius:8px!important;padding:5px!important;box-shadow:0 8px 28px #0003!important;font:14px/1.3 system-ui,sans-serif!important;text-align:left!important}.wcm-menu[hidden]{display:none!important}.wcm-menu a,.wcm-menu button{display:block!important;box-sizing:border-box!important;width:100%!important;text-align:left!important;padding:9px 12px!important;border:0!important;border-radius:4px!important;background:transparent!important;color:#233044!important;text-decoration:none!important;font:inherit!important;cursor:pointer!important;margin:0!important}.wcm-menu a:hover,.wcm-menu button:hover{background:#edf3fa!important}.wcm-menu .wcm-stay{font-weight:650!important;border-bottom:1px solid #e0e5eb!important}.wcm-fallback{position:fixed!important;top:6px!important;left:6px!important;z-index:9999!important;background:white!important;color:#233044!important}@media print{.wcm-trigger,.wcm-menu{display:none!important}}";
  document.head.append(css);
  const image=document.querySelector('img[src*="four-dots.svg"],img[src*="maths-logo.svg"],img[src*="brand-inline.svg"]');
  const ft=document.querySelector("header details#menu:has(.logo)");
  const dots=document.querySelector("header nav.dots");
  const target=ft||dots||(image&&(image.closest("a")||image))||document.querySelector("header .logo");
  const btn=document.createElement("button");
  btn.type="button";btn.className="wcm-trigger";btn.dataset.wcmMenu="true";btn.title="Well Connected resources";btn.setAttribute("aria-label","Open Well Connected resources");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","wcm-resource-menu");
  btn.innerHTML="<svg viewBox=\"0 0 40 40\" aria-hidden=\"true\" width=\"29\" height=\"29\"><circle cx=\"7\" cy=\"7\" r=\"5.5\" fill=\"#E63329\"/><circle cx=\"33\" cy=\"7\" r=\"5.5\" fill=\"#3FAE49\"/><circle cx=\"7\" cy=\"33\" r=\"5.5\" fill=\"#2D7DD2\"/><circle cx=\"33\" cy=\"33\" r=\"5.5\" fill=\"#1A1A1A\" stroke=\"#aaa\" stroke-width=\".5\"/><circle cx=\"20\" cy=\"20\" r=\"5.5\" fill=\"#858585\"/></svg><span>Well Connected</span><span aria-hidden=\"true\" style=\"font-size:.8em;margin-left:.2em\">▾</span>";
  if(target)target.replaceWith(btn);else{const head=document.querySelector("header,.sitehead,.topbar");if(head)head.prepend(btn);else{btn.classList.add("wcm-fallback");document.body.append(btn);}}
  if(here==="Well Connected Formulas")document.querySelectorAll('header > a[href="../ft/"],header > a[href="../book/"],header > a[href="../apps/"],header > a[href="../calculator/"]').forEach(a=>a.remove());
  const menu=document.createElement("nav");menu.id="wcm-resource-menu";menu.className="wcm-menu";menu.hidden=true;menu.setAttribute("aria-label","Well Connected resources");
  for(const [label,p] of links){const a=document.createElement("a");a.href=p.startsWith("http")?p:base+p;a.textContent=label;if(label===here)a.setAttribute("aria-current","page");if(label==="Desmos"){a.target="_blank";a.rel="noopener noreferrer";}else if(window.parent!==window)a.target="_top";menu.append(a);}
  if(here==="Well Connected Maths Book"){const a=document.createElement("a");a.href=base+"book/chapter-glossary.html";a.textContent="Glossary";menu.append(a);}
  document.body.append(menu);
  function position(){const r=btn.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(r.left,innerWidth-menu.offsetWidth-8))+"px";menu.style.top=Math.max(8,Math.min(r.bottom+6,innerHeight-menu.offsetHeight-8))+"px";}
  function close(focus=false){menu.hidden=true;btn.setAttribute("aria-expanded","false");if(focus)btn.focus();}
  btn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(!menu.hidden){close(true);return;}menu.hidden=false;btn.setAttribute("aria-expanded","true");position();menu.querySelector('a')?.focus({preventScroll:true});});
  menu.addEventListener("click",e=>{if(e.target.closest("a"))close();});
  document.addEventListener("pointerdown",e=>{if(!menu.hidden&&!menu.contains(e.target)&&!btn.contains(e.target))close();});
  document.addEventListener("keydown",e=>{if(menu.hidden)return;if(e.key==="Escape"){e.preventDefault();close(true);}else if(["ArrowDown","ArrowUp"].includes(e.key)&&menu.contains(document.activeElement)){e.preventDefault();const a=[...menu.querySelectorAll("button,a")];a[(a.indexOf(document.activeElement)+(e.key==="ArrowDown"?1:-1)+a.length)%a.length].focus();}});
  window.addEventListener("resize",()=>{if(!menu.hidden)position();});window.addEventListener("scroll",()=>{if(!menu.hidden)position();},true);
  document.addEventListener("fullscreenchange",()=>{const f=document.fullscreenElement;if(f&&f.contains(btn))f.append(menu);else document.body.append(menu);close();});
  if(here==="Well Connected Maths Book"||here==="Well Connected Physics Book"){const author=document.querySelector(".ptx-banner .byline,#masthead .byline,.ptx-masthead .byline");if(author){author.style.margin="0";author.style.whiteSpace="nowrap";author.style.fontSize=".85rem";const title=author.parentElement;if(title){title.style.display="flex";title.style.alignItems="baseline";title.style.flexWrap="wrap";title.style.columnGap="1rem";}}document.querySelectorAll(".ptx-navbar button,.ptx-navbar a,.ptx-toolbar button,.ptx-toolbar a").forEach(e=>{if(e.textContent.trim()==="F2")e.style.display="none";});}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();


/* Live accessibility shortcuts in the student preface only. */
(function wcmPrefaceControls(){
  function init(){
    const para=document.getElementById("preface-accessibility");
    if(!para)return;
    const targets=[
      ["Read Aloud","#ptx-read-aloud-button, .ptx-read-aloud-button, button[title='Read aloud']"],
      ["Aa","#ptx-readability-options-button, .ptx-readability-options-button, button[title='Readability settings']"]
    ];
    for(const [label,selector] of targets){
      const native=document.querySelector(selector);
      const original=[...para.querySelectorAll("em")].find(e=>e.textContent.trim()===label);
      if(!native||!original)continue;
      const button=document.createElement("button");
      button.type="button";
      button.className="wcm-preface-control";
      button.setAttribute("aria-label",label==="Aa"?"Open reading and display settings":"Open Read Aloud controls");
      button.title=button.getAttribute("aria-label");
      button.style.cssText="display:inline-flex;align-items:center;gap:.22em;vertical-align:middle;padding:.08em .3em;border:1px solid currentColor;border-radius:.25em;background:transparent;color:inherit;font:inherit;cursor:pointer;line-height:1.3";
      const symbol=[...native.children].find(e=>!e.classList.contains("name"));
      if(symbol&&label!=="Aa"){
        const copy=symbol.cloneNode(true);
        if(copy.hasAttribute("id"))copy.removeAttribute("id");
        copy.querySelectorAll("[id]").forEach(e=>e.removeAttribute("id"));
        copy.setAttribute("aria-hidden","true");
        copy.style.cssText="display:inline-block;width:1.3em;height:1.3em;font-size:1.3em;vertical-align:middle;line-height:1";
        button.append(copy);
      }
      const text=document.createElement("span");text.textContent=label;button.append(text);
      button.addEventListener("click",()=>{native.click();native.scrollIntoView({block:"nearest",inline:"nearest"});});
      original.replaceWith(button);
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();


/* Display the original Physics cover on the native PreTeXt front-matter page. */
(function wcpFrontCover(){
  function init(){
    const front=document.querySelector("#ptx-content > section.frontmatter");
    if(!front||front.querySelector("[data-wcp-cover]"))return;
    const cover=document.createElement("img");
    cover.dataset.wcpCover="true";
    cover.alt="Well Connected Physics — Leaving Certificate, Ordinary and Higher Level, by Ronan Downes";
    cover.style.cssText="display:block;width:min(100%,27rem);max-width:100%;height:auto;margin:0 auto 1.25rem";
    cover.fetchPriority="high";
    cover.addEventListener("load",()=>{
      for(const heading of front.querySelectorAll(":scope > .heading, :scope > .author")){
        heading.style.cssText+=";position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important";
      }
    },{once:true});
    cover.addEventListener("error",()=>cover.remove(),{once:true});
    front.prepend(cover);
    cover.src="well-connected-physics-cover.webp";
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Permanent direct link to this book's landing page. */
(()=>{function init(){if(document.querySelector('[data-wc-landing-link]'))return;const root=location.pathname.replace(/[^/]*$/,'');if(location.pathname.endsWith('/physicsbook/')||location.pathname.endsWith('/physicsbook/index.html'))return;const a=document.createElement('a');a.href='https://ronandownes.github.io/physicsbook/';a.textContent='Landing page';a.dataset.wcLandingLink='true';a.title='Return to the book cover and PDF download';a.style.cssText='display:inline-flex;align-items:center;flex:none;margin:.25rem .65rem;padding:.3rem .6rem;border:1px solid #c9d4de;border-radius:4px;color:#174b68;background:white;font:600 .85rem/1.3 system-ui,sans-serif;text-decoration:none;white-space:nowrap';const banner=document.querySelector('.ptx-masthead .ptx-banner,.ptx-masthead .banner,.ptx-banner,.ptx-masthead,header');const logo=document.querySelector('.wc-resources,.wcm-trigger');if(logo&&logo.parentElement===banner)logo.after(a);else if(banner)banner.prepend(a);else document.body.prepend(a);const s=document.createElement('style');s.textContent='@media print{[data-wc-landing-link]{display:none!important}}';document.head.append(s);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
