/* OEV · Motor genérico SCORM 1.2; no contiene reglas de un tema particular. */
(() => {
  'use strict';
  const data = window.OEV_CONTENT;
  if (!data || !Array.isArray(data.screens) || data.screens.length < 2) throw new Error('Falta contenido del recurso.');
  const types = new Set(['intro','theory','example','check','closing']);
  const ids = new Set();
  const questions = new Set();
  for (const s of data.screens) {
    if (!s.id || ids.has(s.id) || !types.has(s.type)) throw new Error('Pantalla inválida o ID duplicado: '+s.id);
    ids.add(s.id);
    if (s.type === 'check') {
      const qs=Array.isArray(s.questions)?s.questions:[s.question];
      if(qs.length<1) throw new Error('Pantalla sin ejercicios: '+s.id);
      for(const q of qs){
        if (!q || !q.id || questions.has(q.id) || !Array.isArray(q.choices) || q.choices.length < 2 || q.choices.filter(c=>c.id===q.correctId).length!==1 || new Set(q.choices.map(c=>c.id)).size!==q.choices.length) throw new Error('Pregunta inválida: '+s.id);
        questions.add(q.id);
      }
    }
  }
  if (data.screens[0].type !== 'intro' || data.screens.at(-1).type !== 'closing') throw new Error('La primera pantalla debe ser introducción y la última, cierre.');
  const $=id=>document.getElementById(id);
  const esc=str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const key=String(data.courseId)+'/'+String(data.contentVersion);
  const state={key,screenId:data.screens[0].id,answers:{}};
  let api=null,apiStarted=false,completed=false;

  /* format timer -------------- */
  const startTime = Date.now();
  function formatScormTime(ms) {
    const s = Math.floor(ms / 1000);
    const hh = String(Math.floor(s / 3600)).padStart(4, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
}

  /* -------------------------- */

  function findAPI(win) {
    for (let i=0;i<20;i++) {
      try {if(win.API) return win.API; if(!win.parent||win.parent===win) return null; win=win.parent;}
      catch(_) {return null;}
    }
    return null;
  }
  function get(name) {return String(api.LMSGetValue(name)||'');}
  function set(name,value) {return String(api.LMSSetValue(name,String(value))).toLowerCase() !== 'false';}
  function commit() {return String(api.LMSCommit('')).toLowerCase() !== 'false';}
  function init() {
    api=findAPI(window)|| (window.opener?findAPI(window.opener):null);
    if(!api) return;
    try {
      if(String(api.LMSInitialize('')).toLowerCase()==='false') throw new Error('No se inició la API SCORM');
      apiStarted=true;
      const status=get('cmi.core.lesson_status').toLowerCase().trim();
      completed=['completed','passed'].includes(status);
      const raw=get('cmi.suspend_data');
      let restored=false;
      if(raw) {try {const saved=JSON.parse(raw);
        if(saved && saved.key===key && ids.has(saved.screenId)) {
          state.screenId=saved.screenId;
          if(saved.answers && typeof saved.answers==='object' && !Array.isArray(saved.answers)) state.answers=saved.answers;
          restored=true;
        }
      }catch(_) {/* Ignorar datos incompatibles */}}
      if(!restored) {const loc=get('cmi.core.lesson_location');if(ids.has(loc))state.screenId=loc;}
      if(!completed && ['','not attempted','notattempted','browsed','failed'].includes(status)) {
        if(!set('cmi.core.lesson_status','incomplete')) console.warn('No se pudo marcar el intento como incompleto.');
      }
      commit();
    } catch(err){ console.warn('API SCORM no disponible:',err);apiStarted=false;api=null; }
  }
  function compactState() {
    const raw=JSON.stringify(state);
    if(raw.length <= 4096) return raw;
    console.warn('cmi.suspend_data superó 4096 caracteres. Se guardará la pantalla y se reducirá el número de respuestas persistidas.');
    const all=Object.entries(state.answers);
    const minimal={key,screenId:state.screenId,answers:{}};
    for(const [qid,opt] of all.toReversed()) {
      minimal.answers[qid]=opt;
      if(JSON.stringify(minimal).length > 4096) delete minimal.answers[qid];
    }
    return JSON.stringify(minimal);
  }

  function save() {
    if(!apiStarted || !api) return;
    try {
      /* I --- agregado a func save --------------- */
      state.results = {};
      data.screens.filter(s => s.type === 'check').flatMap(s => Array.isArray(s.questions) ? s.questions : [s.question])
        .forEach(q => { if (state.answers[q.id] !== undefined) state.results[q.id] = (state.answers[q.id] === q.correctId); });

      /* F --------------------------------------- */
      set('cmi.core.lesson_location', state.screenId);
      set('cmi.suspend_data', compactState());
      /* I --------------------------------------- */
      set('cmi.core.session_time', formatScormTime(Date.now() - startTime));
      /* F --------------------------------------- */
      if(!completed) set('cmi.core.exit', 'suspend');
      if(!commit()) console.warn('No se confirmó la persistencia en Moodle.');
    } catch(err) { console.warn('Error de persistencia SCORM:', err); }
  }


  function currentIndex(){return data.screens.findIndex(s=>s.id===state.screenId);}
  function current(){return data.screens[currentIndex()];}
  function closeMobile(){$('course-sidebar').classList.remove('sidebar-visible');$('sidebar-toggle').setAttribute('aria-expanded','false');}
  function go(index) {
    if(index<0||index>=data.screens.length||index===currentIndex())return;
    state.screenId=data.screens[index].id;
    $('done').hidden=true;
    save();render();closeMobile();
    $('learning-main').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
  function groups(){
    const result=[];
    data.screens.forEach((screen,index)=>{
      const id=screen.groupId||screen.id;
      if(!result.length||result.at(-1).id!==id)result.push({id,title:screen.groupTitle||screen.title,items:[]});
      result.at(-1).items.push({...screen,index});
    });
    return result;
  }
  function sidebar(){
    const ix=currentIndex();
    $('section-nav').innerHTML=groups().map((g,gi)=>{
      const active=g.items.some(s=>s.index===ix);
      const first=g.items[0].index;
      return `<div class="section-group">
        <button type="button" class="section-link ${active?'active':''}" data-index="${first}" ${active?'aria-current="location"':''}>
        <span class="section-number">${String(gi+1).padStart(2,'0')}</span><span class="section-name">${esc(g.title)}</span></button>
        ${active&&g.items.length>1?`<div class="section-subnav">${g.items.map(s=>`<button type="button" class="substep ${s.index===ix?'chosen':''}" data-index="${s.index}" ${s.index===ix?'aria-current="step"':''}>${esc(s.navTitle||s.title)}</button>`).join('')}</div>`:''}</div>`;
    }).join('');
    $('section-nav').querySelectorAll('[data-index]').forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.index))));
  }
  function math(root){
    root.querySelectorAll('[data-tex]').forEach(el=>{
      try{katex.render(el.getAttribute('data-tex'),el,{displayMode:el.classList.contains('math'),throwOnError:true,strict:false,trust:false});}
      catch(e){console.error('LaTeX incorrecto:',el.getAttribute('data-tex'),e);el.textContent='[Expresión matemática no disponible]';}
    });
  }
  function checkQuestionHtml(q, index, total) {
    const answer=state.answers[q.id];
    const valid=q.choices.some(c=>c.id===answer);
    const ok=valid&&answer===q.correctId;
    return `<div class="check check-item"><p class="practice-question-title"><strong>${q.prompt}</strong></p>
      <div class="practice-choice-grid">${q.choices.map((choice,i)=>{
        const selected=valid&&answer===choice.id;
        const cls=selected?(ok?'is-correct':'is-wrong'):'';
        return `<label class="practice-option ${cls}"><input type="radio" name="q-${esc(q.id)}" data-question-id="${esc(q.id)}" value="${esc(choice.id)}" ${selected?'checked':''}>
          <span class="practice-letter">${String.fromCharCode(97+i)}</span><span class="practice-option-text">${choice.html}</span><span class="practice-status">${selected?(ok?'✓':'✕'):''}</span></label>`;
      }).join('')}</div>
      ${valid&&!ok?`<div class="practice-try"><strong>Inténtalo nuevamente.</strong> ${q.hint||''}</div>`:''}
      ${ok?`<div class="practice-explanation"><strong>Explicación</strong><p>${q.explanation||''}</p></div>`:''}</div>`;
  }
  function checkHtml(screen) {
    const qs=Array.isArray(screen.questions)?screen.questions:[screen.question];
    return `<div class="check-list">${qs.map((q,i)=>checkQuestionHtml(q,i+1,qs.length)).join('')}</div>`;
  }
  function body(screen) {
    if(screen.type==='intro')return `<section class="intro-hero"><h1>${esc(screen.title)}</h1><p>${esc(screen.lead||'')}</p></section><div class="intro-content">${screen.body||''}</div>`;
    if(screen.type==='closing')return `<section class="closing-content"><h1>${esc(screen.title)}</h1>${screen.body||''}</section>`;
    if(screen.type==='check')return `<h1>${esc(screen.title)}</h1>${checkHtml(screen)}`;
    if(screen.type==='example')return `<h1>${esc(screen.title)}</h1><div class="example">${screen.body||''}</div>`;
    return `<h1>${esc(screen.title)}</h1>${screen.body||''}`;
  }
  function showDone(msg,error=false){const el=$('done');el.className='feedback '+(error?'error':'ok');el.textContent=msg;el.hidden=false;}
  function render(){
    const ix=currentIndex();const screen=current();
    $('counter').textContent=`${ix+1} de ${data.screens.length}`;
    const pct=(ix+1)/data.screens.length*100;
    $('progressBar').style.width=pct+'%';
    $('progressBar').parentElement.setAttribute('aria-valuenow',String(Math.round(pct)));
    $('lesson').innerHTML=`<section class="lesson-panel ${screen.type==='intro'?'lesson-intro':''}">${body(screen)}</section>`;
    $('footer-actions').innerHTML=`<button type="button" id="prev" class="nav-button secondary" ${ix===0?'disabled':''}>← Anterior</button>`+(screen.type==='closing'
      ? `<button type="button" id="finish" class="nav-button primary" ${completed?'disabled':''}>${completed?'Finalizado ✓':'Finalizar ✓'}</button>`
      : `<button type="button" id="next" class="nav-button primary">Siguiente →</button>`);
    sidebar();math($('lesson'));
    if(screen.type==='closing'&&completed)showDone('Este intento ya está finalizado.');
    $('prev')?.addEventListener('click',()=>go(ix-1));
    $('next')?.addEventListener('click',()=>go(ix+1));
    $('finish')?.addEventListener('click',finish);
    if(screen.type==='check'){
      document.querySelectorAll('.practice-option input').forEach(input=>input.addEventListener('change',()=>{
        state.answers[input.dataset.questionId]=input.value;
        save();render();
      }));
    }
    save();
  }
  function finish(){
    if(current().type!=='closing'||completed)return;
    if(!apiStarted||!api){showDone('Vista previa finalizada. El estado se registrará al abrir el recurso desde Moodle.');return;}
    try{
      if(!set('cmi.core.lesson_status','completed'))throw new Error('No se pudo registrar completed.');
      if(!set('cmi.core.exit',''))throw new Error('No se pudo registrar exit.');
      if(!commit())throw new Error('No se confirmó la finalización.');
      completed=true;
      $('finish').disabled=true;$('finish').textContent='Finalizado ✓';
      showDone('Recurso finalizado.');
    }catch(e){console.error('Error al finalizar:',e);showDone('No se pudo confirmar la finalización en Moodle. Vuelve a intentarlo.',true);}
  }
  window.addEventListener('beforeunload',()=>{
    save();
    if(apiStarted&&api){try{if(completed)set('cmi.core.exit','');else set('cmi.core.exit','suspend');commit();api.LMSFinish('');}catch(e){console.warn(e);}}
  });
  document.title=data.title+' | Matemáticas';
  $('course-title').textContent=data.title;
  $('mobile-title').textContent=data.title;
  $('sidebar-toggle').addEventListener('click',()=>{
    const open=$('course-sidebar').classList.toggle('sidebar-visible');
    $('sidebar-toggle').setAttribute('aria-expanded',String(open));
  });
  init();render();
})();
