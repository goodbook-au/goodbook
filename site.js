// Shared helpers: saved progress and plain explanations of parsing labels.
const GB={
  esc:s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
  get(k){try{return JSON.parse(localStorage.getItem('gb-'+k))}catch{return null}},
  put(k,v){try{localStorage.setItem('gb-'+k,JSON.stringify(v))}catch{}},
  hint(p){
    const a=p.split(' '),o=[],T={present:'Present: action seen as going on.',imperfect:'Imperfect: going on or repeated in the past.',future:'Future: will happen.',aorist:'Aorist: the action as a whole.',perfect:'Perfect: done, with a lasting result.',pluperfect:'Pluperfect: already done at a past time.'},
    M={imperative:'Imperative: a command or request.',subjunctive:'Subjunctive: may or might.',infinitive:'Infinitive: “to” do it.',participle:'Participle: “-ing”, describing someone or something.',optative:'Optative: a wish.'},
    C={nom:'Nominative: usually the subject.',gen:'Genitive: usually “of”.',dat:'Dative: usually “to”, “for”, “in” or “with”.',acc:'Accusative: usually the object, or after a preposition.',voc:'Vocative: speaking to someone.'};
    if(T[a[0]])o.push(T[a[0]]);if(a[1]==='passive')o.push('Passive: usually acted on.');for(const x of a){if(M[x])o.push(M[x]);if(C[x])o.push(C[x])}
    return o.join(' ');
  }
};
