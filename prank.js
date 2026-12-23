'use strict';
(() => {
  const jokes = [
    'It worked on my machine. So I put my machine on the résumé under “References”.',
    'The bug disappeared when I started debugging. Apparently it has stage fright.',
    'That’s a feature. I just haven’t decided who it helps yet.',
    'Why did the Java developer wear glasses? Because they couldn’t C#.',
    'I named my Wi-Fi “localhost”. Now I feel at home everywhere.',
    'My code passed all the tests. Both of them.',
    'I asked Git for relationship advice. It said we had too many unresolved conflicts.',
    'I wrote a joke about recursion. To get it, read this joke again.',
    'Akhtar said “just one more commit” three hours ago. I’ve seen two sunrises since then.',
    'My favourite exercise? Running out of memory.',
    'I tried to tell a UDP joke. I’m still not sure you got it.',
    'I finally fixed the off-by-one error. It only took me 0 tries.'
  ];
  const playground = document.getElementById('playground');
  const strip = document.createElement('div');
  strip.className = 'pj-strip';
  strip.innerHTML = `
    <div><strong>Sparky’s only rule</strong><small>Whatever you do, leave the red button alone.</small></div>
    <button type="button" id="pj-launch" aria-haspopup="dialog" aria-controls="pj-dialog">Do not click me</button>`;
  const toys = playground.querySelector('.toys');
  if (toys) toys.before(strip);
  else playground.append(strip);

  const panel = document.createElement('dialog');
  panel.id = 'pj-dialog';
  panel.setAttribute('aria-labelledby','pj-title');
  panel.setAttribute('aria-describedby','pj-intro pj-line');
  panel.innerHTML = `
    <div class="pj-top"><span aria-hidden="true" class="pj-face">🙄</span><span class="pj-count"></span>
      <button type="button" class="pj-close" aria-label="Close joke">×</button></div>
    <h2 id="pj-title">I told you not to click!</h2>
    <p id="pj-intro">But since you did, here’s a PJ.</p>
    <p id="pj-line" role="status" aria-live="polite" aria-atomic="true"></p>
    <div class="pj-actions"><button type="button" class="pj-next" autofocus>One more</button>
      <button type="button" class="pj-stop">I’ll behave</button></div>`;
  document.body.append(panel);
  const launch = strip.querySelector('button');
  const faces = ['🙄','😏','🤓','🫠','😂','🤦'];
  let deck = [], previous = -1, count = 0;
  function next() {
    if (!deck.length) {
      deck = jokes.map((_,i)=>i);
      for (let i=deck.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [deck[i],deck[j]]=[deck[j],deck[i]];
      }
      if (deck.at(-1)===previous) deck.reverse();
    }
    previous = deck.pop();
    panel.querySelector('.pj-face').textContent = faces[count % faces.length];
    panel.querySelector('.pj-count').textContent = 'Sparky / PJ #'+String(++count).padStart(2,'0');
    panel.querySelector('#pj-line').textContent = jokes[previous];
    document.dispatchEvent(new Event('sparky:hello'));
  }
  launch.onclick = () => {
    next();
    panel.showModal();
    panel.scrollTop = 0;
  };
  panel.querySelector('.pj-next').onclick = next;
  for(const button of panel.querySelectorAll('.pj-close,.pj-stop')) button.onclick = () => panel.close();
  panel.addEventListener('keydown',event=>{
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase()==='k') panel.close();
  });
})();
