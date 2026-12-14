(() => {
  "use strict";
  const data = window.EXAM_STEPS;
  const total = data.length;
  const sections = ["a", "b"];
  const originalQuestions = {
    a:'Encuentre los puntos de intersección entre f(x) y g(x).',
    b:'Determine el área encerrada de las curvas de f(x) y g(x), entre x=0 y x=4.'
  };
  const sectionTex = {
    a:String.raw`f(x)=x^3-6x^2+9x,\qquad g(x)=x`,
    b:String.raw`f(x)=x^3-6x^2+9x,\qquad g(x)=x`
  };
  const fallbackKey = "BAIN075_2026_PROBLEMA4_GUIADO_V1";
  let state = {index:0, completed:false, reveals:{}, schemaVersion:1};
  let api = null, initialized = false, ended = false;

  function findAPI(win) {
    try {
      let w=win;
      for(let i=0;i<20&&w;i++) {
        if(w.API) return w.API;
        if(!w.parent||w.parent===w) break;
        w=w.parent;
      }
    } catch(_) { }
    return null;
  }
  function init() {
    api=findAPI(window);
    if(!api&&window.opener) api=findAPI(window.opener);
    if(api) {
      try {
        initialized=api.LMSInitialize("")==="true";
        if(initialized) {
          const raw=api.LMSGetValue("cmi.suspend_data");
          if(raw) state={...state,...JSON.parse(raw)};
          const status=api.LMSGetValue("cmi.core.lesson_status");
          if(["completed","passed"].includes(status)) state.completed=true;
          else if(["", "not attempted", "browsed"].includes(status)) api.LMSSetValue("cmi.core.lesson_status","incomplete");
          api.LMSCommit("");
        }
      } catch(_) { initialized=false; }
    }
    if(!initialized) {
      try { const raw=localStorage.getItem(fallbackKey); if(raw) state={...state,...JSON.parse(raw)}; } catch(_) { }
    }
    if(!state.reveals||typeof state.reveals!=="object") state.reveals={};
    if(!Number.isInteger(state.index)||state.index<0||state.index>=total) state.index=0;
    sections.forEach(k=> {
      const solve=data.find(x=>x.section===k&&x.mode==="solve");
      if(!solve) return;
      if(!Number.isInteger(state.reveals[k])) state.reveals[k]=1;
      state.reveals[k]=Math.max(1,Math.min(solve.steps.length,state.reveals[k]));
    });
  }
  function save() {
    const payload=JSON.stringify(state);
    if(initialized) {
      try {
        api.LMSSetValue("cmi.suspend_data",payload);
        api.LMSSetValue("cmi.core.lesson_location",String(state.index+1));
        api.LMSCommit("");
      } catch(_) { }
    } else {
      try { localStorage.setItem(fallbackKey,payload); } catch(_) { }
    }
  }
  function finish() {
    state.completed=true;
    save();
    if(initialized) {
      try {
        api.LMSSetValue("cmi.core.lesson_status","completed");
        api.LMSSetValue("cmi.core.exit","");
        api.LMSCommit("");
      } catch(_) { }
    }
    render(false);
    document.getElementById("completion")?.focus();
  }
  function esc(s) {return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  function mathHTML(tex, cls="math") {return `<div class="${cls}" data-tex="${esc(tex)}"></div>`;}
  function math(root) {
    root.querySelectorAll("[data-tex]").forEach(el=>{
      if(el.dataset.rendered==="1") return;
      try {
        window.katex.render(el.dataset.tex,el,{displayMode:el.classList.contains("math"),throwOnError:false,strict:"ignore"});
        el.dataset.rendered="1";
      } catch(_) { }
    });
  }
  function paperExcerpt(section) {
    const prompt=section==="a"
      ? 'Encuentre los puntos de intersección entre <span data-tex="f(x)"></span> y <span data-tex="g(x)"></span>.'
      : 'Determine el área encerrada de las curvas de <span data-tex="f(x)"></span> y <span data-tex="g(x)"></span>, entre <span data-tex="x=0"></span> y <span data-tex="x=4"></span>.';
    return `<div class="exam-paper excerpt" aria-label="Enunciado original del apartado ${section}">
      <div class="exam-paper-line"><strong>4.</strong><div>Considere las funciones:</div></div>
      ${mathHTML(String.raw`f(x)=x^3-6x^2+9x,\qquad g(x)=x`,"math exam-paper-function")}
      <div class="exam-paper-questions"><div><span>(${section})</span><p>${prompt}</p></div></div>
    </div>`;
  }
  function mathBlock(arr,final=false) {
    return arr.length?`<div class="exam-equations ${final?"equations-final":""}">${arr.map(tex=>mathHTML(tex)).join("")}</div>`:"";
  }
  function planScreen(s) {
    let h=`${paperExcerpt(s.section)}`;
    h+=`<section class="explain-section"><h2>¿Qué nos pide el enunciado?</h2><div class="explain-body">${s.reading}</div></section>`;
    h+=`<section class="explain-section approach-section"><h2>¿Cómo lo abordamos?</h2><div class="explain-body">${s.approach}</div>${mathBlock(s.approachFormulas)}${s.approachInsight?`<p class="approach-note">${s.approachInsight}</p>`:""}</section>`;
    return h;
  }
  function stepCard(step,i) {
    const conclusion=step.kind==="conclusion";
    return `<section class="guided-step ${conclusion?"guided-conclusion":""}" id="guided-step-${i+1}" aria-label="${conclusion?"Conclusión":`Paso ${i+1}`}" tabindex="-1">
      <div class="guided-step-heading"><span class="guided-step-number">${conclusion?"✓":i+1}</span><div><div class="guided-step-eyebrow">${step.heading}</div><h2>${step.subtitle}</h2></div></div>
      ${step.question?`<p class="step-question">${step.question}</p>`:""}
      <div class="explain-body">${step.body}</div>${mathBlock(step.formulas,conclusion)}
      ${step.insight?`<div class="reasoning-box"><div class="reasoning-title">¿Por qué?</div><p>${step.insight}</p></div>`:""}
    </section>`;
  }
  function solutionScreen(s) {
    const n=state.reveals[s.section],len=s.steps.length;
    const ending=(n===len),willConclude=(n===len-1);
    return `<div class="solve-function" aria-label="Expresión del apartado">
      ${mathHTML(sectionTex[s.section],"math solve-function-equation")}
      </div>
      <div class="steps-intro"><span>Desarrollo progresivo</span><strong>${n} de ${len} pasos mostrados</strong></div>
      <div class="guided-steps" id="steps-sequence">${s.steps.slice(0,n).map((v,i)=>stepCard(v,i)).join("")}</div>
      <div class="step-controls" aria-label="Navegación dentro del desarrollo">
        ${n>1?'<button class="secondary" type="button" id="lessStep">← Paso anterior</button>':'<span></span>'}
        ${!ending?`<button class="primary" type="button" id="moreStep">${willConclude?"Ver conclusión":"Siguiente paso"} <span aria-hidden="true">→</span></button>`:'<div class="steps-done">✓ Conclusión alcanzada</div>'}
      </div>`;
  }
  function render(autofocus=true) {
    const s=data[state.index];
    document.getElementById("counter").textContent=`Pantalla ${state.index+1} de ${total}`;
    document.getElementById("progressBar").style.width=`${state.index/(total-1)*100}%`;
    let main='<section class="card">';
    main+=`<article class="stage ${s.mode?`guided-${s.mode}`:`phase-${s.phase}`}" aria-labelledby="stage-title"><h1 id="stage-title" tabindex="-1">${s.title}</h1>`;
    if(s.mode==="plan") main+=planScreen(s);
    else if(s.mode==="solve") main+=solutionScreen(s);
    else {
      if(s.question) main+=`<div class="thinking-prompt"><span class="thinking-icon">?</span><strong>${s.question}</strong></div>`;
      main+=`<div class="stage-explanation">${s.body}</div>`;
      main+=mathBlock(s.formulas);
      if(s.insight) main+=`<div class="reasoning-box"><div class="reasoning-title">Razón matemática</div><p>${s.insight}</p></div>`;
    }
    main+='</article>';
    const canAdvance=s.mode!=="solve"||state.reveals[s.section]===s.steps.length;
    main+=`<div class="nav">${state.index>0?'<button class="secondary" type="button" id="prev">Atrás</button>':'<span></span>'}`;
    if(state.index===total-1) main+=state.completed?'<button class="primary" type="button" id="restart">Volver a estudiar</button>':'<button class="primary" type="button" id="finish">Finalizar</button>';
    else if(canAdvance) main+=`<button class="primary" type="button" id="next">Continuar <span aria-hidden="true">→</span></button>`;
    else main+='<span class="advance-hint">Revela todos los pasos para continuar.</span>';
    main+='</div>';
    if(state.completed&&state.index===total-1) main+='<div class="feedback ok completion-notice" id="completion" tabindex="-1">Recurso completado. Puedes volver a repasar todos los pasos.</div>';
    main+='</section>';
    const root=document.getElementById("lesson");root.innerHTML=main;
    math(root);
    document.getElementById("prev")?.addEventListener("click",()=>navigate(state.index-1));
    document.getElementById("next")?.addEventListener("click",()=>navigate(state.index+1));
    document.getElementById("finish")?.addEventListener("click",finish);
    document.getElementById("restart")?.addEventListener("click",()=>{sections.forEach(k=>state.reveals[k]=1);navigate(0);});
    document.getElementById("moreStep")?.addEventListener("click",()=>reveal(1));
    document.getElementById("lessStep")?.addEventListener("click",()=>reveal(-1));
    save();
    if(autofocus) {
      window.scrollTo({top:0,behavior:"instant"});
      document.getElementById("stage-title")?.focus({preventScroll:true});
    }
  }
  function reveal(delta) {
    const s=data[state.index];
    if(s.mode!=="solve")return;
    const before=state.reveals[s.section];
    state.reveals[s.section]=Math.max(1,Math.min(s.steps.length,before+delta));
    render(false);
    const target=document.getElementById(`guided-step-${state.reveals[s.section]}`);
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:"nearest",behavior:"smooth"});
  }
  function navigate(i) {state.index=Math.max(0,Math.min(total-1,i));render(true);}
  window.addEventListener("pagehide",()=>{
    if(ended)return;
    save();
    if(initialized) {
      try {
        if(!state.completed)api.LMSSetValue("cmi.core.exit","suspend");
        api.LMSCommit("");api.LMSFinish("");
      }catch(_){}
      ended=true;
    }
  });
  init();render(false);
})();
