(() => {
  'use strict';
  const DATA=window.PREDICTIVE_DATA;
  if(!DATA)return;
  const META=DATA.regional, COLORS={LST:'#d88678',NDVI:'#79a88b',SMAP_AM:'#8499b2',SMAP_PM:'#a092b5',GPM:'#c4a16d'};
  const DISTRICT_DATA=DATA.districts;
  let aiTimer=0,aiVersion=0,aiSignature='';
  const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const finite=v=>v!==null&&v!==undefined&&Number.isFinite(Number(v));
  function districtGeoContext(name){const feature=DISTRICT_DATA.geo.features.find(f=>f.properties.district_name===name),g=feature?.geometry,polygons=g?(g.type==='Polygon'?[g.coordinates]:g.coordinates):[],pts=polygons.flatMap(poly=>poly[0]);if(!pts.length)return null;const lon=pts.map(p=>p[0]),lat=pts.map(p=>p[1]);return {approx_center_lat:Number((lat.reduce((a,b)=>a+b,0)/lat.length).toFixed(3)),approx_center_lon:Number((lon.reduce((a,b)=>a+b,0)/lon.length).toFixed(3)),latitude_extent:[Number(Math.min(...lat).toFixed(3)),Number(Math.max(...lat).toFixed(3))],longitude_extent:[Number(Math.min(...lon).toFixed(3)),Number(Math.max(...lon).toFixed(3))]};}
  function scheduleAiExplanation(){if(!$('page-predict').classList.contains('active'))return;const signature=JSON.stringify(makeScenarioContext());if(signature===aiSignature)return;aiSignature=signature;aiVersion++;const version=aiVersion;clearTimeout(aiTimer);$('predict-ai-explanation').textContent='Scenario updated — generating a fresh explanation…';aiTimer=setTimeout(()=>{if(version===aiVersion)explainScenario();},750);}
  const monthLabel=s=>{const d=new Date(`${s.slice(0,7)}-01T00:00:00Z`);return d.toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'});};
  const fullMonth=s=>{const d=new Date(`${s.slice(0,7)}-01T00:00:00Z`);return d.toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'UTC'});};
  const escapeAttr=esc;
  function selectedRun(key){const h=$('predict-horizon').value;return DATA.forecastRuns?.[h]?.[key]||META[key].runs[h]||META[key];}
  function currentForecasts(){return Object.keys(META).filter(k=>META[k].values).map(k=>[k,{...META[k],...selectedRun(k)}]);}
  function riskScore(runs,step){
    const pairs=[['LST',1,.20],['NDVI',-1,.25],['SMAP_AM',-1,.35],['GPM',-1,.20]];let sum=0;
    for(const [key,direction,weight] of pairs){const vals=META[key]?.values?.map(Number).filter(Number.isFinite)||[];const mean=vals.reduce((a,b)=>a+b,0)/vals.length;const std=Math.sqrt(vals.reduce((a,b)=>a+(b-mean)**2,0)/vals.length)||1;const pred=Number(runs[key]?.point?.[step]??mean);sum+=weight*direction*(pred-mean)/std;}
    return 100/(1+Math.exp(-sum));
  }
  function riskName(s){return s>=75?'Extreme':s>=60?'High':s>=45?'Moderate':s>=30?'Low':'Minimal';}
  function prepCanvas(canvas){if(!canvas)return null;const box=canvas.getBoundingClientRect();if(box.width<20)return null;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(box.width*dpr);canvas.height=Math.round(box.height*dpr);const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);return {ctx,w:box.width,h:box.height};}
  function chartFrame(ctx,w,h,title='',ylabel=''){
    const p={l:55,r:20,t:22,b:42};ctx.clearRect(0,0,w,h);ctx.fillStyle='#101923';ctx.fillRect(0,0,w,h);ctx.font='10px Urbanist,sans-serif';ctx.fillStyle='#81909b';ctx.textAlign='left';
    for(let i=0;i<=4;i++){const y=p.t+(h-p.t-p.b)*i/4;ctx.strokeStyle='rgba(129,144,155,.14)';ctx.beginPath();ctx.moveTo(p.l,y);ctx.lineTo(w-p.r,y);ctx.stroke();}
    if(title){ctx.fillStyle='#b3bec6';ctx.font='600 11px Urbanist,sans-serif';ctx.fillText(title,p.l,14);}if(ylabel){ctx.save();ctx.translate(13,h/2);ctx.rotate(-Math.PI/2);ctx.fillStyle='#81909b';ctx.fillText(ylabel,0,0);ctx.restore();}return p;
  }
  function drawLineChart(id,{series=[],dates=[],bands=[],ylabel='',title='',zero=false,rangeOverride=null}={}){
    const c=$(id),ready=prepCanvas(c);if(!ready)return;const {ctx,w,h}=ready,p=chartFrame(ctx,w,h,title,ylabel);const all=[];
    series.forEach(s=>s.values.forEach(v=>{if(finite(v))all.push(Number(v));}));bands.forEach(b=>{b.lower.forEach(v=>{if(finite(v))all.push(Number(v));});b.upper.forEach(v=>{if(finite(v))all.push(Number(v));});});if(zero)all.push(0);
    let min=rangeOverride?.[0]??Math.min(...all),max=rangeOverride?.[1]??Math.max(...all);if(!finite(min)||!finite(max)){min=0;max=1;}if(max-min<1e-8){min-=1;max+=1;}const pad=(max-min)*.12;min-=pad;max+=pad;
    const x=i=>p.l+(w-p.l-p.r)*(dates.length<2?.5:i/(dates.length-1)),y=v=>p.t+(h-p.t-p.b)*(1-(v-min)/(max-min));
    for(let i=0;i<=4;i++){const val=max-(max-min)*i/4,yy=p.t+(h-p.t-p.b)*i/4;ctx.fillStyle='#81909b';ctx.textAlign='right';ctx.fillText(val.toFixed(2),p.l-7,yy+3);}
    if(zero&&min<0&&max>0){ctx.strokeStyle='rgba(210,220,230,.35)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(p.l,y(0));ctx.lineTo(w-p.r,y(0));ctx.stroke();ctx.setLineDash([]);}
    dates.forEach((d,i)=>{if(i===0||i===dates.length-1||i%(dates.length>24?Math.ceil(dates.length/6):1)===0){ctx.fillStyle='#81909b';ctx.textAlign='center';ctx.fillText(monthLabel(String(d)),x(i),h-13);}});
    bands.forEach(b=>{if(!b.lower.length)return;ctx.beginPath();b.upper.forEach((v,i)=>i?ctx.lineTo(x(b.start+i),y(v)):ctx.moveTo(x(b.start+i),y(v)));for(let i=b.lower.length-1;i>=0;i--)ctx.lineTo(x(b.start+i),y(b.lower[i]));ctx.closePath();ctx.fillStyle=b.fill||'rgba(121,170,164,.12)';ctx.fill();});
    series.forEach(s=>{ctx.beginPath();let started=false;ctx.strokeStyle=s.color||'#79aaa4';ctx.lineWidth=s.width||2;ctx.setLineDash(s.dash?[5,4]:[]);s.values.forEach((v,i)=>{if(!finite(v)){started=false;return;}if(started)ctx.lineTo(x(i),y(v));else{ctx.moveTo(x(i),y(v));started=true;}});ctx.stroke();ctx.setLineDash([]);if(s.markers)s.values.forEach((v,i)=>{if(!finite(v))return;ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(x(i),y(v),3,0,Math.PI*2);ctx.fill();});});
  }
  function drawBars(id,labels,values,{colors=null,range=null,zero=false}={}){
    const ready=prepCanvas($(id));if(!ready)return;const {ctx,w,h}=ready,p=chartFrame(ctx,w,h),nums=values.filter(finite).map(Number);let min=range?.[0]??Math.min(0,...nums),max=range?.[1]??Math.max(1,...nums);if(max<=min)max=min+1;
    const x=i=>p.l+(w-p.l-p.r)*(i+.5)/Math.max(1,labels.length),y=v=>p.t+(h-p.t-p.b)*(1-(v-min)/(max-min)),bw=Math.max(5,(w-p.l-p.r)/Math.max(1,labels.length)*.55);
    for(let i=0;i<=4;i++){const val=max-(max-min)*i/4,yy=p.t+(h-p.t-p.b)*i/4;ctx.fillStyle='#81909b';ctx.textAlign='right';ctx.fillText(val.toFixed(0),p.l-7,yy+3);}
    const y0=zero?y(0):y(min);values.forEach((v,i)=>{if(!finite(v))return;ctx.fillStyle=colors?.[i]||'#79aaa4';const yy=y(v),base=zero?y0:p.t+h-p.t-p.b;ctx.fillRect(x(i)-bw/2,Math.min(yy,base),bw,Math.max(1,Math.abs(base-yy)));ctx.fillStyle='#d9e0e4';ctx.textAlign='center';ctx.font='10px Urbanist,sans-serif';ctx.fillText(Number(v).toFixed(0),x(i),yy+(v>=0?-7:14));ctx.fillStyle='#81909b';ctx.fillText(labels[i],x(i),h-12);});
  }
  function fillSelect(el,items,formatter=x=>x){if(!el)return;el.innerHTML=items.map((it,i)=>`<option value="${esc(typeof it==='object'?it.value:it)}"${i===0?' selected':''}>${esc(formatter(it))}</option>`).join('');}
  function renderHeadlines(runs,h){$('predict-headlines').innerHTML=runs.map(([key,m])=>{const next=Number(m.point?.[0]),lo=Number(m.lower95?.[0]),hi=Number(m.upper95?.[0]),mean=m.values.reduce((a,b)=>a+Number(b),0)/m.values.length,delta=next-mean;return `<article class="pred-headline" style="--var-color:${COLORS[key]}"><small>${esc(m.emoji)} ${esc(m.label)}</small><strong>${next.toFixed(3)} ${esc(m.unit)}</strong><span>${monthLabel(m.forecastDates[0])} · ±${((hi-lo)/2).toFixed(3)} (95% PI)</span><span class="${delta<0?'pred-danger':'pred-positive'}">${delta>=0?'+':''}${delta.toFixed(3)} vs historical mean</span></article>`;}).join('');}
  function renderForecast(runs,h){const sel=$('predict-variable').value||runs[0][0],m=META[sel],r=runs.find(x=>x[0]===sel)?.[1]||runs[0][1],dates=[...m.dates,...r.forecastDates],n=m.values.length,vals=[...m.values,...Array(r.point.length).fill(null)],fit=[...m.fitted,...Array(r.point.length).fill(null)],forecast=[...Array(n-1).fill(null),m.values[n-1],...r.point];
    const lower=[...r.lower95],upper=[...r.upper95],lower80=[...r.lower80],upper80=[...r.upper80];drawLineChart('predict-forecast-chart',{dates,series:[{values:vals,color:COLORS[sel],width:2.3},{values:fit,color:'#c4a16d',dash:true,width:1.3},{values:forecast,color:COLORS[sel],dash:true,width:2.8,markers:true}],bands:[{start:n,lower,upper,fill:'rgba(121,170,164,.09)'},{start:n,lower:lower80,upper:upper80,fill:'rgba(121,170,164,.17)'}],ylabel:`${m.label} (${m.unit})`});const cfg=r.modelConfig||{};$('predict-model-config').textContent=`Selected rolling-CV model: AR lags ${(cfg.lags||[]).join(', ')||'—'} · Fourier order ${cfg.fourier_order??'—'} · Ridge α ${cfg.ridge_alpha??'—'}. Forecast intervals use residual bootstrap widened by out-of-fold errors.`;
    $('predict-table-title').textContent=`${m.label} — full forecast table`;$('predict-forecast-table').innerHTML=`<thead><tr><th>Month</th><th>Forecast</th><th>Unit</th><th>80% interval</th><th>95% interval</th><th>Uncertainty</th></tr></thead><tbody>${r.point.map((v,i)=>`<tr><td><span class="pred-forecast-month">${fullMonth(r.forecastDates[i])}</span></td><td><strong class="pred-forecast-value">${Number(v).toFixed(4)}</strong></td><td><span class="pred-forecast-unit">${esc(m.unit)}</span></td><td><span class="pred-forecast-band pred-band-80">${Number(r.lower80[i]).toFixed(4)} <i>to</i> ${Number(r.upper80[i]).toFixed(4)}</span></td><td><span class="pred-forecast-band pred-band-95">${Number(r.lower95[i]).toFixed(4)} <i>to</i> ${Number(r.upper95[i]).toFixed(4)}</span></td><td><span class="pred-forecast-uncertainty">±${((r.upper95[i]-r.lower95[i])/2).toFixed(4)}</span></td></tr>`).join('')}</tbody>`;
  }
  function renderRisk(runs,h){const scores=Array.from({length:h},(_,i)=>riskScore(Object.fromEntries(runs.map(([k,v])=>[k,v])),i)),dates=runs[0][1].forecastDates.slice(0,h),labels=dates.map(monthLabel),colors=scores.map(s=>s>=75?'#c87979':s>=60?'#c4a16d':s>=45?'#c7b36b':s>=30?'#78a88c':'#8297b3');drawBars('predict-risk-chart',labels,scores,{colors,range:[0,100]});$('predict-risk-cards').innerHTML=scores.map((s,i)=>`<div class="pred-risk-card"><small>${fullMonth(dates[i])}</small><strong style="color:${colors[i]}">${s.toFixed(0)}<small>/100</small></strong><em style="color:${colors[i]}">${riskName(s)} signal</em></div>`).join('');return {scores,dates};}
  function calcEchoes(runs,h){const keys=Object.keys(META),out=[];for(let step=0;step<h;step++){const date=runs[0][1].forecastDates[step],month=Number(date.slice(5,7)),refs={},forecastZ={};for(const key of keys){const m=META[key],hist=m.values.map((v,i)=>({v:Number(v),d:m.dates[i]})).filter(x=>Number.isFinite(x.v)&&Number(x.d.slice(5,7))===month);if(hist.length<2)continue;const avg=hist.reduce((a,x)=>a+x.v,0)/hist.length,std=Math.sqrt(hist.reduce((a,x)=>a+(x.v-avg)**2,0)/(hist.length-1));if(!(std>1e-12))continue;refs[key]={hist,avg,std};forecastZ[key]=(Number(runs.find(x=>x[0]===key)[1].point[step])-avg)/std;}const active=Object.keys(forecastZ);if(active.length<3)continue;const candidates=[];for(let i=0;i<126;i++){if(Number(META.LST.dates[i].slice(5,7))!==month)continue;const vals={};for(const key of active){const ref=refs[key],v=Number(META[key].values[i]);if(Number.isFinite(v))vals[key]=(v-ref.avg)/ref.std;}const shared=active.filter(k=>finite(vals[k]));if(shared.length<3)continue;const gap=Math.sqrt(shared.reduce((sum,k)=>sum+(vals[k]-forecastZ[k])**2,0)/shared.length);candidates.push({date:META.LST.dates[i],gap,valuesZ:vals});}candidates.sort((a,b)=>a.gap-b.gap);if(candidates.length)out.push({date,forecastZ,candidates,signals:active});}return out;}
  function renderEcho(runs,h){
    // The seasonal-echo panel was removed from the static page, but this
    // renderer used to run as part of renderAll. Keep it optional so a
    // missing panel cannot abort every forecast section that follows it.
    const monthSelect=$('predict-echo-month'),summary=$('predict-echo-summary');
    if(!monthSelect||!summary)return;
    const chart=$('predict-echo-chart'),mapCaption=$('predict-echo-map-caption');
    const echoes=calcEchoes(runs,h);
    fillSelect(monthSelect,echoes.map((e,i)=>({value:String(i),label:monthLabel(e.date)})),x=>x.label);
    const update=()=>{
      const e=echoes[Number(monthSelect.value)||0];if(!e)return;
      const past=e.candidates[0],common=e.signals.filter(k=>finite(past.valuesZ[k])),leader=common.sort((a,b)=>Math.abs(past.valuesZ[b])-Math.abs(past.valuesZ[a]))[0];
      summary.innerHTML=`<h3>${fullMonth(e.date)}: closest past echo</h3><h2>${fullMonth(past.date)}</h2><p>Closest same-month pattern gap: <b>${past.gap.toFixed(2)} SD</b> on average; lower means closer.</p><p><b>Past-month clue:</b> ${esc(META[leader].label)} measured ${past.valuesZ[leader]>=0?'above':'below'} its usual-month level (${past.valuesZ[leader]>=0?'+':''}${past.valuesZ[leader].toFixed(1)} SD).</p><p class="pred-muted">This compares measured satellite history. It does not identify an event or prove a cause.</p><p><b>Other close matches:</b> ${e.candidates.slice(1,4).map(x=>`${monthLabel(x.date)} (${x.gap.toFixed(2)} SD)`).join(' · ')||'—'}</p>`;
      if(chart){
        const labels=e.signals.map(k=>META[k].label),forecast=e.signals.map(k=>e.forecastZ[k]),pastv=e.signals.map(k=>past.valuesZ[k]);
        drawBars('predict-echo-chart',labels.map((_,i)=>String(i+1)),forecast,{range:null,zero:true});
        const ready=prepCanvas(chart);
        if(ready){const {ctx,w,h}=ready,p=chartFrame(ctx,w,h,'Forecast vs past seasonal anomaly','SD'),max=Math.max(2,...forecast.map(Math.abs),...pastv.map(Math.abs)),min=-max,x=i=>p.l+(w-p.l-p.r)*(i+.5)/labels.length,y=v=>p.t+(h-p.t-p.b)*(1-(v-min)/(2*max));ctx.strokeStyle='rgba(210,220,230,.35)';ctx.beginPath();ctx.moveTo(p.l,y(0));ctx.lineTo(w-p.r,y(0));ctx.stroke();const bw=(w-p.l-p.r)/labels.length*.28;labels.forEach((lab,i)=>{ctx.fillStyle='#79aaa4';ctx.fillRect(x(i)-bw-2,Math.min(y(forecast[i]),y(0)),bw,Math.abs(y(0)-y(forecast[i])));ctx.fillStyle='#9c91b5';ctx.fillRect(x(i)+2,Math.min(y(pastv[i]),y(0)),bw,Math.abs(y(0)-y(pastv[i])));ctx.fillStyle='#aab8c2';ctx.textAlign='center';ctx.font='9px Urbanist';ctx.fillText(lab.split(' ')[0],x(i),h-10);});}
      }
      if(mapCaption)mapCaption.textContent=`Historical observed map for ${fullMonth(past.date)}. Not a map of future conditions.`;
      if(typeof window.eoDrawSat==='function'&&window.EO_REAL_DATA){const ix=DATA.months.indexOf(past.date.slice(0,7));if(ix>=0)window.eoDrawSat('predict-echo-map',selMapKey($('predict-variable').value),'strict',ix);}
    };
    if(echoes.length){monthSelect.onchange=update;update();}
    else summary.textContent='Not enough overlapping satellite signals to compare patterns.';
  }
  function selMapKey(key){return ({LST:'lst',NDVI:'ndvi',SMAP_AM:'smap_am',SMAP_PM:'smap_pm',GPM:'gpm'})[key]||'lst';}
  function varForecastVAR(lags,steps,intervention=null){const dyn=DATA.dynamics,model=dyn.models[String(lags)],keys=dyn.keys,n=keys.length,coef=model.coefficients,path=dyn.zHistory.slice(-lags).map(r=>r.slice()),out=[];for(let t=0;t<steps;t++){const feat=[1,...Array.from({length:lags},(_,j)=>path[path.length-1-j]).flat()];const row=keys.map((_,k)=>feat.reduce((s,v,i)=>s+v*coef[i][k],0));if(intervention&&t===0)row[intervention.index]=intervention.z;out.push(row);path.push(row);}return out;}
  function renderLagControls(){const dyn=DATA.dynamics;fillSelect($('predict-source'),dyn.keys,k=>META[k].label);fillSelect($('predict-hotspot-variable'),Object.keys(META),k=>META[k].label);fillSelect($('predict-variable'),Object.keys(META),k=>META[k].label);$('predict-variable').value='LST';$('predict-source').value=dyn.keys.includes('GPM')?'GPM':dyn.keys[0];fillTargets();const evts=DISTRICT_DATA.events||[];const months=[...new Set(evts.map(x=>String(x.month).slice(0,7)))].sort();fillSelect($('predict-hotspot-month'),months.reverse(),monthLabel);const dateLabels=Array.from({length:6},(_,i)=>DATA.forecastRuns['6'].LST.forecastDates[i]);fillSelect($('predict-district-month'),dateLabels,monthLabel);}
  function fillTargets(){const source=$('predict-source').value;fillSelect($('predict-target'),DATA.dynamics.keys.filter(k=>k!==source),k=>META[k].label);}
  function renderLag(runs,h){const dyn=DATA.dynamics,lag=Number($('predict-lag').value),source=$('predict-source').value,target=$('predict-target').value,shock=Number($('predict-shock').value),lead=Math.min(h,Number($('predict-lead').value)||Math.min(2,h)),keys=dyn.keys,si=keys.indexOf(source),ti=keys.indexOf(target),base=varForecastVAR(lag,h),scenario=varForecastVAR(lag,h,{index:si,z:shock}),dates=runs.find(x=>x[0]===target)[1].forecastDates.slice(0,h),meanFor=(key,date)=>Number(dyn.seasonalMeans[Number(date.slice(5,7))]?.[key]||0),scale=k=>Number(dyn.scales[k]||1),baseVals=[],scenVals=[];for(let i=0;i<h;i++){baseVals.push(meanFor(target,dates[i])+base[i][ti]*scale(target));scenVals.push(meanFor(target,dates[i])+scenario[i][ti]*scale(target));}const shift=scenVals[lead-1]-baseVals[lead-1],sourceDate=dates[0],sourceVal=meanFor(source,sourceDate)+shock*scale(source);$('predict-shock-value').textContent=`${shock>=0?'+':''}${shock.toFixed(2)} SD`;$('predict-scenario-metrics').innerHTML=`<div class="pred-metric"><small>Scenario set for ${monthLabel(sourceDate)}</small><strong>${sourceVal.toFixed(3)} ${esc(META[source].unit)}</strong><small><span class="${shock>0?'pred-delta-up':shock<0?'pred-delta-down':'pred-delta-neutral'}">${shock>0?'↑':shock<0?'↓':'→'} ${shock>0?'+':''}${shock.toFixed(2)} SD vs usual seasonal level</span></small></div><div class="pred-metric"><small>${esc(META[target].label)} · ${monthLabel(dates[lead-1])}</small><strong>${scenVals[lead-1].toFixed(4)} ${esc(META[target].unit)}</strong><small><span class="${shift>0?'pred-delta-up':shift<0?'pred-delta-down':'pred-delta-neutral'}">${shift>0?'↑':shift<0?'↓':'→'} ${shift>0?'+':''}${shift.toFixed(4)} vs VAR baseline</span></small></div><div class="pred-metric"><small>Monthly signals available</small><strong>${keys.length}</strong><small>${dyn.zHistory.length} complete months · ${lag}-month lag model</small></div>`;const hist=META[target],histDates=hist.dates.slice(-24),histVals=hist.values.slice(-24),allDates=[...histDates,...dates],historySeries=[...histVals,...Array(h).fill(null)],baseline=[...Array(histVals.length-1).fill(null),histVals.at(-1),...baseVals],whatif=[...Array(histVals.length-1).fill(null),histVals.at(-1),...scenVals];drawLineChart('predict-scenario-chart',{dates:allDates,series:[{values:historySeries,color:'#8297b3',width:1.7},{values:baseline,color:'#b3bec6',dash:true,width:2,markers:true},{values:whatif,color:'#79aaa4',width:2.7,markers:true}],ylabel:`${hist.label} (${hist.unit})`});const size=Math.abs(shift),qual=size<scale(target)*.15?'small in this model':size<scale(target)*.5?'modest in this model':'clear in this model';$('predict-scenario-interpretation').innerHTML=`<p><b>Scenario reading:</b> Setting ${esc(META[source].label.toLowerCase())} ${shock>=0?'above':'below'} its usual ${monthLabel(sourceDate)} level gives a ${qual} ${esc(META[target].label.toLowerCase())} difference of ${shift>=0?'+':''}${shift.toFixed(4)} ${esc(META[target].unit)} at month ${lead}. This is a modelled what-if response; the VAR did not test or prove the physical mechanism.</p>${renderPhysicsCheck(source,target,Number(sourceDate.slice(5,7)),shock,scenario[lead-1][ti]-base[lead-1][ti])}`;renderGranger(lag);scheduleAiExplanation();}

  /* ══════════════════════════════════════════════════════════
     PHYSICS CONFIDENCE CHECK
     Compares model output direction with known Earth-science
     rules for this signal pair and calendar season.
  ══════════════════════════════════════════════════════════ */
  const PHYS_RULES=[
    // ── GPM → NDVI ──────────────────────────────────────────
    {src:'GPM',tgt:'NDVI',seasons:['monsoon','pre_monsoon'],dir:+1,w:.85,
     law:"Liebig's Law of the Minimum",
     why:"Liebig's Law: plant growth is controlled by the scarcest essential resource. In dry seasons, water is that limiting resource. More rainfall removes the bottleneck for photosynthesis and leaf expansion → higher NDVI.",
     notes:{monsoon:'Strongest season. Plants are actively growing; even modest extra rain immediately boosts greenness.',pre_monsoon:'Moderate link. Soils are very dry; extra rain provides relief, but high temperatures increase evaporation competing with plant uptake.'}},
    {src:'GPM',tgt:'NDVI',seasons:['post_monsoon','winter'],dir:+1,w:.25,
     law:"Liebig's Law of the Minimum (temperature-limited regime)",
     why:"In cold seasons, temperature — not water — becomes the limiting resource per Liebig's Law. Plants are entering dormancy; extra rainfall cannot boost greenness when cold temperatures suppress photosynthesis.",
     notes:{post_monsoon:'Weak link. Soils already have residual monsoon moisture; temperature drop is now the main control on greenness.',winter:'Very weak link. Most vegetation is dormant. Rain cannot trigger greenness when temperatures are near freezing.'}},
    // ── GPM → LST ───────────────────────────────────────────
    {src:'GPM',tgt:'LST',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.75,
     law:'Penman–Monteith Equation',
     why:'The Penman–Monteith Equation governs evapotranspiration from wet surfaces. Rain increases soil moisture, which drives latent heat flux. Energy that would otherwise heat the surface is consumed by evaporation — more rain → higher ET → cooler land surface.',
     notes:{monsoon:'Strong. Monsoon rains keep LST consistently suppressed; evaporative cooling is robust and fast.',pre_monsoon:'Moderate. Dry soils produce strong cooling from first rains, but effect is short-lived.',post_monsoon:'Moderate. Soils still moist from monsoon; additional rain reinforces cooling.'}},
    {src:'GPM',tgt:'LST',seasons:['winter'],dir:-1,w:.35,
     law:'Stefan–Boltzmann Law (snow-albedo feedback)',
     why:'The Stefan–Boltzmann Law relates radiative flux to surface temperature. Winter precipitation falls as snow at higher elevations, raising albedo and reflecting more shortwave radiation. Reduced net radiation → lower equilibrium surface temperature.',
     notes:{winter:'Weak at regional scale. Snow-albedo cooling is strong locally but diluted in a district-wide average including low-elevation valleys.'}},
    // ── GPM → SMAP_AM ───────────────────────────────────────
    {src:'GPM',tgt:'SMAP_AM',seasons:['monsoon','pre_monsoon','post_monsoon','winter'],dir:+1,w:.90,
     law:"Darcy's Law",
     why:"Darcy's Law: q = −K·(dh/dz). Precipitation infiltrates the soil column driven by gravity and capillary suction, increasing volumetric soil water content measured by SMAP at dawn. More rain → more infiltration flux → higher morning soil moisture.",
     notes:{monsoon:'Very strong. Saturated monsoon soils respond rapidly; rainfall–soil-moisture coupling is near-instantaneous at monthly scale.',pre_monsoon:'Strong. Very dry soils have high matric suction, maximising infiltration rate when rain arrives.',post_monsoon:'Moderate. Soils retain residual moisture; additional rain adds incrementally but drainage also increases.',winter:'Moderate. Frozen ground at high elevations can limit infiltration efficiency.'}},
    // ── GPM → SMAP_PM ───────────────────────────────────────
    {src:'GPM',tgt:'SMAP_PM',seasons:['monsoon','pre_monsoon','post_monsoon','winter'],dir:+1,w:.85,
     law:"Darcy's Law (afternoon drainage)",
     why:"Darcy's Law governs both infiltration and soil water redistribution. SMAP_PM captures afternoon soil moisture after daytime ET has drawn down the surface layer. More rainfall still results in higher afternoon soil moisture, though slightly less than dawn due to daytime ET losses.",
     notes:{monsoon:'Very strong. Even after peak daytime ET, monsoon soils remain significantly wetter on high-rainfall days.',pre_monsoon:'Strong. High daytime temperatures and ET reduce afternoon moisture more aggressively, but the net rainfall signal remains positive.',post_monsoon:'Moderate. Cooler afternoons reduce ET losses, so SMAP_PM tracks SMAP_AM more closely.',winter:'Moderate. Minimal ET in winter means afternoon soil moisture closely follows rainfall input.'}},
    // ── LST → NDVI ──────────────────────────────────────────
    {src:'LST',tgt:'NDVI',seasons:['pre_monsoon'],dir:-1,w:.80,
     law:'Arrhenius Law (enzyme denaturation / heat stress)',
     why:'Arrhenius Law: reaction rates change exponentially with temperature. Above ~38°C, photosynthetic enzymes (Rubisco) denature and their activity collapses. High LST also maximises vapour-pressure deficit, forcing stomatal closure. Both mechanisms reduce photosynthesis → NDVI drops.',
     notes:{pre_monsoon:'Strongest season. Pre-monsoon temperatures can reach 40°C+ in valleys; heat stress is the primary driver of vegetation browning before rains arrive.'}},
    {src:'LST',tgt:'NDVI',seasons:['monsoon'],dir:+1,w:.50,
     law:'Arrhenius Law (photosynthesis optimum)',
     why:'Per Arrhenius kinetics, photosynthesis accelerates with warming up to an optimum (~28–32°C). During monsoon, abundant water relieves drought stress, so moderate warmth drives reaction-rate increase rather than heat damage. Warmer monsoon months can slightly boost NDVI.',
     notes:{monsoon:'Mixed. If temperatures exceed ~32°C even in monsoon, the Arrhenius curve reverses and heat stress returns. Direction depends on whether warmth is moderate or extreme.'}},
    {src:'LST',tgt:'NDVI',seasons:['post_monsoon','winter'],dir:-1,w:.65,
     law:'Arrhenius Law (chilling / frost threshold)',
     why:'At the cold end of the Arrhenius curve, photosynthetic reaction rates drop sharply near freezing. Cold snaps (very low LST) cause frost damage and accelerate leaf senescence, lowering NDVI. Colder → faster senescence.',
     notes:{post_monsoon:'Moderate. Unusually warm post-monsoon slightly slows senescence (NDVI stays higher briefly).',winter:'Moderate. Hard frost events cause visible foliage damage at lower elevations.'}},
    // ── LST → GPM ───────────────────────────────────────────
    {src:'LST',tgt:'GPM',seasons:['monsoon','pre_monsoon'],dir:+1,w:.55,
     law:'Clausius–Clapeyron Relation',
     why:'Clausius–Clapeyron: saturation vapour pressure increases ~7% per °C of warming. Hot land surfaces enhance low-level moisture convergence and CAPE, intensifying local thunderstorms and orographic rainfall. Higher LST → more atmospheric moisture capacity → more convective precipitation.',
     notes:{monsoon:'Moderate. The large-scale monsoon circulation is the dominant driver; local heating modulates it.',pre_monsoon:'Moderate. Pre-monsoon thunderstorms are strongly tied to daytime surface heating — when the LST→rain link is most direct.'}},
    {src:'LST',tgt:'GPM',seasons:['post_monsoon','winter'],dir:-1,w:.30,
     law:'Clausius–Clapeyron Relation (western disturbance regime)',
     why:'Post-monsoon and winter precipitation comes mainly from western disturbances — synoptic-scale baroclinic systems driven by jet-stream dynamics, not local surface heating. The Clausius–Clapeyron moisture-increase mechanism is dominated by large-scale dynamics; local LST has little predictive power.',
     notes:{winter:'Weak / unreliable. Western disturbances are driven by jet-stream dynamics, not local land temperature.'}},
    // ── LST → SMAP_AM ───────────────────────────────────────
    {src:'LST',tgt:'SMAP_AM',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.70,
     law:'Stefan–Boltzmann Law (radiative drying)',
     why:'Stefan–Boltzmann Law: emitted radiation ∝ T⁴. High LST drives intense longwave emission and sensible heat flux, maximising evaporative demand. This depletes soil water from the top layer, reducing dawn SMAP_AM soil moisture readings.',
     notes:{monsoon:'Moderate. Unusually high LST accelerates ET and depletes surface soil moisture between rain events.',pre_monsoon:'Strong. Peak LST drives maximum evaporative demand; soil dries rapidly without rain replenishment.',post_monsoon:'Moderate. Falling temperatures reduce radiative drying, but warm anomalies still accelerate ET and soil moisture loss.'}},
    {src:'LST',tgt:'SMAP_AM',seasons:['winter'],dir:-1,w:.40,
     law:'Stefan–Boltzmann Law (freeze–thaw cycle)',
     why:'In winter, the Stefan–Boltzmann radiative balance governs freeze–thaw dynamics. Very low LST freezes soil water, which SMAP interprets as low liquid-water content. Anomalously cold LST therefore corresponds to lower SMAP_AM readings.',
     notes:{winter:'Moderate link at high elevations. At lower elevations where freezing is uncommon, the radiative drying mechanism still applies but is weaker.'}},
    // ── LST → SMAP_PM ───────────────────────────────────────
    {src:'LST',tgt:'SMAP_PM',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.75,
     law:'Stefan–Boltzmann Law (peak daytime ET)',
     why:'High LST maximises radiative energy available for ET per Stefan–Boltzmann Law. SMAP_PM measures afternoon soil moisture after a full day of solar-driven ET has acted on the surface layer. Higher LST → more energy for daytime ET → lower afternoon soil moisture.',
     notes:{monsoon:'Moderate. High humidity during monsoon partially limits vapour-pressure deficit driving ET.',pre_monsoon:'Strong. Low humidity and peak LST combine for maximum daytime ET and strongest afternoon soil drying.',post_monsoon:'Moderate. Cooler afternoons and lower sun angle reduce the LST→ET→SMAP_PM drying signal.'}},
    {src:'LST',tgt:'SMAP_PM',seasons:['winter'],dir:-1,w:.40,
     law:'Stefan–Boltzmann Law (freeze–thaw, afternoon)',
     why:'In winter, low LST causes soil freezing, reducing liquid water content that SMAP_PM detects in the afternoon. The Stefan–Boltzmann energy balance determines whether the surface remains frozen through the afternoon or thaws partially under solar heating.',
     notes:{winter:'Moderate. Partial afternoon thaw at mid-elevations means SMAP_PM can be slightly higher than SMAP_AM when LST rises above freezing by afternoon.'}},
    // ── NDVI → LST ──────────────────────────────────────────
    {src:'NDVI',tgt:'LST',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.70,
     law:'Bowen Ratio Law',
     why:'Bowen Ratio β = H/LE partitions available energy between sensible (H) and latent heat (LE) fluxes. Dense vegetation shifts β toward latent heat (transpiration), consuming energy that would otherwise heat the surface. Higher NDVI → lower Bowen Ratio → more energy into ET → lower LST.',
     notes:{monsoon:'Strong. Lush monsoon vegetation transpires maximally, providing peak latent cooling.',pre_monsoon:'Moderate. Even sparse vegetation shifts the Bowen Ratio toward latent heat compared to bare soil.',post_monsoon:'Moderate. Senescent vegetation has higher Bowen Ratio; cooling effect diminishes as leaf area decreases.'}},
    // ── NDVI → GPM ──────────────────────────────────────────
    {src:'NDVI',tgt:'GPM',seasons:['monsoon','pre_monsoon'],dir:+1,w:.55,
     law:"Dalton's Law of Evaporation",
     why:"Dalton's Law: evaporation rate is proportional to vapour-pressure deficit between surface and overlying air. Dense vegetation (high NDVI) transpires heavily, adding water vapour to the boundary layer, reducing vapour-pressure deficit. This increases boundary-layer humidity, enhancing convective triggering and local recycled rainfall.",
     notes:{monsoon:'Moderate. High vegetation transpiration contributes to moisture recycling and sustains local convective rainfall.',pre_monsoon:'Moderate. Sparse vegetation provides limited moisture recycling, but the signal is still detectable at monthly scale.'}},
    {src:'NDVI',tgt:'GPM',seasons:['post_monsoon','winter'],dir:+1,w:.20,
     law:"Dalton's Law of Evaporation (dormant season)",
     why:"In dormant seasons, vegetation transpiration drops sharply as stomata close. Per Dalton's Law, reduced vapour flux from plants limits boundary-layer moisture recycling. The NDVI→rainfall feedback becomes very weak.",
     notes:{post_monsoon:'Weak. Senescent vegetation provides minimal moisture recycling; large-scale circulation dominates rainfall.',winter:'Very weak. Dormant vegetation transpires negligibly; western disturbances control winter precipitation independently.'}},
    // ── NDVI → SMAP_AM ──────────────────────────────────────
    {src:'NDVI',tgt:'SMAP_AM',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.65,
     law:"Richards' Equation (root water uptake)",
     why:"Richards' Equation governs unsaturated flow in soil, including root water uptake as a sink term. Dense vegetation (high NDVI) has extensive root systems that extract soil moisture throughout the profile. Higher NDVI → greater root uptake sink → lower dawn soil moisture (SMAP_AM).",
     notes:{monsoon:'Moderate. High rainfall largely offsets root uptake; net effect depends on rainfall minus transpiration.',pre_monsoon:'Moderate. Even sparse vegetation can deplete limited soil moisture reserves through root uptake.',post_monsoon:'Moderate. Senescent roots reduce uptake, weakening this link as vegetation enters dormancy.'}},
    {src:'NDVI',tgt:'SMAP_AM',seasons:['winter'],dir:-1,w:.25,
     law:"Richards' Equation (dormant root uptake)",
     why:"In winter, root water uptake drops sharply as vegetation enters dormancy. Richards' Equation sink term approaches zero, meaning NDVI has minimal influence on soil moisture.",
     notes:{winter:"Very weak. Dormant roots extract negligible soil moisture; soil moisture controlled primarily by freeze–thaw and precipitation."}},
    // ── NDVI → SMAP_PM ──────────────────────────────────────
    {src:'NDVI',tgt:'SMAP_PM',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.60,
     law:"Richards' Equation (daytime transpiration)",
     why:"Richards' Equation with a daytime transpiration sink predicts that dense vegetation depletes surface soil moisture more strongly during the day. SMAP_PM captures afternoon soil moisture after a full day of stomatal transpiration has acted on the root zone. Higher NDVI → more daytime transpiration → lower SMAP_PM.",
     notes:{monsoon:'Moderate. High rainfall input partially offsets transpiration depletion.',pre_monsoon:'Moderate. High solar radiation drives maximum stomatal transpiration, depleting afternoon soil moisture.',post_monsoon:'Moderate. Senescent stomata reduce daytime transpiration, weakening this link.'}},
    {src:'NDVI',tgt:'SMAP_PM',seasons:['winter'],dir:-1,w:.20,
     law:"Richards' Equation (dormant daytime)",
     why:"In winter dormancy, stomatal transpiration is negligible. The Richards' Equation daytime sink term is near zero, so NDVI has very little influence on afternoon soil moisture.",
     notes:{winter:"Very weak. Dormant vegetation transpires negligibly; SMAP_PM controlled by freeze–thaw and precipitation input."}},
    // ── SMAP_AM → LST ───────────────────────────────────────
    {src:'SMAP_AM',tgt:'LST',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.75,
     law:'Penman–Monteith Equation (soil evaporation)',
     why:'Penman–Monteith governs ET as a function of available energy, vapour-pressure deficit, and surface resistance. High morning soil moisture (SMAP_AM) reduces surface resistance, allowing maximum latent heat flux during the day. This consumes energy that would otherwise raise LST — wetter soil → more evaporation → cooler surface.',
     notes:{monsoon:'Strong. Wet monsoon soils sustain high daily evaporation, keeping LST significantly lower than in dry years.',pre_monsoon:'Strong. Even a modest increase in soil moisture from early rains strongly amplifies daytime evaporation and surface cooling.',post_monsoon:'Moderate. Residual soil moisture continues to drive evaporation but with diminishing returns as the soil dries.'}},
    {src:'SMAP_AM',tgt:'LST',seasons:['winter'],dir:-1,w:.35,
     law:'Penman–Monteith Equation (frozen soil regime)',
     why:'In winter, Penman–Monteith evaporation is suppressed because frozen soil water cannot evaporate. However, high liquid soil moisture in unfrozen areas still drives some latent cooling. The overall link is weak because low temperatures and solar radiation limit total ET.',
     notes:{winter:'Weak. Limited solar energy and cold air temperatures suppress total ET regardless of soil moisture availability.'}},
    // ── SMAP_AM → NDVI ──────────────────────────────────────
    {src:'SMAP_AM',tgt:'NDVI',seasons:['monsoon','pre_monsoon'],dir:+1,w:.80,
     law:"Fick's Law of Diffusion (CO₂ assimilation)",
     why:"Fick's Law describes diffusion of CO₂ into leaves through stomata. Adequate soil moisture (high SMAP_AM) keeps stomata open, maximising CO₂ diffusion flux into mesophyll cells. More CO₂ assimilation drives greater photosynthesis and biomass production → higher NDVI.",
     notes:{monsoon:'Strong. Well-watered soils allow maximum stomatal aperture and CO₂ uptake.',pre_monsoon:'Strong. Dry soils force stomatal closure; even a modest increase in SMAP_AM significantly opens stomata and boosts photosynthesis.'}},
    {src:'SMAP_AM',tgt:'NDVI',seasons:['post_monsoon','winter'],dir:+1,w:.30,
     law:"Fick's Law of Diffusion (temperature-limited stomata)",
     why:"In cold seasons, low temperatures reduce CO₂ diffusion rate per Fick's Law and slow enzymatic carboxylation. Even with adequate soil moisture, cold limits stomatal conductance and CO₂ assimilation, making the SMAP_AM→NDVI link weak.",
     notes:{post_monsoon:'Weak. Temperature is the dominant control; soil moisture adds little to greenness when vegetation is senescing.',winter:"Very weak. Dormant vegetation cannot respond to soil moisture signals; CO₂ diffusion is thermally suppressed."}},
    // ── SMAP_AM → GPM ───────────────────────────────────────
    {src:'SMAP_AM',tgt:'GPM',seasons:['monsoon','pre_monsoon'],dir:+1,w:.60,
     law:'Budyko Framework (moisture recycling)',
     why:'The Budyko Framework partitions precipitation into ET and runoff based on the dryness ratio. High soil moisture (SMAP_AM) increases the ET fraction, returning water vapour to the atmosphere. Local moisture recycling increases boundary-layer humidity and enhances convective precipitation — wet soil → more ET → more recycled rain.',
     notes:{monsoon:'Moderate. High soil moisture sustains strong ET and moisture recycling, contributing to persistence of monsoon rainfall.',pre_monsoon:'Moderate. Even modest soil moisture from early rains can trigger positive feedback through boundary-layer moistening.'}},
    {src:'SMAP_AM',tgt:'GPM',seasons:['post_monsoon','winter'],dir:+1,w:.25,
     law:'Budyko Framework (dormant season recycling)',
     why:'In post-monsoon and winter, the Budyko ET fraction falls sharply as temperatures drop and vegetation senesces. Moisture recycling from soil to atmosphere is minimal; large-scale circulation patterns dominate precipitation.',
     notes:{post_monsoon:'Weak. Reduced ET limits moisture recycling; synoptic circulation increasingly dominates rainfall.',winter:'Very weak. Western disturbances control winter precipitation; local soil moisture recycling is negligible.'}},
    // ── SMAP_AM → SMAP_PM ───────────────────────────────────
    {src:'SMAP_AM',tgt:'SMAP_PM',seasons:['monsoon','pre_monsoon','post_monsoon','winter'],dir:+1,w:.80,
     law:"Darcy's Law (diurnal drainage)",
     why:"Darcy's Law governs soil water redistribution throughout the day. Morning soil moisture (SMAP_AM) sets the initial condition; afternoon moisture (SMAP_PM) reflects that initial state minus daytime ET losses. Higher SMAP_AM almost always leads to higher SMAP_PM at monthly aggregation.",
     notes:{monsoon:'Strong. High morning moisture persists through afternoon despite active ET; the AM–PM correlation is very robust.',pre_monsoon:'Moderate. High daytime ET can deplete morning moisture significantly, reducing but not eliminating the AM→PM relationship.',post_monsoon:'Strong. Lower ET means afternoon moisture tracks morning moisture very closely.',winter:'Strong. Near-zero ET in cold conditions means SMAP_PM ≈ SMAP_AM.'}},
    // ── SMAP_PM → LST ───────────────────────────────────────
    {src:'SMAP_PM',tgt:'LST',seasons:['monsoon','pre_monsoon','post_monsoon'],dir:-1,w:.70,
     law:'Penman–Monteith Equation (nocturnal soil heat flux)',
     why:'High afternoon soil moisture (SMAP_PM) stores latent energy and increases soil thermal conductivity, moderating nocturnal cooling and next-day surface heating. Per Penman–Monteith, wet soils sustain overnight evaporation that suppresses minimum LST and prevents the surface from overheating the following day.',
     notes:{monsoon:'Moderate. Wet soils throughout monsoon keep the daily LST range narrow; both max and min temperatures are moderated.',pre_monsoon:'Strong. Wet soil after rain events dramatically reduces next-day maximum LST through overnight evaporative cooling.',post_monsoon:'Moderate. Residual afternoon moisture continues to moderate LST but with diminishing strength as soils dry.'}},
    {src:'SMAP_PM',tgt:'LST',seasons:['winter'],dir:-1,w:.30,
     law:'Penman–Monteith Equation (winter suppression)',
     why:'In winter, low solar radiation and cold air temperatures strongly suppress the Penman–Monteith ET rate regardless of soil moisture. The SMAP_PM→LST cooling link is therefore weak; temperature is primarily controlled by large-scale radiation balance.',
     notes:{winter:'Weak. Limited energy input in winter means soil moisture has little leverage over LST.'}},
    // ── SMAP_PM → NDVI ──────────────────────────────────────
    {src:'SMAP_PM',tgt:'NDVI',seasons:['monsoon','pre_monsoon'],dir:+1,w:.75,
     law:"Fick's Law of Diffusion (overnight recharge)",
     why:"High afternoon soil moisture (SMAP_PM) recharges the root zone overnight via Darcy capillary flow, ensuring plants start the next morning with adequate water. Well-hydrated plants open stomata fully, maximising CO₂ diffusion per Fick's Law and sustaining photosynthesis → higher NDVI.",
     notes:{monsoon:'Strong. Overnight root-zone recharge from wet afternoon soils ensures plants are optimally hydrated for next-day photosynthesis.',pre_monsoon:'Strong. Even a modest increase in afternoon soil moisture can prevent overnight soil moisture depletion and reduce plant stress.'}},
    {src:'SMAP_PM',tgt:'NDVI',seasons:['post_monsoon','winter'],dir:+1,w:.25,
     law:"Fick's Law of Diffusion (cold-season suppression)",
     why:"In cold seasons, low temperatures dominate over soil moisture as the control on stomatal aperture and CO₂ diffusion. Even with adequate afternoon soil moisture, cold nights suppress the overnight root-zone recharge benefit for next-day photosynthesis.",
     notes:{post_monsoon:'Weak. Temperature controls senescence more strongly than soil moisture in this transition season.',winter:"Very weak. Dormant vegetation cannot respond to soil moisture signals; Fick's Law CO₂ diffusion pathway is thermally closed."}},
    // ── SMAP_PM → GPM ───────────────────────────────────────
    {src:'SMAP_PM',tgt:'GPM',seasons:['monsoon','pre_monsoon'],dir:+1,w:.55,
     law:'Budyko Framework (afternoon convective trigger)',
     why:'Per Budyko Framework, high afternoon soil moisture maximises the ET fraction of the energy balance, pumping water vapour into the afternoon boundary layer when convective instability is at its daily peak. This afternoon moisture flux is especially effective at triggering convective storms — positive soil-moisture–rainfall feedback.',
     notes:{monsoon:'Moderate. Afternoon boundary-layer moistening from wet soils can help sustain and intensify monsoon convection.',pre_monsoon:'Moderate. Afternoon is the peak time for pre-monsoon thunderstorms; wet soils provide the moisture trigger.'}},
    {src:'SMAP_PM',tgt:'GPM',seasons:['post_monsoon','winter'],dir:+1,w:.20,
     law:'Budyko Framework (suppressed recycling)',
     why:'Post-monsoon and winter precipitation is dominated by large-scale synoptic systems. The Budyko moisture recycling feedback is suppressed as temperatures drop and ET rates fall. Afternoon soil moisture has minimal leverage on these large-scale rainfall events.',
     notes:{post_monsoon:'Very weak. Synoptic circulation dominates; local afternoon ET recycling is minimal.',winter:'Very weak. Near-zero ET in winter means afternoon soil moisture adds negligible water vapour to the atmosphere.'}},
    // ── SMAP_PM → SMAP_AM ───────────────────────────────────
    {src:'SMAP_PM',tgt:'SMAP_AM',seasons:['monsoon','pre_monsoon','post_monsoon','winter'],dir:+1,w:.75,
     law:"Darcy's Law (overnight redistribution)",
     why:"Darcy's Law governs overnight soil water redistribution and deep drainage. Afternoon soil moisture (SMAP_PM) sets the hydraulic gradient that drives overnight capillary and gravity drainage. At monthly scale, higher SMAP_PM reliably predicts higher SMAP_AM the following morning.",
     notes:{monsoon:'Strong. Active overnight root uptake and gravity drainage still leave morning soil moisture tightly correlated with afternoon state.',pre_monsoon:"Moderate. High overnight ET rates in warm pre-monsoon nights can partially decouple SMAP_PM from next morning's SMAP_AM.",post_monsoon:"Strong. Low overnight ET means SMAP_AM closely tracks the previous afternoon's SMAP_PM.",winter:'Strong. Near-zero overnight ET means SMAP_AM \u2248 SMAP_PM; overnight redistribution changes moisture very little.'}}
  ];

  const SEASON_CTX={
    monsoon:{label:'Monsoon (Jun–Sep)',emoji:'🌧️',color:'#35C9D0',
     summary:'Peak rainfall season. Vegetation is actively growing — NDVI is at its annual high. Water-driven links (rain→greenness, rain→cooling) are at maximum strength.'},
    pre_monsoon:{label:'Pre-monsoon (Mar–May)',emoji:'🔥',color:'#EF6461',
     summary:'Hot and dry. Vegetation is under heat and water stress — NDVI near its annual low. Heat-stress links are strongest here. Even moderate rainfall brings a strong cooling and greenness response.'},
    post_monsoon:{label:'Post-monsoon (Oct–Nov)',emoji:'🍂',color:'#E9A34B',
     summary:'Transition season. Soils still have residual moisture; vegetation starts senescing. Temperature is falling. The story shifts from water-control to temperature-control of vegetation.'},
    winter:{label:'Winter (Dec–Feb)',emoji:'❄️',color:'#6C8EE6',
     summary:'Cold and dry. Vegetation is dormant. Temperature is the primary control on greenness. Water-driven links (rain→greenness) are very weak. Western disturbance snowfall affects high-altitude albedo.'}
  };

  function getSeason(month){
    if(month>=6&&month<=9)return'monsoon';
    if(month>=10&&month<=11)return'post_monsoon';
    if(month===12||month<=2)return'winter';
    return'pre_monsoon';
  }

  function renderPhysicsCheck(src,tgt,sourceMonth,shockZ,modelShiftZ){
    const season=getSeason(sourceMonth);
    const ctx=SEASON_CTX[season];
    const srcDir=shockZ>=0?+1:-1;
    const matching=PHYS_RULES.filter(r=>r.src===src&&r.tgt===tgt&&r.seasons.includes(season));

    // Season banner
    const banner=`<div style="background:rgba(15,26,46,0.6);border-left:4px solid ${ctx.color};border-radius:6px;padding:10px 14px;margin:14px 0 10px"><span style="font-size:1rem">${ctx.emoji}</span> <strong style="color:${ctx.color}">${esc(ctx.label)}</strong><div style="font-size:0.76rem;color:#AAB8CC;margin-top:4px">${esc(ctx.summary)}</div></div>`;

    if(!matching.length){
      return banner+`<div style="background:rgba(15,26,46,0.5);border:1px solid #293846;border-radius:8px;padding:12px 14px;margin-bottom:12px"><span style="font-size:0.72rem;color:#6B7B91;letter-spacing:.06em">PHYSICS VERDICT</span><div style="color:#6B7B91;margin-top:4px;font-size:0.82rem">No physics rule registered for <strong>${esc(src)} → ${esc(tgt)}</strong> in ${esc(ctx.label)}. The model output may still be valid — it cannot be cross-checked here.</div></div>`;
    }

    const primary=matching.reduce((a,b)=>b.w>a.w?b:a);
    const avgW=matching.reduce((s,r)=>s+r.w,0)/matching.length;
    const physExpected=primary.dir*srcDir;
    const modelDir=modelShiftZ>0.005?+1:modelShiftZ<-0.005?-1:0;

    let alignment,label,color,caveat;
    if(modelDir===0){
      alignment='neutral';label='Near-zero shift — inconclusive 🔵';color='#35C9D0';
      caveat=`The model output is near zero. The physics strength for this season is ${Math.round(avgW*100)}%, which may simply be low enough that the VAR finds no detectable signal.`;
    } else if(modelDir===physExpected){
      if(avgW>=.75){label='High confidence ✅';color='#31C48D';}
      else if(avgW>=.50){label='Moderate confidence 🟡';color='#F5D842';}
      else{label='Low confidence ⚠️';color='#E9A34B';}
      alignment='aligned';
      caveat=`The model's direction matches '${primary.law}'. This does not prove causation — it means the response is consistent with a known physical mechanism for this season.`;
    } else {
      alignment='misaligned';label='Physics mismatch ❌';color='#EF6461';
      caveat=`The model predicts the target moves opposite to what '${primary.law}' would suggest for ${ctx.label}. Possible reasons: another signal in the VAR is dominating, the 10-year regional average smooths out the mechanism, or the lag depth does not match the physical timescale. Treat this result with caution.`;
    }

    const physDirText=physExpected===+1?'↑ should rise':physExpected===-1?'↓ should fall':'—';
    const modelDirText=modelDir===+1?'↑ rose':modelDir===-1?'↓ fell':'→ near zero';
    const seasonNote=primary.notes?.[season]||'';

    const rulesHtml=matching.length>1?`<details style="margin-top:10px"><summary style="font-size:0.75rem;color:#AAB8CC;cursor:pointer">All matching rules (${matching.length})</summary>${matching.map(r=>{const rDir=r.dir*srcDir,rAlign=modelDir===rDir&&modelDir!==0?'✅':modelDir===0?'🔵':'❌';return `<div style="padding:8px 0;border-top:1px solid rgba(107,123,145,0.3);font-size:0.75rem;color:#AAB8CC"><strong>${rAlign} ${esc(r.law)}</strong> — ${Math.round(r.w*100)}% strength<br><span style="color:#6B7B91">${esc(r.explanation||r.why)}</span>${r.notes?.[season]?`<br><em style="color:#6B7B91">${esc(r.notes[season])}</em>`:''}</div>`;}).join('')}</details>`:'';

    return banner+`<div style="background:rgba(15,26,46,0.6);border:1.5px solid ${color};border-radius:10px;padding:14px 16px;margin-bottom:12px"><div style="font-size:0.68rem;color:#6B7B91;letter-spacing:.06em;margin-bottom:6px">🧪 PHYSICS CONFIDENCE CHECK</div><div style="display:grid;grid-template-columns:1fr 1.6fr;gap:14px;align-items:start"><div><div style="font-size:1.05rem;font-weight:800;color:${color}">${label}</div><div style="font-size:0.75rem;color:#6B7B91;margin-top:6px">Law: <strong style="color:#AAB8CC">${esc(primary.law)}</strong></div><div style="font-size:0.75rem;color:#6B7B91;margin-top:4px">Physics strength: <strong style="color:#F1F5FC">${Math.round(avgW*100)}%</strong></div><div style="font-size:0.75rem;color:#AAB8CC;margin-top:8px;line-height:1.8">Physics expects: <strong>${physDirText}</strong><br>Model output: <strong>${modelDirText}</strong> (${modelShiftZ>=0?'+':''}${modelShiftZ.toFixed(3)} SD)</div></div><div><div style="background:rgba(15,26,46,0.5);border-radius:7px;padding:11px 13px;font-size:0.78rem;color:#D3DCE8">${esc(primary.why)}${seasonNote?`<div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(107,123,145,0.3);font-size:0.74rem;color:#AAB8CC"><strong>This season:</strong> ${esc(seasonNote)}</div>`:''}</div><div style="margin-top:8px;padding:9px 12px;border-left:3px solid ${alignment==='misaligned'?'#EF6461':'#6B7B91'};border-radius:4px;font-size:0.73rem;color:#AAB8CC">${esc(caveat)}</div>${rulesHtml}</div></div></div>`;
  }
  function renderGranger(lag){const keys=DATA.dynamics.keys,links=DATA.dynamics.models[String(lag)].links,lookup=new Map(links.map(x=>[`${x.source}|${x.target}`,x])),good=links.filter(x=>x.q_value<=.10);$('predict-granger-table').innerHTML=`<table class="pred-table"><thead><tr><th>Earlier signal ↓ / Target →</th>${keys.map(k=>`<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${keys.map((s,i)=>`<tr><th>${esc(s)}</th>${keys.map((t,j)=>{if(i===j)return '<td>—</td>';const row=lookup.get(`${s}|${t}`);return `<td title="Adjusted q ${row?.q_value?.toPrecision(3)||'—'}" class="${row?.q_value<=.1?'pred-positive':''}">${row?row.q_value.toFixed(2)+(row.q_value<=.1?' ✓':''):'—'}</td>`;}).join('')}</tr>`).join('')}</tbody></table>`;$('predict-granger-summary').innerHTML=`<h3>Exploratory evidence guide</h3><h2>${good.length} / ${links.length} links pass q ≤ 0.10</h2>${good.length?`<ul>${good.slice(0,6).map(x=>`<li><b>${esc(META[x.source].label)} → ${esc(META[x.target].label)}</b><br>Adjusted q = ${x.q_value.toPrecision(3)}</li>`).join('')}</ul>`:'<p>No directed pair passed q ≤ 0.10 after correction. The scenario tool can still explore model responses, but the record gives limited evidence for a specific lead link.'}<p class="pred-muted">Conditional Granger screen with Benjamini–Hochberg correction. Links describe predictive lead-lag evidence, not physical causation.</p>`;}
  function makeScenarioContext(){const dyn=DATA.dynamics,lag=Number($('predict-lag').value),source=$('predict-source').value,target=$('predict-target').value,shock=Number($('predict-shock').value),lead=Number($('predict-lead').value)||1,h=Number($('predict-horizon').value),keys=dyn.keys,si=keys.indexOf(source),ti=keys.indexOf(target),dates=currentForecasts().find(x=>x[0]===target)[1].forecastDates.slice(0,h),base=varForecastVAR(lag,h),scenario=varForecastVAR(lag,h,{index:si,z:shock}),mean=k=>Number(dyn.seasonalMeans[Number(dates[0].slice(5,7))]?.[k]||0),scale=k=>Number(dyn.scales[k]||1),targetMean=i=>Number(dyn.seasonalMeans[Number(dates[i].slice(5,7))]?.[target]||0),baseline=base.map((r,i)=>targetMean(i)+r[ti]*scale(target)),changed=scenario.map((r,i)=>targetMean(i)+r[ti]*scale(target)),ev=DATA.dynamics.models[String(lag)].links.find(x=>x.source===source&&x.target===target),sat={LST:'NASA MODIS land-surface temperature',NDVI:'NASA MODIS vegetation greenness (NDVI)',SMAP_AM:'NASA SMAP morning soil moisture',SMAP_PM:'NASA SMAP evening soil moisture',GPM:'NASA GPM precipitation'};return {source_signal:META[source].label,target_signal:META[target].label,source_satellite_product:sat[source],target_satellite_product:sat[target],region:'Uttarakhand, India',historical_record_ends:'September 2025',source_month:fullMonth(dates[0]),target_month:fullMonth(dates[lead-1]),source_usual_seasonal_value:mean(source),source_scenario_value:mean(source)+shock*scale(source),source_unit:META[source].unit,source_departure_from_usual_sd:shock,target_baseline_value:baseline[lead-1],target_scenario_value:changed[lead-1],target_scenario_minus_baseline:changed[lead-1]-baseline[lead-1],target_unit:META[target].unit,response_after_months:lead,lag_depth_months:lag,complete_months_used:dyn.zHistory.length,granger_evidence_for_this_direction:ev?{adjusted_q_value:ev.q_value,passes_q_0_10_guide:ev.q_value<=.1}:null,target_baseline_path:baseline.slice(0,lead),target_scenario_path:changed.slice(0,lead),forecast_months:dates.slice(0,lead).map(fullMonth)};}
  async function explainScenario(){const requestVersion=aiVersion,button=$('predict-ai-explain'),out=$('predict-ai-explanation'),context=makeScenarioContext();button.disabled=true;out.textContent='Llama is interpreting the selected scenario…';try{const prompt=`Explain this what-if scenario to a general audience in very clear, easy English. Sound natural and helpful, not like a scientific report.\n\nGive a useful explanation, not just a restatement of the numbers. In 3 short sections, explain:\n1. What the NASA data and model say: name the satellite products, separate observed history through ${context.historical_record_ends} from later modelled values, and compare the target estimate with its baseline. Say whether the difference is small or meaningful.\n2. Why it could happen: give one or two scientifically plausible Earth-science mechanisms for Uttarakhand, clearly marked as possibilities that this model did not test or prove.\n3. What to watch or do: one realistic conditional effect and proportionate practical precaution. For small or uncertain change, recommend monitoring rather than alarm or costly action.\n\nUse simple words and short sentences. Briefly state the strength of historical lead-link evidence from the adjusted q value. Never say the source caused the target. State once that this is a model scenario, not a guaranteed outcome. Keep the answer under 140 words. Do not add intro fluff. Dates after the data record ends are model dates, not a current forecast.\n\nScenario results (JSON):\n${JSON.stringify(context,null,2)}`;const res=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Authorization':'Bearer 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','Content-Type':'application/json'},body:JSON.stringify({model:'meta-llama/llama-3.3-70b-instruct',messages:[{role:'system',content:'Use plain, easy English. Give plausible scientific reasoning when asked, but clearly separate general possibilities from findings actually measured by the model. Keep advice proportionate.'},{role:'user',content:prompt}],max_tokens:500,temperature:.15})}),body=await res.json();if(!res.ok)throw new Error(body?.error?.message||`OpenRouter request failed (${res.status})`);const answer=body?.choices?.[0]?.message?.content?.trim();if(!answer)throw new Error('Llama returned an empty explanation.');if(requestVersion===aiVersion)out.textContent=answer;}catch(err){if(requestVersion===aiVersion)out.textContent=`AI explanation unavailable: ${err.message}. If the browser reports a CORS or network error, open the page through an HTTP origin.`;}finally{if(requestVersion===aiVersion)button.disabled=false;}}
  function pointInRing(lon,lat,ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const xi=ring[i][0],yi=ring[i][1],xj=ring[j][0],yj=ring[j][1];if(((yi>lat)!==(yj>lat))&&(lon<(xj-xi)*(lat-yi)/(yj-yi+1e-20)+xi))inside=!inside;}return inside;}
  function districtAt(lon,lat){for(const f of DISTRICT_DATA.geo.features){const g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;if(polys.some(poly=>pointInRing(lon,lat,poly[0])))return f.properties.district_name;}return 'Outside mapped districts';}
  function colorRamp(value,min=0,max=100){const t=Math.max(0,Math.min(1,(value-min)/(max-min||1))),stops=[[42,72,82],[80,137,132],[183,154,98],[190,105,97]],q=t<.4?t/.4:t<.75?(t-.4)/.35:(t-.75)/.25,i=t<.4?0:t<.75?1:2,a=stops[i],b=stops[i+1];return `rgb(${Math.round(a[0]+(b[0]-a[0])*q)},${Math.round(a[1]+(b[1]-a[1])*q)},${Math.round(a[2]+(b[2]-a[2])*q)})`;}
  function drawDistrictMap(id,scores,kind='watch'){
    const ready=prepCanvas($(id));if(!ready)return;const {ctx,w,h}=ready;ctx.clearRect(0,0,w,h);ctx.fillStyle='#0b121a';ctx.fillRect(0,0,w,h);
    const pad=20,lon0=77.6,lon1=81.5,lat0=28.4,lat1=31.8,px=lon=>pad+(lon-lon0)/(lon1-lon0)*(w-2*pad),py=lat=>pad+(lat1-lat)/(lat1-lat0)*(h-2*pad),vals=Object.values(scores).map(Number).filter(Number.isFinite),vmin=kind==='watch'?0:Math.min(...vals),vmax=kind==='watch'?100:Math.max(...vals);
    for(const f of DISTRICT_DATA.geo.features){const name=f.properties.district_name,val=scores[name],g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;ctx.fillStyle=finite(val)?colorRamp(Number(val),vmin,vmax):'#25323b';ctx.strokeStyle='rgba(224,231,234,.7)';ctx.lineWidth=1;for(const poly of polys){ctx.beginPath();poly.forEach((ring,ri)=>ring.forEach((p,i)=>i?ctx.lineTo(px(p[0]),py(p[1])):ctx.moveTo(px(p[0]),py(p[1]))));ctx.closePath();ctx.fill();ctx.stroke();}}
    ctx.fillStyle='#9eabb3';ctx.font='10px Urbanist';ctx.fillText(kind==='watch'?'Monitoring priority index':'Forecast signal by district',12,h-8);
  }
  function renderWatch(runs,h){const dyn=DATA.dynamics,base=varForecastVAR(Number($('predict-lag').value)||3,h),keys=dyn.keys,months=runs[0][1].forecastDates.slice(0,h),components=[];for(let i=0;i<h;i++){const z=Object.fromEntries(keys.map((k,j)=>[k,base[i][j]])),soil=['SMAP_AM','SMAP_PM'].filter(k=>k in z).reduce((s,k)=>s+z[k],0)/Math.max(1,['SMAP_AM','SMAP_PM'].filter(k=>k in z).length),p=x=>Math.max(0,Math.min(100,x/2.5*100)),fire=.30*p(z.LST||0)+.30*p(-(z.NDVI||0))+.25*p(-soil)+.15*p(-(z.GPM||0)),wet=.45*p(z.GPM||0)+.35*p(soil)+.20*p(-(z.NDVI||0));components.push({month:months[i],fire,wet,score:(fire+wet)/2,type:fire>=wet?'Warm/dry vegetation-stress setup':'Wet-ground / runoff-like setup'});}const peak=components.reduce((a,b)=>b.score>a.score?b:a,components[0]),hist=DISTRICT_DATA.exposureRank,names=DISTRICT_DATA.geo.features.map(f=>f.properties.district_name),values=names.map(n=>({name:n,history:Number(hist[n]),score:.70*peak.score+.30*Number(hist[n]??50)})).sort((a,b)=>b.score-a.score);$('predict-watch-summary').innerHTML=`<p>Regional setup peaks in <b>${monthLabel(peak.month)}</b>: ${esc(peak.type)} · <b>${peak.score.toFixed(1)}/100</b>. District index = 70% shared forecast setup + 30% relative historical anomaly-exposure rank.</p>`;drawLineChart('predict-watch-chart',{dates:months,series:[{values:components.map(x=>x.fire),color:'#c87979',width:2.5,markers:true},{values:components.map(x=>x.wet),color:'#8499b2',width:2.5,markers:true}],ylabel:'Environmental setup index (0–100)',rangeOverride:[0,100]});drawDistrictMap('predict-district-map',Object.fromEntries(values.map(x=>[x.name,x.score])));$('predict-watch-ranking').innerHTML=`<div class="pred-ranking">${values.map((x,i)=>`<div class="pred-rank-row"><span>${i+1}</span><div>${esc(x.name)}<div class="pred-rank-bar"><i style="width:${Math.max(2,x.score)}%"></i></div></div><strong>${x.score.toFixed(1)}</strong></div>`).join('')}</div>`;if(!$('predict-watch-district').options.length)fillSelect($('predict-watch-district'),names.sort());$('predict-watch-explain').onclick=()=>{const d=values.find(x=>x.name===$('predict-watch-district').value)||values[0];$('predict-watch-explanation').innerHTML=`<p><b>${esc(d.name)} · ${d.score.toFixed(1)}/100.</b> This monitoring-priority index combines the shared regional forecast setup (${peak.score.toFixed(1)}/100, 70%) with the district’s historical anomaly-exposure percentile (${Number(d.history??50).toFixed(1)}, 30%). It ranks places for review; it is not a probability or official warning.</p>`;};renderDistrictCategory();}
  function renderDistrictCategory(){const category=$('predict-district-category').value,dateIndex=Number($('predict-district-month').selectedIndex)||0;const rows=[];for(const [district,vars] of Object.entries(DISTRICT_DATA.forecasts)){const v=vars[category]?.[dateIndex];if(!v)continue;let focus=category==='LST'?Number(v.value):category==='GPM'?Math.abs(Number(v.anomalyZ)):-Number(v.anomalyZ);rows.push({district,...v,focus});}rows.sort((a,b)=>b.focus-a.focus);const scores=Object.fromEntries(rows.map(x=>[x.district,x.focus]));drawDistrictMap('predict-category-map',scores,'category');$('predict-category-title').textContent=`${META[category]?.label||category} · ${monthLabel(rows[0]?.date||'2025-10')}`;$('predict-category-ranking').innerHTML=`<div class="pred-ranking">${rows.map((r,i)=>`<div class="pred-rank-row"><span>${i+1}</span><div>${esc(r.district)}<div class="pred-rank-bar"><i style="width:${Math.max(2,Math.min(100,(r.focus-Math.min(...rows.map(x=>x.focus)))/(Math.max(...rows.map(x=>x.focus))-Math.min(...rows.map(x=>x.focus))||1)*100))}%"></i></div></div><strong>${r.focus.toFixed(2)}</strong></div>`).join('')}</div>`;$('predict-category-note').textContent=`${rows.length} of 13 districts have enough valid historical observations for a separate model. Values after September 2025 are exploratory model estimates, not official warnings.`;drawDistrictMap('predict-category-map',scores,'category');}
  function hotspotRows(mode,month,key,direction,threshold,recurrence){
    const col=`${key}_robust_z`,aggregate=new Map();
    for(const e of DISTRICT_DATA.events){if(mode==='single'&&String(e.month).slice(0,7)!==month)continue;const z=Number(e[col]);if(!Number.isFinite(z)||(direction==='POSITIVE'?z<threshold:z>-threshold))continue;const id=`${e.row}:${e.column}`;let a=aggregate.get(id);if(!a){a={row:e.row,column:e.column,months:new Set(),zs:[],x:0,y:0,lon:0,lat:0,n:0};aggregate.set(id,a);}a.months.add(String(e.month).slice(0,7));a.zs.push(z);a.x+=Number(e.x_epsg6933);a.y+=Number(e.y_epsg6933);a.lon+=Number(e.lon);a.lat+=Number(e.lat);a.n++;}
    const points=[...aggregate.values()].filter(p=>mode==='single'||p.months.size>=recurrence).map(p=>({...p,x:p.x/p.n,y:p.y/p.n,lon:p.lon/p.n,lat:p.lat/p.n,z:p.zs.reduce((a,b)=>a+b,0)/p.zs.length,absMax:Math.max(...p.zs.map(Math.abs)),monthCount:p.months.size}));if(!points.length)return[];
    const eps=Number($('predict-hotspot-eps').value)*1000,minN=Number($('predict-hotspot-min').value),bucket=p=>[Math.floor(p.x/eps),Math.floor(p.y/eps)],buckets=new Map();
    points.forEach((p,i)=>{const [bx,by]=bucket(p),k=`${bx},${by}`;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(i);});
    const labels=new Int32Array(points.length).fill(-1),visited=new Uint8Array(points.length);let cid=0;
    const neighbors=i=>{const [bx,by]=bucket(points[i]),out=[],p=points[i];for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(const j of buckets.get(`${bx+dx},${by+dy}`)||[]){const q=points[j];if((p.x-q.x)**2+(p.y-q.y)**2<=eps**2)out.push(j);}return out;};
    for(let i=0;i<points.length;i++){if(visited[i])continue;visited[i]=1;const near=neighbors(i);if(near.length<minN)continue;labels[i]=cid;const queue=near.filter(j=>j!==i),queued=new Set(queue);for(let q=0;q<queue.length;q++){const j=queue[q];if(!visited[j]){visited[j]=1;const other=neighbors(j);if(other.length>=minN)for(const a of other)if(!queued.has(a)){queue.push(a);queued.add(a);}}if(labels[j]<0)labels[j]=cid;}cid++;}
    const grouped=Array.from({length:cid},()=>[]);labels.forEach((id,i)=>{if(id>=0)grouped[id].push(points[i]);});return grouped.filter(g=>g.length).map((members,id)=>{const lon=members.reduce((s,p)=>s+p.lon,0)/members.length,lat=members.reduce((s,p)=>s+p.lat,0)/members.length,x=members.reduce((s,p)=>s+p.x,0)/members.length,y=members.reduce((s,p)=>s+p.y,0)/members.length,monthCount=members.reduce((s,p)=>s+p.monthCount,0);return {id:`H${String(id+1).padStart(2,'0')}`,district:districtAt(lon,lat),pixel_count:members.length,months:monthCount,mean_months:monthCount/members.length,mean_z:members.reduce((s,p)=>s+p.z,0)/members.length,max_z:Math.max(...members.map(p=>p.absMax)),area:members.length*81.145,lon,lat,x,y,members};}).sort((a,b)=>b.pixel_count-a.pixel_count);
  }
  function renderHotspots(){const mode=$('predict-hotspot-mode').value,month=$('predict-hotspot-month').value,key=$('predict-hotspot-variable').value,direction=$('predict-hotspot-direction').value,threshold=Number($('predict-hotspot-threshold').value),recurrence=Number($('predict-hotspot-recurrence').value);$('predict-hotspot-month-label').style.display=mode==='single'?'grid':'none';$('predict-hotspot-recurrence-label').style.display=mode==='single'?'none':'grid';$('predict-hotspot-threshold-value').textContent=`${threshold.toFixed(1)}σ`;$('predict-hotspot-eps-value').textContent=`${$('predict-hotspot-eps').value} km`;$('predict-hotspot-min-value').textContent=$('predict-hotspot-min').value;$('predict-hotspot-recurrence-value').textContent=`${recurrence} months`;
    const clusters=hotspotRows(mode,month,key,direction,threshold,recurrence);const total=clusters.reduce((s,c)=>s+c.pixel_count,0),largest=clusters[0];$('predict-hotspot-metrics').innerHTML=[['Clusters',clusters.length],['Cells in clusters',total.toLocaleString()],['Largest cluster',largest?`${largest.pixel_count} cells`:'—'],['Largest footprint',largest?`${largest.area.toLocaleString()} km²`:'—']].map(([l,v])=>`<div class="pred-metric"><small>${l}</small><strong>${v}</strong></div>`).join('');drawHotspotMap(clusters);$('predict-hotspot-table').innerHTML=clusters.length?`<table class="pred-table"><thead><tr><th>Hotspot</th><th>Centroid district</th><th>Grid cells</th><th>Pixel-month flags</th><th>Mean anomaly (σ)</th><th>Strongest (σ)</th><th>Approx. area</th></tr></thead><tbody>${clusters.slice(0,40).map(c=>`<tr><td>${c.id}</td><td>${esc(c.district)}</td><td>${c.pixel_count}</td><td>${c.months}</td><td>${c.mean_z.toFixed(2)}</td><td>${c.max_z.toFixed(2)}</td><td>${c.area.toLocaleString()} km²</td></tr>`).join('')}</tbody></table>`:'<p class="pred-copy">No clusters meet these settings. Try a lower anomaly threshold, wider neighbourhood or fewer nearby cells.</p>';}
  function drawHotspotMap(clusters){
    const ready=prepCanvas($('predict-hotspot-map'));if(!ready)return;
    const {ctx,w,h}=ready;ctx.fillStyle='#0b121a';ctx.fillRect(0,0,w,h);
    // Draw the districts and the MODIS/EASE grid in the same EPSG:6933
    // equal-area coordinates. This keeps native 9 km pixels square instead
    // of stretching them into arbitrary lon/lat rectangles.
    const R=6378137,cos30=Math.cos(Math.PI/6),project=(lon,lat)=>[R*cos30*lon*Math.PI/180,R*Math.sin(lat*Math.PI/180)/cos30];
    const features=DISTRICT_DATA.geo.features,all=[];
    for(const f of features){const g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;for(const poly of polys)for(const pt of poly[0])all.push(project(pt[0],pt[1]));}
    const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),pad=34,b={l:Math.min(...xs),r:Math.max(...xs),b:Math.min(...ys),t:Math.max(...ys)};
    const scale=Math.min((w-2*pad)/(b.r-b.l),(h-2*pad)/(b.t-b.b)),ox=(w-(b.r-b.l)*scale)/2,oy=(h-(b.t-b.b)*scale)/2;
    const px=x=>ox+(x-b.l)*scale,py=y=>h-oy-(y-b.b)*scale;
    for(const f of features){const g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;ctx.fillStyle='#16232c';ctx.strokeStyle='rgba(179,190,198,.45)';ctx.lineWidth=.7;for(const poly of polys){ctx.beginPath();poly[0].forEach((pt,i)=>{const q=project(pt[0],pt[1]);i?ctx.lineTo(px(q[0]),py(q[1])):ctx.moveTo(px(q[0]),py(q[1]));});ctx.closePath();ctx.fill();ctx.stroke();}}
    const cell=9008.6*scale;
    clusters.forEach((c,i)=>{const col=`hsl(${(i*47+8)%360} 50% 63%)`;c.members.forEach(p=>{ctx.fillStyle=col;ctx.globalAlpha=.56;ctx.fillRect(px(p.x)-cell/2,py(p.y)-cell/2,cell,cell);});ctx.globalAlpha=1;ctx.strokeStyle='#f0f3f3';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(px(c.x),py(c.y),Math.min(9,3+Math.sqrt(c.pixel_count)),0,Math.PI*2);ctx.stroke();});
    ctx.fillStyle='#81909b';ctx.font='10px Urbanist';ctx.fillText(`${clusters.length} clusters · native 9 km satellite grid cells`,10,h-9);
  }
  function renderMini(runs,h){$('predict-mini-grid').innerHTML=runs.map(([key,m])=>`<article class="pred-mini"><h3>${esc(m.emoji)} ${esc(m.label)}</h3><canvas id="pred-mini-${key}"></canvas></article>`).join('');runs.forEach(([key,m])=>{const r=m,dates=[...m.dates.slice(-24),...r.forecastDates.slice(0,h)],values=[...m.values.slice(-24),...Array(h).fill(null)],pred=[...Array(23).fill(null),m.values.at(-1),...r.point.slice(0,h)];drawLineChart(`pred-mini-${key}`,{dates,series:[{values,color:COLORS[key],width:1.6},{values:pred,color:COLORS[key],width:2,dash:true,markers:true}],bands:[{start:24,lower:r.lower95.slice(0,h),upper:r.upper95.slice(0,h),fill:`${COLORS[key]}22`}]});});}
  function renderCV(){}
  function drawGroupedCoverage(){}
  function renderBrief(){}
  function renderAll(){if(!DATA.forecastRuns)return;const h=Number($('predict-horizon').value),runs=currentForecasts();$('predict-data-note').textContent=`NASA satellite record: April 2015 – September 2025 · ${DATA.months.length} monthly records`;$('predict-lead').innerHTML=Array.from({length:h},(_,i)=>`<option value="${i+1}" ${i+1===Math.min(2,h)?'selected':''}>${i+1} month${i?'s':''}</option>`).join('');renderHeadlines(runs,h);renderForecast(runs,h);const risk=renderRisk(runs,h);renderEcho(runs,h);renderLag(runs,h);renderWatch(runs,h);renderHotspots();renderMini(runs,h);}
  function limitDistrictMonths(h){const el=$('predict-district-month'),dates=DATA.forecastRuns['6'].LST.forecastDates.slice(0,h),old=el.value;fillSelect(el,dates,monthLabel);if(dates.includes(old))el.value=old;}
  function init(){
    if(!$('predict-horizon'))return;
    renderLagControls();limitDistrictMonths(6);
    $('predict-horizon').addEventListener('change',()=>{limitDistrictMonths(Number($('predict-horizon').value));renderAll();});
    
    $('predict-variable').addEventListener('change',()=>{const h=Number($('predict-horizon').value);renderForecast(currentForecasts(),h);renderEcho(currentForecasts(),h);});
    $('predict-lag').addEventListener('change',()=>{const h=Number($('predict-horizon').value);renderLag(currentForecasts(),h);renderWatch(currentForecasts(),h);});
    $('predict-source').addEventListener('change',()=>{fillTargets();renderLag(currentForecasts(),Number($('predict-horizon').value));});
    ['predict-target','predict-lead','predict-shock'].forEach(id=>$(id).addEventListener('input',()=>renderLag(currentForecasts(),Number($('predict-horizon').value))));
    $('predict-target').addEventListener('change',()=>renderLag(currentForecasts(),Number($('predict-horizon').value)));
    $('predict-district-category').addEventListener('change',renderDistrictCategory);$('predict-district-month').addEventListener('change',renderDistrictCategory);
    let hotspotTimer=0;['predict-hotspot-mode','predict-hotspot-variable','predict-hotspot-direction','predict-hotspot-threshold','predict-hotspot-eps','predict-hotspot-min','predict-hotspot-month','predict-hotspot-recurrence'].forEach(id=>$(id).addEventListener('input',()=>{clearTimeout(hotspotTimer);hotspotTimer=setTimeout(renderHotspots,100);}));
    $('predict-hotspot-month').addEventListener('change',renderHotspots);
    renderAll();window.renderPredictivePage=()=>renderAll();
    // If Forecasts page is not currently active on load, the canvases have 0
    // width (display:none). Re-render once the page is first opened.
    if(!document.getElementById('page-predict')?.classList.contains('active')){
      window._predictNeedsFirstRender=true;
    }
    let resizeTimer=0;window.addEventListener('resize',()=>{if($('page-predict').classList.contains('active')){clearTimeout(resizeTimer);resizeTimer=setTimeout(renderAll,150);}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
