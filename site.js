/* Static GitHub Pages API adapter for متوسطة وثانوية الحقو والتربية الفكرية */
(function(){
  const STORE_KEY = 'alhaqw_yamal_contributions_v1';
  const VISIT_KEY = 'alhaqw_yamal_visits_v1';
  const MEDIA_MAP = {};
  const SEED = [
    {id:'seed-1',kind:'message',name:'أ. عيده شيبان',participant_role:'مديرة المدرسة',message:'إلى جنودنا البواسل على ثغور الوطن، نفخر بكم وبعطائكم العظيم. أنتم درع الوطن وحصنه المنيع، حفظكم الله وردّكم سالمين غانمين.'},
    {id:'seed-2',kind:'card',name:'منسوبات متوسطة وثانوية الحقو والتربية الفكرية',participant_role:'إدارة ومعلمات المدرسة',message:'يا مال العز نرددها بكل فخر، وجنودنا الأبطال يجسدونها كل يوم على أرض الميدان. دُمتُم عزًّا وفخرًا لهذا الوطن الغالي.'},
    {id:'seed-3',kind:'message',name:'طالبات الصف الثالث ثانوي',participant_role:'متوسطة وثانوية الحقو',message:'في كل صباح نفتح كتبنا بأمان نرفع أكفّ الدعاء لكم. اللهم احفظ جنودنا وسدّد خطاهم وانصرهم.'},
    {id:'seed-4',kind:'card',name:'طالبات برنامج التربية الفكرية',participant_role:'التربية الفكرية بالحقو',message:'شكرًا يا أبطالنا لأنكم تحمون بلادنا ومدرستنا. نحبكم كثيرًا وندعو الله أن يحفظكم دائمًا 🇸🇦💚'},
    {id:'seed-5',kind:'message',name:'طالبات الصف الثاني متوسط',participant_role:'متوسطة وثانوية الحقو',message:'أنتم فخرنا وسندنا، وبفضلكم ننعم بالأمن والطمأنينة في كل شبر من مملكتنا الحبيبة.'},
    {id:'seed-6',kind:'card',name:'طالبات الصف الأول ثانوي',participant_role:'متوسطة وثانوية الحقو',message:'من الحقو وتعليم جازان نرسل لكم باقات الشكر والامتنان ودعوات لا تنقطع في كل صلاة.'},
    {id:'seed-7',kind:'message',name:'طالبات الصف الأول متوسط',participant_role:'متوسطة وثانوية الحقو',message:'اللهم كن لجنودنا البواسل عونًا وحافظًا، وثبّت أقدامهم، وأعدهم إلى أهاليهم سالمين منصورين.'},
    {id:'seed-8',kind:'card',name:'طالبات الصف الثالث متوسط',participant_role:'متوسطة وثانوية الحقو',message:'نعاهدكم أن نردّ جميلكم باجتهادنا في العلم وخدمة وطننا الغالي المملكة العربية السعودية.'},
    {id:'seed-9',kind:'message',name:'لجنة الشراكة المجتمعية',participant_role:'تعليم جازان',message:'كل كلمات الشكر تقف عاجزة أمام تضحياتكم العظيمة. أنتم تاج على رؤوسنا وفخر للأجيال.'},
    {id:'seed-10',kind:'card',name:'أمهات وطالبات الحقو',participant_role:'شراكة الأسرة والمدرسة',message:'بارك الله في جهودكم وحماكم من كل سوء، ودام عزّك يا وطن العزّ والشموخ.'},
    {id:'seed-11',kind:'message',name:'نورة محمد',participant_role:'طالبة',message:'اللهم احفظ جنودنا المرابطين على الحدود وردّهم إلى أهلهم سالمين غانمين.'},
    {id:'seed-12',kind:'card',name:'سارة علي',participant_role:'طالبة',message:'بفضلكم نذهب إلى مدرستنا مطمئنات، شكرًا من أعماق القلب يا حماة الوطن.'},
    {id:'seed-13',kind:'message',name:'ريم عبدالله',participant_role:'طالبة',message:'يا مال العز نرددها، وجنودنا الأبطال يجسدونها بالبطولة والفداء كل يوم.'},
    {id:'seed-14',kind:'card',name:'شهد خالد',participant_role:'طالبة',message:'حفظ الله مملكتنا الغالية وقيادتنا الرشيدة وجنودنا البواسل في كل مكان.'},
    {id:'seed-15',kind:'message',name:'ليان إبراهيم',participant_role:'طالبة',message:'فخورون بكم يا أبطال الحد الجنوبي، دعواتنا ترافقكم في كل وقت.'},
    {id:'seed-16',kind:'card',name:'جود حسن',participant_role:'طالبة',message:'أنتم رمز الشجاعة والوفاء، جزاكم الله عن الوطن وأهله خير الجزاء.'},
    {id:'seed-17',kind:'message',name:'مريم يحيى',participant_role:'معلمة',message:'نغرس في قلوب طالباتنا حب الوطن والامتنان لجنودنا البواسل، حفظكم الله.'},
    {id:'seed-18',kind:'card',name:'فاطمة أحمد',participant_role:'ولية أمر',message:'شكرًا لمن يسهرون لننام بأمان، حفظكم الله بعينه التي لا تنام.'}
  ];

  function loadAll(){
    try{
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if(Array.isArray(saved) && saved.length) return saved;
    }catch(e){}
    return SEED.slice();
  }
  function saveAll(list){
    try{ localStorage.setItem(STORE_KEY, JSON.stringify(list)); }catch(e){}
  }
  function jsonResp(data, status=200){
    return new Response(JSON.stringify(data), {
      status,
      headers: {'Content-Type':'application/json; charset=utf-8'}
    });
  }
  function readFileDataUrl(file){
    return new Promise((resolve)=>{
      if(!file || !file.size) return resolve(null);
      const r = new FileReader();
      r.onload = ()=>resolve(r.result);
      r.onerror = ()=>resolve(null);
      r.readAsDataURL(file);
    });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init){
    const urlStr = typeof input === 'string' ? input : (input && input.url) || '';
    const method = ((init && init.method) || 'GET').toUpperCase();

    if(urlStr === '/api/count'){
      return jsonResp({count: loadAll().length});
    }
    if(urlStr === '/api/visit'){
      let v = 606;
      try{
        const prev = parseInt(localStorage.getItem(VISIT_KEY) || '605', 10);
        v = (isNaN(prev) ? 605 : prev) + 1;
        localStorage.setItem(VISIT_KEY, String(v));
      }catch(e){}
      return jsonResp({count: v});
    }
    if(urlStr.startsWith('/api/contributions') && method === 'GET'){
      const m = urlStr.match(/offset=(\d+)/);
      const offset = m ? parseInt(m[1], 10) : 0;
      const all = loadAll();
      return jsonResp({count: all.length, items: all.slice(offset, offset + 24)});
    }
    if(urlStr === '/api/contributions' && method === 'POST'){
      const fd = init && init.body;
      const name = String((fd && fd.get && fd.get('name')) || '').trim();
      if(!name) return jsonResp({error:'اكتبوا اسم المشارك أولًا.'}, 400);
      const kind = String((fd && fd.get && fd.get('kind')) || 'message');
      const role = String((fd && fd.get && fd.get('participant_role')) || '').trim();
      const message = String((fd && fd.get && fd.get('message')) || '').trim();
      const file = fd && fd.get && fd.get('media');
      const id = 'u-' + Date.now();
      let mediaType = null;
      if(file && file.size){
        mediaType = file.type || 'image/jpeg';
        if(file.size <= 2 * 1024 * 1024){
          MEDIA_MAP[id] = await readFileDataUrl(file);
        } else {
          MEDIA_MAP[id] = URL.createObjectURL(file);
        }
      }
      const item = {id, kind, name, participant_role: role, message, media_type: mediaType, media_data: MEDIA_MAP[id] || null};
      const all = loadAll();
      all.unshift(item);
      saveAll(all);
      return jsonResp(item, 200);
    }
    if(urlStr.startsWith('/api/contributions/') && method === 'DELETE'){
      const id = decodeURIComponent(urlStr.slice('/api/contributions/'.length));
      const all = loadAll().filter(x => x.id !== id);
      saveAll(all);
      return jsonResp({ok:true});
    }
    return origFetch(input, init);
  };

  window.__resolveLocalMedia = function(item){
    if(item && item.media_data) return item.media_data;
    if(item && MEDIA_MAP[item.id]) return MEDIA_MAP[item.id];
    return '';
  };
})();


const $ = id => document.getElementById(id);
const kinds = {"message":"رسالة","card":"بطاقة","drawing":"رسمة","photo":"صورة","video":"مقطع فيديو","voice":"تسجيل صوتي"};
const replyIcons = {"message":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18v14H3z\"/><path d=\"m3 6 9 7 9-7\"/></svg>","card":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M12 15s-5-2.8-3-5a2 2 0 0 1 3 0 2 2 0 0 1 3 0c2 2.2-3 5-3 5Z\"/></svg>","drawing":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m4 15 11-11 5 5L9 20l-6 1 1-6Zm9-9 5 5\"/></svg>","photo":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><circle cx=\"9\" cy=\"9\" r=\"1.5\"/><path d=\"m3 17 5-4 3 2 5-5 5 6\"/></svg>","video":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m10 9 5 3-5 3z\"/></svg>","voice":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"3\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6\"/></svg>"};
const arabic = new Intl.NumberFormat('ar-SA');
const mapGoal=30;
function drawKingdomMap(count){
  $('map-status').textContent=count?arabic.format(count)+' مشاركة • اضغطي مربعًا مضيئًا':'كوني أول من يضيء الخريطة بمشاركته';
}
async function loadMapPieces(){
 try{
  const results=await Promise.all([0,24,48,72].map(offset=>fetch('/api/contributions?offset='+offset).then(r=>{if(!r.ok)throw Error();return r.json()})));
  const items=results.flatMap(r=>r.items).slice(0,92).reverse();
  document.querySelectorAll('.photo-piece').forEach((piece,index)=>{
   const item=items[index]; piece.setAttribute('fill',item?'url(#giving-photo)':'transparent');
   if(!item){piece.removeAttribute('tabindex');piece.removeAttribute('role');piece.onclick=null;return;}
   piece.setAttribute('role','button');piece.setAttribute('tabindex','0');piece.setAttribute('aria-label','مشاركة '+item.name);
   piece.onclick=()=>{ $('map-name').textContent=item.name; $('map-role').textContent=item.participant_role||''; $('map-message').textContent=item.message||''; const target=$('map-media');target.replaceChildren(); if(item.media_type){const isVideo=item.kind==='video',isAudio=item.kind==='voice';const media=document.createElement(isVideo?'video':isAudio?'audio':'img');media.src=window.__resolveLocalMedia(item);if(isVideo||isAudio)media.controls=true;else media.alt='مرفق المشاركة';target.append(media);} $('map-dialog').showModal(); };
   piece.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();piece.onclick();}};
  });
 }catch{ $('map-status').textContent='تعذّر تحميل مربعات المشاركات، حاولي مرة أخرى.'; }
}
$('map-close').onclick=()=>$('map-dialog').close();



const views = ['start','journey','replies'];
const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)');
let activeClickSpark;
document.addEventListener('click',event=>{
  if(!event.detail)return;
  activeClickSpark?.remove();
  const spark=document.createElement('div');
  activeClickSpark=spark;
  spark.className='click-spark';
  spark.setAttribute('aria-hidden','true');
  spark.style.left=Math.max(30,Math.min(window.innerWidth-30,event.clientX))+'px';
  spark.style.top=Math.max(53,event.clientY)+'px';
  spark.innerHTML='<svg viewBox="0 0 178 150" focusable="false"><path fill="#1c7955" stroke="#fff18a" stroke-width="6" stroke-linejoin="round"/></svg><span>♥</span><span>♥</span>';
  spark.querySelector('path').setAttribute('d',$('map-edge').getAttribute('d'));
  document.body.append(spark);
  setTimeout(()=>spark.remove(),reducedMotion.matches?350:900);
},{passive:true,capture:true});
const backgroundVideo=$('page-video'), motionButton=$('motion');
const startFrame=$('video-start-frame');
const outerVideo=$('outer-video');
function syncOuter(){if(!backgroundVideo.currentSrc)return;if(outerVideo.src!==backgroundVideo.src)outerVideo.src=backgroundVideo.src;if(Math.abs(outerVideo.currentTime-backgroundVideo.currentTime)>.18)outerVideo.currentTime=backgroundVideo.currentTime;if(!backgroundVideo.paused)outerVideo.play().catch(()=>{});}
backgroundVideo.addEventListener('playing',syncOuter);
backgroundVideo.addEventListener('seeked',syncOuter);
backgroundVideo.addEventListener('timeupdate',syncOuter);
backgroundVideo.addEventListener('pause',()=>outerVideo.pause());

backgroundVideo.addEventListener('playing',()=>{
  const reveal=()=>{
    if(!backgroundVideo.paused && !backgroundVideo.error && backgroundVideo.readyState>=2)startFrame.hidden=true;
  };
  if(typeof backgroundVideo.requestVideoFrameCallback==='function')backgroundVideo.requestVideoFrameCallback(reveal);
  else requestAnimationFrame(reveal);
});
for(const event of ['emptied','error']){
  backgroundVideo.addEventListener(event,()=>{startFrame.hidden=false;});
}
let backgroundRequested=!reducedMotion.matches;
function playBackground(retryMedia=false){
  if(!backgroundRequested || document.hidden || !backgroundVideo.paused)return;
  backgroundVideo.muted=true;
  if(!backgroundVideo.hasAttribute('src'))backgroundVideo.src=backgroundVideo.dataset.src;
  else if(retryMedia && backgroundVideo.error)backgroundVideo.load();
  backgroundVideo.play().catch(renderMotion);
}
function renderMotion(){
  motionButton.textContent=backgroundVideo.paused?'تشغيل الخلفية':'إيقاف حركة الخلفية';
  motionButton.setAttribute('aria-pressed',String(!backgroundVideo.paused));
}
backgroundVideo.addEventListener('play',renderMotion);
backgroundVideo.addEventListener('pause',renderMotion);
backgroundVideo.addEventListener('error',renderMotion);
motionButton.hidden=false;
motionButton.onclick=()=>{
  backgroundRequested=backgroundVideo.paused;
  if(backgroundRequested)playBackground(true);
  else backgroundVideo.pause();
};
document.addEventListener('click',event=>{
  if(!event.target.closest('#motion'))playBackground(true);
});
document.addEventListener('visibilitychange',()=>playBackground());
window.addEventListener('pageshow',()=>playBackground());
reducedMotion.addEventListener('change',event=>{
  backgroundRequested=!event.matches;
  if(backgroundRequested)playBackground();
  else backgroundVideo.pause();
});
playBackground();
let currentView='';
function go(where) { if (location.hash === '#'+where) show(); else location.hash=where; }
function show() {
  const selected=location.hash.slice(1);
  const dedication=selected==='participate';
  const active=dedication?'journey':views.includes(selected)?selected:'start';
  const opening=currentView==='start' && active==='journey' && !reducedMotion.matches;
  currentView=active;
  const wantedVideo=active==='start'?'assets/opening-new.mp4?v=1':'assets/dounaha-rijal-bg.mp4?v=ya-mal-fast';
  if(!backgroundVideo.src.endsWith(wantedVideo)){backgroundVideo.src=wantedVideo;backgroundVideo.load();if(backgroundRequested)backgroundVideo.play().catch(renderMotion);}
  views.forEach(id=>{$(id).hidden=id!==active;});
  window.scrollTo({top:0,behavior:'instant'});
  if(opening){
    const curtains=$('curtains');
    curtains.hidden=false;
    const leaves=[...curtains.children].map((leaf,index)=>leaf.animate(
      [{transform:'translateX(0)'},{transform:'translateX('+(index===0?'-101%':'101%')+')'}],
      {duration:680,easing:'cubic-bezier(.55,.03,.22,1)',fill:'forwards'}
    ));
    Promise.all(leaves.map(animation=>animation.finished)).then(()=>{
      curtains.hidden=true;
      leaves.forEach(animation=>animation.cancel());
    });
  }
  if(dedication){
    $('dedication').open=true;
    $('dedication').scrollIntoView({behavior:'instant',block:'start'});
  }
  if(active==='replies')loadReplies();
  if(active==='journey')refreshCount();
}
const anthem=$('anthem'), sound=$('sound');
let pausedByVisitor=false;
function showSound() {
  sound.textContent=anthem.paused?'♫ تشغيل الصوت':'♪ إيقاف الصوت';
  sound.setAttribute('aria-pressed',String(!anthem.paused));
}
function playAnthem() {
  if(!pausedByVisitor && anthem.paused) anthem.play().catch(()=>{});
}
let introFinished=false;
anthem.addEventListener('ended',()=>{if(!introFinished){introFinished=true;anthem.src='assets/anthem.m4a?v=iman';if(!pausedByVisitor)anthem.play().catch(()=>{});}});
['play','pause','ended'].forEach(event=>anthem.addEventListener(event,showSound));
sound.onclick=()=>{
  if(anthem.paused){pausedByVisitor=false;playAnthem();}
  else{pausedByVisitor=true;anthem.pause();}
};
playAnthem();
document.addEventListener('click',event=>{if(!event.target.closest('#sound'))playAnthem();},{once:true});
const entryIcons=[...document.querySelectorAll('.entry-icon')];
let entering=false;
function lightIcon(button){
  if(!button || entering) return;
  button.setAttribute('aria-pressed','true');
  const lit=entryIcons.filter(icon=>icon.getAttribute('aria-pressed')==='true').length;
  $('entry-progress').textContent=arabic.format(lit)+' من ٥ أيقونات مضيئة';
  if(lit===entryIcons.length){
    entering=true;
    window.setTimeout(()=>{
      entering=false;
      if(!location.hash || location.hash==='#start')go('journey');
    },reducedMotion.matches?0:220);
  }
}
entryIcons.forEach(button=>button.onclick=()=>lightIcon(button));
$('step-image').onclick=$('next-icon').onclick=()=>lightIcon(entryIcons.find(button=>button.getAttribute('aria-pressed')==='false') || entryIcons.at(-1));
let openingJourney=false;
function openJourneyBySwipe(direction){
 if(openingJourney||$('start').hidden)return;
 openingJourney=true;go('journey');setTimeout(()=>{openingJourney=false},700);
}
$('direct-entry').onclick=()=>openJourneyBySwipe('left');
let firstTouch=null;
$('start').addEventListener('touchstart',event=>{if(event.touches.length===1)firstTouch={x:event.touches[0].clientX,y:event.touches[0].clientY};},{passive:true});
$('start').addEventListener('touchend',event=>{if(!firstTouch||!event.changedTouches.length)return;const dx=event.changedTouches[0].clientX-firstTouch.x;const dy=event.changedTouches[0].clientY-firstTouch.y;firstTouch=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.4)openJourneyBySwipe(dx>0?'right':'left');},{passive:true});
window.addEventListener('hashchange',show);
document.querySelectorAll('[data-right]').forEach(button=>{
  button.onclick=()=>{
    button.parentElement.querySelector('.answer').textContent=button.dataset.right==='true'?'أحسنتم! هذا هو الاختيار الصحيح. ✦':'جرّبوا الاختيار الآخر.';
  };
});
const form=$('contribute'), message=$('message'), media=$('media');
function kindChanged() {
  const kind=form.elements.kind.value;
  const fileNeeded=['drawing','photo','video','voice'].includes(kind);
  const voice=kind==='voice';
  media.value='';
  media.required=fileNeeded;
  media.disabled=!fileNeeded;
  const video=kind==='video';
  media.accept=video?'video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm':voice?'audio/*,.webm,.m4a':'image/jpeg,image/png,image/webp,image/gif';
  $('media-label').textContent=video?'أرفقوا مقطع فيديو':voice?'أرفقوا تسجيلًا صوتيًا':kind==='drawing'?'أرفقوا صورة الرسمة':'أرفقوا الصورة';
  $('file-help').textContent=video?'فيديو MP4 أو MOV أو WebM حتى ٢٠ ميغابايت.':voice?'ملف صوتي حتى ٤ ميغابايت.':'صورة JPG أو PNG أو WebP أو GIF حتى ٤ ميغابايت.';
  $('upload-wrap').hidden=!fileNeeded;
  message.required=!fileNeeded;
  $('message-label').textContent=fileNeeded?'كلمة شكر مع المشاركة (اختياري)':'رسالتكم لجنود الوطن';
  $('card-preview').hidden=kind!=='card';
}
form.querySelectorAll('input[name=kind]').forEach(input=>input.onchange=kindChanged);
message.oninput=()=>{$('card-copy').textContent=message.value.trim()||'رسالة شكر من القلب';};
let busy=false;
form.onsubmit=async event=>{
  event.preventDefault();
  if(busy)return;
  const payload=new FormData(form);
  const name=String(payload.get('name')).trim();
  if(!name){$('feedback').textContent='اكتبوا اسم المشارك أولًا.';return;}
  const video=payload.get('kind')==='video';
  if(media.files[0]?.size>(video?20:4)*1024*1024){$('feedback').textContent=video?'حجم الفيديو أكبر من ٢٠ ميغابايت.':'حجم الملف أكبر من ٤ ميغابايت.';return;}
  busy=true;
  $('submit').disabled=true;
  $('feedback').textContent='جارٍ إرسال المشاركة…';
  try {
    const response=await fetch('/api/contributions',{method:'POST',body:payload});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error||'تعذّر إرسال المشاركة.');
    $('feedback').textContent='وصلت مشاركتكم إلى خريطة الوفاء!';
    issuedCertificateName=result.name;
    form.reset(); kindChanged(); message.oninput();
    openCertificate();
    refreshCount();
  } catch(error) {
    $('feedback').textContent=error instanceof TypeError?'تعذّر الاتصال. جرّبوا الإرسال مرة أخرى.':error.message;
  } finally {
    busy=false;
    $('submit').disabled=false;
  }
};
let issuedCertificateName='';
function openCertificate(){
  $('cert-name').textContent=issuedCertificateName||'';
  $('certificate-note').textContent=issuedCertificateName?'':'تظهر الشهادة باسمكم بعد إرسال المشاركة.';
  $('print').hidden=!issuedCertificateName;
  if(!$('result').open) $('result').showModal();
}
$('open-certificate').onclick=openCertificate;
$('close-certificate').onclick=()=>$('result').close();
$('print').onclick=()=>window.print();
const replyTools=$('reply-tools'), replyCode=$('reply-code'), replyFeedback=$('reply-feedback');
replyTools.addEventListener('toggle',()=>{if(!replyTools.open)replyCode.value='';});
async function deleteReply(item,button){
  const code=replyCode.value.trim();
  if(!code){
    replyFeedback.textContent='أدخلي رمز حذف الردود أولًا.';
    replyCode.focus();
    return;
  }
  if(!window.confirm('حذف رد «'+item.name+'»؟'))return;
  button.disabled=true;
  replyFeedback.textContent='جارٍ حذف الرد…';
  try{
    const response=await fetch('/api/contributions/'+encodeURIComponent(item.id),{
      method:'DELETE',headers:{'X-Reply-Delete-Code':code}
    });
    const result=await response.json();
    if(!response.ok)throw new Error(result.error);
    replyFeedback.textContent='حُذف الرد.';
    await loadReplies();
  }catch(error){
    replyFeedback.textContent=error instanceof TypeError?'تعذّر الاتصال. جرّبي مرة أخرى.':error.message;
  }finally{
    button.disabled=false;
  }
}
function makeReply(item) {
  const article=document.createElement('article');
  const type=document.createElement('span');
  type.append(document.createTextNode(kinds[item.kind]));
  if(Object.hasOwn(replyIcons,item.kind))type.insertAdjacentHTML('afterbegin',replyIcons[item.kind]);
  const name=document.createElement('strong');
  name.textContent=item.participant_role ? item.name+' · '+item.participant_role : item.name;
  const heading=document.createElement('div');
  heading.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap';
  const certificateButton=document.createElement('button');
  certificateButton.type='button'; certificateButton.className='reply-certificate-button';
  certificateButton.setAttribute('aria-label','عرض شهادة '+item.name);
  certificateButton.title='عرض الشهادة'; certificateButton.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 10h8M8 13h8M8 16h4"/><circle cx="16" cy="17" r="2.3"/><path d="m14.7 19-0.4 2 1.7-.8 1.7.8-.4-2"/></svg>';
  certificateButton.style.cssText='border:1px solid #c8a65a;border-radius:50%;background:#fff9e7;color:#075344;width:36px;height:36px;display:inline-flex;align-items:center;justify-content:center;font-size:19px;cursor:pointer';
  certificateButton.onclick=()=>{issuedCertificateName=item.name;document.body.appendChild($('result'));openCertificate();};
  heading.append(name,certificateButton); article.append(type,heading);
  if(item.message){
    const copy=document.createElement('p');
    copy.textContent=item.message;
    article.append(copy);
  }
  if(item.media_type){
    const voice=item.kind==='voice';
    const video=item.kind==='video';
    const attachment=document.createElement(video?'video':voice?'audio':'img');
    attachment.src=window.__resolveLocalMedia(item);
    if(voice||video){attachment.controls=true;attachment.preload='none';}
    if(video)attachment.playsInline=true;
    if(!voice&&!video){attachment.alt=kinds[item.kind]+' من '+item.name;attachment.loading='lazy';}
    article.append(attachment);
  }
  const remove=document.createElement('button');
  remove.type='button';
  remove.className='reply-delete';
  remove.textContent='حذف الرد';
  remove.onclick=()=>deleteReply(item,remove);
  article.append(remove);
  return article;
}
let requestNumber=0, offset=0;
async function loadReplies(append=false) {
  const number=++requestNumber;
  if(!append){offset=0;$('reply-list').replaceChildren();$('reply-count').textContent='جارٍ تحميل المشاركات…';}
  $('more').hidden=true;
  try {
    const response=await fetch('/api/contributions?offset='+offset);
    if(!response.ok)throw new Error();
    const {count,items}=await response.json();
    if(number!==requestNumber)return;
    drawKingdomMap(count);
    loadMapPieces();
    $('reply-count').textContent=count?arabic.format(count)+' مشاركة أضاءت الخريطة.':'الخريطة تنتظر أول مشاركة. أضيفوا كلمة شكر لجنودنا.';
    $('reply-list').append(...items.map(makeReply));
    offset+=items.length;
    $('more').hidden=offset>=count || !items.length;
  } catch {
    if(number!==requestNumber)return;
    $('reply-count').textContent='تعذّر تحميل المشاركات.';
    $('more').textContent='إعادة المحاولة'; $('more').hidden=false;
  }
}
$('more').onclick=()=>{$('more').textContent='عرض المزيد';loadReplies(offset>0);};
async function refreshCount(){
  try{
    const response=await fetch('/api/count');
    if(response.ok){drawKingdomMap((await response.json()).count);loadMapPieces();}
  }catch{}
}
async function registerVisit(){try{const response=await fetch('/api/visit',{method:'POST'});if(!response.ok)throw new Error();const result=await response.json();$('visit-total').textContent=arabic.format(result.count);}catch{$('visit-total').textContent='غير متاح';}}
kindChanged();
show();
refreshCount();
registerVisit();
