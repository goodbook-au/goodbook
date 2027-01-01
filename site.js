// Shared helpers: saved progress and plain explanations of parsing labels.
const GB={
  esc:s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
  get(k){try{return JSON.parse(localStorage.getItem('gb-'+k))}catch{return null}},
  put(k,v){try{localStorage.setItem('gb-'+k,JSON.stringify(v))}catch{}},
  // English with each phrase tied to its original words. k: [start, end, word, other words that share it]. p: what comes before the word number in data-w.
  eng(e,k,p){let o='',at=0;for(const[s,t,...w]of k||[]){o+=this.esc(e.slice(at,s))+`<span data-e="${w.map(i=>p+i).join(' ')}">${this.esc(e.slice(s,t))}</span>`;at=t}return o+this.esc(e.slice(at))},
  pair(b,c){document.querySelectorAll('[data-e].'+c).forEach(x=>x.classList.remove(c));b?.closest('.l,.dq').querySelectorAll(`[data-e~="${b.dataset.w}"]`).forEach(x=>x.classList.add(c))},   // the English of one original word
  // Two original words behind one English phrase, such as “you do not believe”: each has its own part, and this line gives the whole.
  whole(l,j,lang){const n=l.whole?.find(x=>x[0].includes(j));return n?`<small>With ${n[0].filter(i=>i!==j).map(i=>`<span lang="${lang}">${this.esc(l.w[i][0].replace(/[(),.;·—⟦⟧׃־]/g,''))}</span>`).join(' ')}: “${this.esc(n[1])}”</small>`:''},
  hint(p){
    const a=p.split(' '),o=[],T={present:'Present: action seen as going on.',imperfect:'Imperfect: going on or repeated in the past.',future:'Future: will happen.',aorist:'Aorist: the action as a whole.',perfect:'Perfect: done, with a lasting result.',pluperfect:'Pluperfect: already done at a past time.'},
    M={imperative:'Imperative: a command or request.',subjunctive:'Subjunctive: may or might.',infinitive:'Infinitive: “to” do it.',participle:'Participle: “-ing”, describing someone or something.',optative:'Optative: a wish.'},
    C={nom:'Nominative: usually the subject.',gen:'Genitive: usually “of”.',dat:'Dative: usually “to”, “for”, “in” or “with”.',acc:'Accusative: usually the object, or after a preposition.',voc:'Vocative: speaking to someone.'};
    if(T[a[0]])o.push(T[a[0]]);if(a[1]==='passive')o.push('Passive: usually acted on.');for(const x of a){if(M[x])o.push(M[x]);if(C[x])o.push(C[x])}
    return o.join(' ');
  }
};
// Feedback: an email that already says where the reader was and on what device. The reader sees all of it before sending.
// Phones open their mail app. On computers an email link often does nothing, so a panel offers other ways.
document.addEventListener('click',e=>{if(!e.target.closest?.('.fb button'))return;
  const w=GB.where?.()||[],q=encodeURIComponent,to=['feedback','goodbook.au'].join('@'),su='Feedback'+(w[0]?': '+w[0].replace('Chapter: ',''):''),
  tx=['What went wrong, or what would you like to see?','','','','These details help find the problem. Delete any you do not want to send.',...w,'Page: '+location.href,'Device: '+navigator.userAgent].join('\r\n'),
  mail=`mailto:${to}?subject=${q(su)}&body=${q(tx)}`,d=document.createElement('dialog');
  if(!d.showModal||matchMedia('(hover:none) and (pointer:coarse)').matches){location.href=mail;return}
  d.className='fbd';d.setAttribute('aria-labelledby','fbh');
  d.innerHTML=`<h2 id="fbh" tabindex="-1" autofocus>Send feedback</h2><p>Choose how to write your message.</p><a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${q(to)}&amp;su=${q(su)}&amp;body=${q(tx)}">Gmail</a><a target="_blank" rel="noopener" href="https://outlook.live.com/mail/0/deeplink/compose?to=${q(to)}&amp;subject=${q(su)}&amp;body=${q(tx)}">Outlook.com</a><a href="${GB.esc(mail)}">Email app on this computer</a><button class="cp">Copy the message and address</button><button class="no">Cancel</button>`;
  d.onclick=x=>{const c=x.target;if(c.matches('.cp'))(navigator.clipboard?.writeText(`To: ${to}\r\nSubject: ${su}\r\n\r\n${tx}`)??Promise.reject()).then(()=>c.textContent='Copied. Paste it into an email.',()=>c.textContent='Could not copy. Please try another way.');
    else if(c===d||c.matches('a,.no'))setTimeout(()=>d.close())};
  d.onclose=()=>d.remove();document.body.append(d);d.showModal()});
// Counting visits with GoatCounter (goodbook.goatcounter.com): the page, the site that linked here, the screen width. No cookies and none of their code.
// GoatCounter counts one person once for each page they open, so “first-visit” is also sent, once per device: that is the number of people.
// A link such as goodbook.au/?campaign=whatsapp shows where people came from. The label is then dropped, so it is not passed on.
{const L=location,count=(p,e)=>{try{return navigator.sendBeacon('https://goodbook.goatcounter.com/count?'+new URLSearchParams({p,t:e||document.title,r:document.referrer,s:screen.width,q:L.search,...(e&&{e:'true'}),rnd:Math.random().toString(36).slice(2,7)}))}catch{return false}},
go=()=>{if(L.hostname==='goodbook.au'&&!navigator.webdriver){count(L.pathname);if(!GB.get('seen')&&count('first-visit','First visit on this device'))GB.put('seen',1)}
if(/[?&]campaign=/.test(L.search))try{history.replaceState(null,'',L.pathname+L.hash)}catch{}};
const seen=()=>{if(document.visibilityState==='visible'){document.removeEventListener('visibilitychange',seen);go()}};
document.addEventListener('visibilitychange',seen);document.readyState==='loading'?addEventListener('DOMContentLoaded',seen,{once:true}):seen()}
