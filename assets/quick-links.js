/* Book cover is the reader's one route back to its own landing page. */
(function bookNavigation(){
  function init(){
    if(document.querySelector('[data-wc-book-navigation]'))return;
    const banner=document.querySelector('.ptx-masthead .ptx-banner, .ptx-masthead .banner, .ptx-banner');
    if(!banner)return;
    const contents='well-connected-physics.html';
    const home=document.createElement('a');
    home.className='wcm-trigger';home.dataset.wcmHome='true';home.dataset.wcBookNavigation='true';
    home.href='https://ronandownes.github.io/physicsbook/';
    home.title='Return to the book cover and downloads';
    home.setAttribute('aria-label','Book cover');
    if(window.parent!==window)home.target='_top';
    home.innerHTML='<svg class="wc-nav-arrow" viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path d="M19 12H5m7-7-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 40 40" aria-hidden="true" width="32" height="32"><circle cx="7" cy="7" r="5.5" fill="#E63329"/><circle cx="33" cy="7" r="5.5" fill="#3FAE49"/><circle cx="7" cy="33" r="5.5" fill="#2D7DD2"/><circle cx="33" cy="33" r="5.5" fill="#1A1A1A"/><circle cx="20" cy="20" r="5.5" fill="#858585"/></svg><span>Book cover</span>';
    const oldLogo=banner.querySelector('img[src*="four-dots.svg"],img[src*="maths-logo.svg"],img[src*="brand-inline.svg"]');
    if(oldLogo)(oldLogo.closest('a')||oldLogo).remove();
    banner.prepend(home);banner.classList.add('wc-book-masthead');
    const heading=banner.querySelector('.ptx-banner-heading a,.heading a');
    if(heading){heading.href=contents;heading.title='Book contents';heading.setAttribute('aria-label','Physics: book contents');const name=heading.querySelector('.title');if(name)name.textContent='Physics';}
    for(const link of document.querySelectorAll('.ptx-navbar a,.ptx-sidebar a,.ptx-toc a')){
      if(link.textContent.trim()!=='Home')continue;
      link.href=contents;link.title='Book contents';link.setAttribute('aria-label','Book contents');
      const name=link.querySelector('.name');if(name)name.textContent='Contents';else link.textContent='Contents';
    }
    for(const [selector,label] of [['.treebuttons .previous-button','Previous page'],['.treebuttons .next-button','Next page'],['.treebuttons .up-button','Parent section']]){
      document.querySelectorAll(selector).forEach(link=>{link.title=label;link.setAttribute('aria-label',label);if(label==='Previous page'){const name=link.querySelector('.name');if(name)name.textContent='Previous';}});
    }
    document.querySelectorAll('.ptx-navbar button,.ptx-navbar a,.ptx-toolbar button,.ptx-toolbar a').forEach(el=>{if(el.textContent.trim()==='F2')el.style.display='none';});
    const style=document.createElement('style');
    style.textContent=`
      .book-abcd-quick-links,.wc-quick-links,[data-wc-landing-link]{display:none!important}
      .wc-book-masthead{display:flex!important;align-items:center!important;flex-wrap:wrap;gap:.35rem 1.1rem}
      .wc-book-masthead .title-container{min-width:0}
      .wc-book-masthead .subtitle{display:none}
      .wc-book-masthead .byline{margin:0;font-size:.85rem}
      .wcm-trigger{display:inline-flex!important;align-items:center!important;gap:.45rem;flex:none;min-height:44px;padding:.3rem .5rem;margin:0!important;border-radius:5px;color:inherit;font:600 1rem/1.3 system-ui,sans-serif;text-decoration:none!important;white-space:nowrap}
      .wcm-trigger svg{display:block;flex:none;width:32px;height:32px}
      .wcm-trigger .wc-nav-arrow{width:20px;height:20px}
      .wcm-trigger:hover{background:#edf3f8}
      .wcm-trigger:focus-visible{outline:3px solid #337ab7;outline-offset:3px}
      @media print{.wcm-trigger{display:none!important}}
    `;
    document.head.append(style);

  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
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


/* Display the current Physics cover on the native PreTeXt front-matter page. */
(function wcpFrontCover(){
  function init(){
    const front=document.querySelector("#ptx-content > section.frontmatter");
    if(!front||front.querySelector("[data-wcp-cover]"))return;
    const cover=document.createElement("img");
    cover.dataset.wcpCover="true";
    cover.width=1024;
    cover.height=1536;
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
    cover.src="well-connected-physics-cover.webp?v=network-20261202";
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
