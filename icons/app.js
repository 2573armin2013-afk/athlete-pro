const DAYS=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
const PLAN=[
 {type:'قدرت A • پا و بالاتنه',duration:'حدود ۴۰ دقیقه',items:[['اسکوات','۳ ست × ۱۰ تا ۱۲ تکرار'],['لانج معکوس با تکیه','۲ ست × ۸ هر پا'],['پل باسن','۳ ست × ۱۲ تا ۱۵'],['ساق پا ایستاده','۳ ست × ۱۲ تا ۱۵'],['شنا','۲ ست × ۸ تا ۱۲'],['پارویی نشسته با کش','۳ ست × ۱۰ تا ۱۲'],['جلو بازو با کش','۲ ست × ۱۰ تا ۱۲'],['نشر جانب با کش سبک','۲ ست × ۱۰؛ فقط اگر کش زیر پا ثابت و بدون لغزش است'],['خم و بازکردن مچ با کش سبک','هرکدام ۲ ست × ۱۰؛ بدون درد'],['ددباگ','۲ ست × ۱۰ هر سمت']]},
 {type:'فوتبال',duration:'طبق زمان تمرین تیم',items:[['تمرین فوتبال','طبق برنامه همیشگی؛ شدت معمول و کمتر از یک ساعت']]},
 {type:'چابکی و میان‌تنه • سبک',duration:'۱۵ تا ۲۰ دقیقه',items:[['قدم سریع درجا','۳ نوبت × ۸ ثانیه'],['قدم جانبی کنترل‌شده','۳ نوبت × ۱۰ ثانیه'],['قدم جلو و عقب','۳ نوبت آرام'],['تعادل تک‌پا کنار دیوار','۲ ست × ۲۰ ثانیه هر پا'],['برد داگ','۲ ست × ۱۰ هر سمت'],['پلانک پهلو با زانوی خم','۲ ست × ۲۰ ثانیه هر سمت']]},
 {type:'فوتبال',duration:'طبق زمان تمرین تیم',items:[['تمرین فوتبال','طبق برنامه همیشگی؛ شدت معمول و کمتر از یک ساعت']]},
 {type:'قدرت B • تکمیل عضلات',duration:'حدود ۳۵ تا ۴۰ دقیقه',items:[['خم‌کردن زانو خوابیده روی شکم','۲ ست × ۱۰؛ بدون وزنه'],['پل باسن با قدم پاشنه‌ها','۲ ست × ۶ تا ۸؛ دامنه کوتاه و کنترل‌شده'],['بالا آوردن پای پایینی (داخل ران)','۲ ست × ۱۰ هر پا'],['بالا آوردن پای بالایی (خارج ران)','۲ ست × ۱۲ هر پا'],['بالا آوردن پنجه کنار دیوار','۲ ست × ۱۲'],['ساق پا با زانوی کمی خم','۲ ست × ۱۲'],['شنا','۲ ست × ۸ تا ۱۲'],['بازکردن کش جلوی سینه','۲ ست × ۱۲'],['پارویی با کش','۲ ست × ۱۲'],['چرخش خارجی شانه با کش سبک','۲ ست × ۱۲'],['بازکردن آرنج با کش (پشت بازو)','۲ ست × ۱۰؛ کش زیر پا فقط اگر ثابت است'],['پلانک','۲ ست × ۲۰ تا ۲۵ ثانیه']]},
 {type:'فوتبال',duration:'طبق زمان تمرین تیم',items:[['تمرین فوتبال','طبق برنامه همیشگی؛ شدت معمول و کمتر از یک ساعت']]},
 {type:'فوتبال سبک اختیاری',duration:'سبک و به انتخاب خودت',items:[['پاس، شوت و سانتر در چمن','تمرین سبک خودت؛ تمرین قدرتی اضافه لازم نیست']]}
];
const KEY='athlete_pro_local_v1';
let db={};try{db=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const now=new Date(), idx=(now.getDay()+1)%7, dateId=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[+d]);
function persist(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){alert('فضای ذخیره‌سازی مرورگر کافی نیست. لطفاً نسخه پشتیبان بگیر.')}} 
function today(){db.logs??={};db.logs[dateId]??={checks:{}};return db.logs[dateId]}
function showPage(id){$$('.page').forEach(p=>p.classList.toggle('active',p.id===id));$$('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});if(id==='training')renderTraining();if(id==='schedule')renderSchedule();if(id==='records')renderRecords()}
window.showPage=showPage;
$('#todayDate').textContent=now.toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
$('#tabs').addEventListener('click',e=>{let b=e.target.closest('button[data-page]');if(b)showPage(b.dataset.page)});
let chosen=idx;
function renderTraining(){
 $('#dayPicker').innerHTML='';DAYS.forEach((d,i)=>{let b=document.createElement('button');b.className='btn'+(chosen===i?' primary':'');b.textContent=d;b.onclick=()=>{chosen=i;renderTraining()};$('#dayPicker').append(b)});
 let p=PLAN[chosen],log=chosen===idx?today():(db.dayChecks?.[chosen]||{checks:{}});
 $('#selectedDayTitle').textContent=DAYS[chosen];$('#selectedDayType').textContent=p.type;$('#sessionDuration').textContent=p.duration;$('#exerciseItems').innerHTML='';
 p.items.forEach((it,i)=>{let row=document.createElement('div');row.className='item';let c=document.createElement('input');c.type='checkbox';c.checked=!!log.checks[i];c.onchange=()=>{if(chosen===idx){today().checks[i]=c.checked}else{db.dayChecks??={};db.dayChecks[chosen]??={checks:{}};db.dayChecks[chosen].checks[i]=c.checked}persist();renderDashboard();renderRecords()};let body=document.createElement('div');body.className='itembody';let strong=document.createElement('strong');strong.textContent=it[0];let small=document.createElement('small');small.textContent=it[1];body.append(strong,small);row.append(c,body);$('#exerciseItems').append(row)});
}
function renderDashboard(){
 let p=PLAN[idx],log=today(),done=Object.values(log.checks).filter(Boolean).length,total=p.items.length;
 $('#todayTitle').textContent=DAYS[idx]+' • '+p.type;$('#todayDesc').textContent=p.duration;$('#todayDone').textContent=fa(done)+'/'+fa(total);$('#todayBar').style.width=(done/total*100)+'%';
 $('#waterStat').textContent=fa(db.water?.[dateId]||0)+' لیوان';$('#todayChecklist').innerHTML='';
 p.items.forEach((it,i)=>{let row=document.createElement('div');row.className='item';let c=document.createElement('input');c.type='checkbox';c.checked=!!log.checks[i];c.onchange=()=>{today().checks[i]=c.checked;persist();renderDashboard();renderTraining();renderRecords()};let body=document.createElement('div');body.className='itembody';let s=document.createElement('strong');s.textContent=it[0];let sm=document.createElement('small');sm.textContent=it[1];body.append(s,sm);row.append(c,body);$('#todayChecklist').append(row)});
 $('#sleepStat').textContent=db.sleep?.hours?fa(db.sleep.hours)+' ساعت':'ثبت نشده';$('#energyStat').textContent=log.energy||'ثبت نشده';
}
function renderMeals(){let m=db.meals?.[dateId]||{};$$('[data-meal]').forEach(x=>x.value=m[x.dataset.meal]||'')}
function renderSchedule(){
 let times=db.times||['۱۷:۰۰','۱۷:۰۰','۱۷:۰۰','۱۷:۰۰','۱۷:۰۰','۱۷:۰۰','۱۷:۰۰'];
 $('#scheduleRows').innerHTML='';DAYS.forEach((d,i)=>{let wrap=document.createElement('div');wrap.className='item';let body=document.createElement('div');body.className='itembody';let strong=document.createElement('strong');strong.textContent=d;let small=document.createElement('small');small.textContent=PLAN[i].type;body.append(strong,small);let inp=document.createElement('input');inp.type='time';inp.value=times[i]||'17:00';inp.style.maxWidth='130px';inp.dataset.day=i;wrap.append(body,inp);$('#scheduleRows').append(wrap)});
 $('#sleepInput').value=db.sleep?.hours||'';$('#sleepQuality').value=db.sleep?.quality||'خوب';
}
function renderRecords(){
 let logs=Object.values(db.logs||{}),count=0;logs.forEach(l=>count+=Object.values(l.checks||{}).filter(Boolean).length);
 $('#totalChecks').textContent=fa(count);$('#loggedDays').textContent=fa(logs.length);
 let log=today();$('#energyInput').value=log.energy||'خوب';$('#conditionInput').value=log.condition||'';$('#weeklyNote').value=db.weeklyNote||'';
 let entries=Object.entries(db.logs||{}).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,12);$('#historyList').innerHTML='';
 if(!entries.length){$('#historyList').textContent='هنوز سابقه‌ای ثبت نشده است.';return}
 entries.forEach(([date,l])=>{let d=document.createElement('div');d.className='item';let b=document.createElement('div');b.className='itembody';let s=document.createElement('strong');s.textContent=date;let sm=document.createElement('small');sm.textContent=fa(Object.values(l.checks||{}).filter(Boolean).length)+' مورد انجام‌شده • '+(l.energy||'بدون ثبت انرژی');b.append(s,sm);d.append(b);$('#historyList').append(d)});
}
$('#saveMeals').onclick=()=>{db.meals??={};db.meals[dateId]={};$$('[data-meal]').forEach(x=>db.meals[dateId][x.dataset.meal]=x.value);persist();alert('خوراک امروز ذخیره شد.')};
$('#addWater').onclick=()=>{db.water??={};db.water[dateId]=(db.water[dateId]||0)+1;persist();renderDashboard();$('#waterToday').textContent=fa(db.water[dateId])+' لیوان'};
$('#minusWater').onclick=()=>{db.water??={};db.water[dateId]=Math.max(0,(db.water[dateId]||0)-1);persist();renderDashboard();$('#waterToday').textContent=fa(db.water[dateId])+' لیوان'};
$('#saveSchedule').onclick=()=>{db.times={};$$('#scheduleRows input').forEach(x=>db.times[x.dataset.day]=x.value);persist();alert('زمان‌بندی ذخیره شد.')};
$('#saveSleep').onclick=()=>{let h=Number($('#sleepInput').value);if(!Number.isFinite(h)||h<0||h>16){alert('مدت خواب را بین ۰ تا ۱۶ ساعت وارد کن.');return}db.sleep={hours:h,quality:$('#sleepQuality').value};persist();renderDashboard();alert('خواب ثبت شد.')};
$('#saveRecord').onclick=()=>{let l=today();l.energy=$('#energyInput').value;l.condition=$('#conditionInput').value;db.weeklyNote=$('#weeklyNote').value;persist();renderDashboard();renderRecords();alert('گزارش ذخیره شد.')};
$('#saveSettings').onclick=()=>{db.settings={name:$('#displayName').value,equipment:$('#equipment').value,limitations:$('#limitations').value};persist();alert('تنظیمات ذخیره شد.')};
$('#backup').onclick=()=>{let blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='athlete-pro-backup.json';a.click();URL.revokeObjectURL(url)};
$('#restore').onclick=()=>$('#restoreFile').click();
$('#restoreFile').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let x=JSON.parse(await f.text());if(!x||typeof x!=='object')throw Error();db=x;persist();location.reload()}catch(err){alert('فایل پشتیبان معتبر نیست.')}};
$('#clearData').onclick=()=>{if(confirm('همه اطلاعات ذخیره‌شده Athlete Pro از این مرورگر پاک شود؟ قبل از این کار نسخه پشتیبان بگیر.')){localStorage.removeItem(KEY);location.reload()}};
function loadSettings(){let s=db.settings||{};$('#displayName').value=s.name||'';$('#equipment').value=s.equipment||'کش تخت و پهن ۲ متری؛ میل چوبی زورخانه‌ای ۱ تا ۱٫۵ کیلوگرمی؛ وزن بدن';$('#limitations').value=s.limitations||'صافی کف پا؛ استفاده از کفی؛ در حال حاضر بدون درد'}
renderMeals();loadSettings();renderDashboard();renderTraining();renderRecords();$('#waterToday').textContent=fa(db.water?.[dateId]||0)+' لیوان';
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
