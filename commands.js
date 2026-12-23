'use strict';
(() => {
  const panel = $('#palette'), query = $('#command-query'), list = $('#command-list');
  const launch = $('#commands'), theme = $('#theme-toggle');
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const shortcut = mac ? '⌘ K' : 'Ctrl K';
  const chatShortcut = mac ? '⇧ ⌘ K' : 'Ctrl Shift K';
  $('.actions kbd').textContent = chatShortcut;
  launch.title = 'Search portfolio (' + shortcut + ')';
  launch.setAttribute('aria-keyshortcuts',mac?'Meta+k':'Control+k');
  let matches = [], selected = -1;
  function jump(id) {
    const section = document.getElementById(id);
    if (section.id === 'home') location.hash = 'home';
    else if(section.matches('section')) location.hash = id;
    section.scrollIntoView({block:section.matches('article')?'center':'start'});
    const focus = section.matches('article') ? section.querySelector('button,canvas') : section;
    if(!focus.hasAttribute('tabindex') && !focus.matches('button')) focus.tabIndex = -1;
    focus.focus({preventScroll:true});
  }
  function commands() {
    const go = (label,id,keywords='')=>[label,'Section',keywords,()=>jump(id)];
    return [
      go('Home','home','top introduction'),
      go('Projects','projects','work portfolio'),
      go('Playground','playground','games widgets'),
      go('About me','about','skills research patent education experience'),
      go('Contact','contact','email hire connect'),
      ['Ask Sparky',chatShortcut,'chat ai assistant',()=>openChat()],
      ['Download résumé','PDF','resume cv',()=>$('.resume').click()],
      ['Choose accent colour','Theme','color appearance cobalt violet teal rose amber',()=>$('#accent-open').click()],
      [theme.title,'Theme','mode appearance color light dark',()=>theme.click()],
      ...projects.map(p=>[p.name,'Project',[p.id,...p.tags,...p.type,p.summary].join(' '),()=>showProject(p)]),
      ['Play Ash Orbit','Game','gaming survival shooter',()=>$('.orbit a').click()],
      ['Reaction test','Game','reflex time speed',()=>jump('reflex-game')],
      ['Pixel Studio','Widget','art draw paint sparky face',()=>jump('pixel-editor')],
      ...['GitHub','LinkedIn','Email Akhtar'].map((name,i)=>[name,'Connect','contact',()=>$$('.socials a')[i].click()])
    ];
  }
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function select(index) {
    if(!matches.length)return;
    list.children[selected]?.setAttribute('aria-selected','false');
    selected = (index + matches.length) % matches.length;
    const row = list.children[selected];
    row.setAttribute('aria-selected','true');
    query.setAttribute('aria-activedescendant',row.id);
    row.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function search() {
    const phrase = normalize(query.value.trim());
    const words = phrase.split(/\s+/);
    const rank = ([name]) => {
      const label = normalize(name);
      if(label === phrase) return 3;
      if(label.startsWith(phrase)) return 2;
      return Number(label.includes(phrase));
    };
    matches = commands().filter(([name,group,keys])=>{
      const text = normalize([name,group,keys].join(' '));
      return words.every(w=>text.includes(w));
    }).sort((a,b)=>rank(b)-rank(a));
    list.replaceChildren();
    selected = -1;
    query.removeAttribute('aria-activedescendant');
    $('#no-results').hidden = matches.length!==0;
    matches.forEach(([name,group],i)=>{
      const row = document.createElement('div');
      row.id = 'option-'+i;
      row.setAttribute('role','option');
      row.setAttribute('aria-selected','false');
      row.textContent = name;
      const detail=document.createElement('small');
      detail.textContent=group;
      row.append(detail);
      row.onclick=()=>run(i);
      list.append(row);
    });
    select(0);
  }
  function run(index) {
    if(!matches[index])return;
    panel.close();
    matches[index][3]();
  }
  function toggle(chat=false){
    toggleMenu(false);
    const closeOnly = chat ? assistant.open && !$('#project').open : panel.open;
    for(const modal of [$('#accents'),$('#project'),assistant,panel]) if(modal.open)modal.close();
    if(closeOnly)return;
    if(chat){openChat();return}
    query.value='';
    panel.showModal();
    search();
    query.focus({preventScroll:true});
  }
  launch.onclick=()=>toggle();
  query.oninput=search;
  query.onkeydown=e=>{
    if(e.isComposing)return;
    if(e.key==='Enter'){e.preventDefault();run(selected)}
    else if(e.key==='ArrowUp'||e.key==='ArrowDown'){
      e.preventDefault();select(selected+(e.key==='ArrowUp'?-1:1));
    }
  };
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')toggleMenu(false);
    if(!(e.ctrlKey||e.metaKey)||e.altKey||e.key.toLowerCase()!=='k')return;
    e.preventDefault();
    if(!e.repeat)toggle(e.shiftKey);
  });
})();
