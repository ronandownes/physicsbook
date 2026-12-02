(function resourceHome(){
 function init(){
  if(document.querySelector("[data-wcm-home]"))return;
  const base="https://ronandownes.github.io/";
  const css=document.createElement("style");
  css.textContent=".book-abcd-quick-links,.wc-quick-links{display:none!important}.wcm-trigger{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;flex:0 0 auto!important;width:auto!important;height:auto!important;min-height:44px!important;padding:4px 6px!important;margin:0!important;border:0!important;border-radius:4px!important;background:transparent!important;box-shadow:none!important;cursor:pointer!important;color:inherit!important;text-decoration:none!important;line-height:1.2!important;vertical-align:middle!important}.wcm-trigger img,.wcm-trigger svg{display:block!important;object-fit:contain!important;margin:0!important;flex:none!important}.wcm-trigger.wcm-book svg{width:40px!important;height:40px!important}.wcm-trigger:hover{background:#edf3fa!important}.wcm-trigger:focus-visible,.wcm-glossary:focus-visible{outline:2px solid #2879c9!important;outline-offset:2px!important}.wcm-glossary{display:inline-flex;align-items:center;min-height:44px;margin-left:12px;padding:4px 6px;color:inherit;text-underline-offset:3px}.wcm-fallback{position:fixed!important;top:6px!important;left:6px!important;z-index:9999!important;background:white!important;color:#233044!important}@media print{.wcm-trigger,.wcm-glossary{display:none!important}}";
  document.head.append(css);
  const image=document.querySelector('img[src*="four-dots.svg"],img[src*="maths-logo.svg"],img[src*="brand-inline.svg"]');
  const target=(image&&(image.closest("a")||image))||document.querySelector("header .logo");
  const home=document.createElement("a");
  home.className="wcm-trigger";home.dataset.wcmHome="true";home.href=base;
  home.title="Well Connected home";home.setAttribute("aria-label","Well Connected home");
  if(window.parent!==window)home.target="_top";
  home.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true" width="29" height="29"><circle cx="7" cy="7" r="5.5" fill="#E63329"/><circle cx="33" cy="7" r="5.5" fill="#3FAE49"/><circle cx="7" cy="33" r="5.5" fill="#2D7DD2"/><circle cx="33" cy="33" r="5.5" fill="#1A1A1A" stroke="#aaa" stroke-width=".5"/><circle cx="20" cy="20" r="5.5" fill="#858585"/></svg><span>Well Connected</span>';
  if(target)target.replaceWith(home);else{const head=document.querySelector("header,.sitehead,.topbar");if(head)head.prepend(home);else{home.classList.add("wcm-fallback");document.body.append(home);}}
  const here="Well Connected Physics Book";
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

