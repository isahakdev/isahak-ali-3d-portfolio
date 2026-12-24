(function(){
"use strict";
var errBox=document.getElementById('errBox');
window.addEventListener('error',function(e){if(!e.message)return;errBox.style.display='block';errBox.textContent='Something went wrong: '+e.message;});
errBox.addEventListener('click',function(){errBox.style.display='none';});

/* ============================== DATA ============================== */
var PROJECTS=[
 {id:"radar",name:"AI Week Radar",bn:"AI সপ্তাহের রাডার",url:"https://isahakdev.github.io/ai-week-radar/",color:"#0e7c86",
  en:"An interactive dashboard tracking the week's biggest AI updates — filters, comparison table and timeline.",
  bnD:"সপ্তাহের বড় AI আপডেটগুলো ট্র্যাক করা ইন্টারঅ্যাক্টিভ ড্যাশবোর্ড — ফিল্টার, তুলনা টেবিল আর টাইমলাইনসহ।"},
 {id:"travel",name:"Ghure Ashi Travel",bn:"ঘুরে আসি ট্রাভেলস",url:"https://isahakdev.github.io/ghure-ashi-travel/",color:"#e07840",
  en:"A travel website with real destination photos, trip ideas and a warm, inviting design.",
  bnD:"আসল গন্তব্যের ছবি আর ভ্রমণ আইডিয়াসহ উষ্ণ, আকর্ষণীয় ডিজাইনের ট্রাভেল ওয়েবসাইট।"},
 {id:"seed",name:"Seed to Flower",bn:"বীজ থেকে ফুল",url:"https://isahakdev.github.io/sofolotar-pothe/",color:"#4c9a4c",
  en:"“Before success comes, there will be some failures” — a motivational story site about growing through setbacks.",
  bnD:"“সফলতা আসার আগে কিছু ব্যর্থতা থাকবেই” — ব্যর্থতা পেরিয়ে বেড়ে ওঠার অনুপ্রেরণামূলক গল্পের সাইট।"},
 {id:"sonnet",name:"Antigravity × Sonnet Guide",bn:"Antigravity × Sonnet গাইড",url:"https://isahakdev.github.io/antigravity-sonnet-guide/",color:"#6a5acd",
  en:"A practical guide to building websites with Google Antigravity and Claude Sonnet as your coding partner.",
  bnD:"Google Antigravity আর Claude Sonnet-কে কোডিং পার্টনার করে ওয়েবসাইট বানানোর ব্যবহারিক গাইড।"},
 {id:"chatgpt",name:"Antigravity × ChatGPT Guide",bn:"Antigravity × ChatGPT গাইড",url:"https://isahakdev.github.io/antigravity-chatgpt-guide/",color:"#12805c",
  en:"How to pair Antigravity with ChatGPT to plan, build and ship real projects faster.",
  bnD:"Antigravity-এর সঙ্গে ChatGPT জুড়ে দ্রুত আসল প্রজেক্ট পরিকল্পনা, তৈরি আর লাইভ করার উপায়।"},
 {id:"madrasa",name:"Madrasa Admin Panel",bn:"মাদ্রাসা অ্যাডমিন প্যানেল",url:"https://wa.me/8801328613789",color:"#b8860b",
  en:"A premium, phone-first admin panel demo — students, teachers, fees and reports in a clean light interface. (Demo — ask me for a walkthrough.)",
  bnD:"প্রিমিয়াম, ফোন-ফার্স্ট অ্যাডমিন প্যানেল ডেমো — শিক্ষার্থী, শিক্ষক, ফি আর রিপোর্ট পরিষ্কার লাইট ইন্টারফেসে। (ডেমো — দেখতে চাইলে জানান।)"}
];
var SOCIALS=[
 {name:"GitHub",handle:"@isahakdev",url:"https://github.com/isahakdev",color:"#24292f",letter:"GH"},
 {name:"LinkedIn",handle:"md-isahak-ali",url:"https://www.linkedin.com/in/md-isahak-ali",color:"#0a66c2",letter:"in"},
 {name:"WhatsApp",handle:"01328613789",url:"https://wa.me/8801328613789",color:"#25d366",letter:"✆"}
];
var SKILLS=["React","Next.js","TypeScript","AI Agents","Figma","Canva","GitHub","Tailwind"];
var EMAIL="mdisahakali354@gmail.com";
var WHATSAPP="01328613789", WHATSAPP_URL="https://wa.me/8801328613789";

/* ============================== PROJECT LOGOS ============================== */
/* One unique mark per project: radar sweep, travel pin + compass star,
   sprout with flower, orbit-S, chat-bubble orbit-G, madrasa dome + book.
   logoSVG renders them in the DOM (list panel, link chips);
   drawLogo paints the same marks on canvas (3D billboards). */
function shade(hex,amt){
  var n=parseInt(hex.slice(1),16);
  function cl(v){return Math.max(0,Math.min(255,v));}
  return 'rgb('+cl((n>>16)+amt)+','+cl(((n>>8)&255)+amt)+','+cl((n&255)+amt)+')';
}
function logoSVG(id,fg,bg){
  var s='stroke="'+fg+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  var f='fill="'+fg+'"';
  var inner={
    radar:'<g '+s+'><circle cx="24" cy="24" r="17" opacity=".45"/><circle cx="24" cy="24" r="11" opacity=".7"/><circle cx="24" cy="24" r="5"/></g>'
      +'<path d="M24 24 L24 7 A17 17 0 0 1 38.7 15.5 Z" '+f+' opacity=".35"/>'
      +'<path d="M24 24 L38.7 15.5" '+s+'/>'
      +'<circle cx="24" cy="24" r="2.4" '+f+'/><circle cx="32.5" cy="31" r="2.1" '+f+'/><circle cx="15.5" cy="16.5" r="1.7" '+f+'/>',
    travel:'<path d="M24 42.5 C24 42.5 10 29.8 10 18.6 A14 14 0 1 1 38 18.6 C38 29.8 24 42.5 24 42.5 Z" '+s+'/>'
      +'<path d="M24 9.5 L26.4 15.6 L32.5 18 L26.4 20.4 L24 26.5 L21.6 20.4 L15.5 18 L21.6 15.6 Z" '+f+'/>',
    seed:'<path d="M24 43 C24 36 24 29 24 23" '+s+'/>'
      +'<path d="M24 35 C16.5 35 12.5 30.8 12 24.5 C18.5 25 23.2 28.8 24 35 Z" '+f+' opacity=".9"/>'
      +'<path d="M24 30.5 C31.5 30.5 35.5 26.3 36 20 C29.5 20.5 24.8 24.3 24 30.5 Z" '+f+' opacity=".6"/>'
      +'<g '+f+'><circle cx="24" cy="6.8" r="4"/><circle cx="29.6" cy="11" r="4"/><circle cx="27.4" cy="17.2" r="4"/>'
      +'<circle cx="20.6" cy="17.2" r="4"/><circle cx="18.4" cy="11" r="4"/></g>'
      +'<circle cx="24" cy="12.4" r="2.7" fill="'+bg+'"/>',
    sonnet:'<ellipse cx="24" cy="24" rx="18.5" ry="8" transform="rotate(-24 24 24)" '+s+' opacity=".75"/>'
      +'<circle cx="24" cy="24" r="10.5" '+s+'/>'
      +'<text x="24" y="29.8" text-anchor="middle" font-family="Outfit,sans-serif" font-size="15" font-weight="900" '+f+'>S</text>'
      +'<circle cx="40" cy="15.5" r="2.7" '+f+'/>'
      +'<path d="M9 6.5 L10.1 9.9 L13.5 11 L10.1 12.1 L9 15.5 L7.9 12.1 L4.5 11 L7.9 9.9 Z" '+f+'/>',
    chatgpt:'<ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(20 24 24)" '+s+' opacity=".7" stroke-dasharray="4.5 4"/>'
      +'<path d="M20.5 10h12a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-6l-8 7.5V31h-3a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5Z" '+s+'/>'
      +'<text x="24" y="26.8" text-anchor="middle" font-family="Outfit,sans-serif" font-size="15" font-weight="900" '+f+'>G</text>',
    madrasa:'<path d="M24 14.5 V10" '+s+'/><circle cx="24" cy="7.8" r="2" '+f+'/>'
      +'<path d="M13.5 25 a10.5 10.5 0 0 1 21 0" '+s+'/>'
      +'<path d="M5.5 19.5 a3.2 3.2 0 0 1 6.4 0 M36.1 19.5 a3.2 3.2 0 0 1 6.4 0" '+s+'/>'
      +'<path d="M7 19.5 V38 M10.4 19.5 V38 M37.6 19.5 V38 M41 19.5 V38" '+s+'/>'
      +'<path d="M12 25 h24 V38 H12 Z" '+s+'/>'
      +'<path d="M20 38 v-5.5 a4 4 0 0 1 8 0 V38" '+s+'/>'
      +'<path d="M8 43.5 c5-2.6 11-2.6 16 .4 c5-3 11-3 16-.4" '+s+'/>'
  };
  return '<svg viewBox="0 0 48 48" aria-hidden="true">'+(inner[id]||'')+'</svg>';
}
var ICON_LAYERS='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6 43 15.5 24 25 5 15.5Z" fill="#fff"/>'
  +'<path d="M8 24.5 24 32.5 40 24.5M8 32.5 24 40.5 40 32.5" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var ICON_MAIL='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="12" width="36" height="25" rx="4" stroke="#fff" stroke-width="3.2" fill="none"/>'
  +'<path d="M8 15.5 24 28 40 15.5" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function drawLogo(ctx,id,cx,cy,size,fg,bg){
  ctx.save(); ctx.translate(cx,cy);
  var k=size/48; ctx.scale(k,k); ctx.translate(-24,-24);
  ctx.strokeStyle=fg; ctx.fillStyle=fg; ctx.lineWidth=3;
  ctx.lineCap='round'; ctx.lineJoin='round';
  function dot(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
  function poly(pts){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
    for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();ctx.fill();}
  if(id==='radar'){
    [17,11,5].forEach(function(r,i){ctx.globalAlpha=[0.45,0.7,1][i];
      ctx.beginPath();ctx.arc(24,24,r,0,7);ctx.stroke();});
    ctx.globalAlpha=0.35; ctx.beginPath(); ctx.moveTo(24,24); ctx.lineTo(24,7);
    ctx.arc(24,24,17,-Math.PI/2,-Math.PI/6); ctx.closePath(); ctx.fill();
    ctx.globalAlpha=1; ctx.beginPath(); ctx.moveTo(24,24); ctx.lineTo(38.7,15.5); ctx.stroke();
    dot(24,24,2.4); dot(32.5,31,2.1); dot(15.5,16.5,1.7);
  }else if(id==='travel'){
    ctx.beginPath(); ctx.moveTo(24,42.5);
    ctx.bezierCurveTo(24,42.5,10,29.8,10,18.6);
    ctx.arc(24,18.6,14,Math.PI,0);
    ctx.bezierCurveTo(38,29.8,24,42.5,24,42.5); ctx.stroke();
    poly([[24,9.5],[26.4,15.6],[32.5,18],[26.4,20.4],[24,26.5],[21.6,20.4],[15.5,18],[21.6,15.6]]);
  }else if(id==='seed'){
    ctx.beginPath(); ctx.moveTo(24,43); ctx.bezierCurveTo(24,36,24,29,24,23); ctx.stroke();
    ctx.globalAlpha=0.9; ctx.beginPath(); ctx.moveTo(24,35);
    ctx.bezierCurveTo(16.5,35,12.5,30.8,12,24.5);
    ctx.bezierCurveTo(18.5,25,23.2,28.8,24,35); ctx.fill();
    ctx.globalAlpha=0.6; ctx.beginPath(); ctx.moveTo(24,30.5);
    ctx.bezierCurveTo(31.5,30.5,35.5,26.3,36,20);
    ctx.bezierCurveTo(29.5,20.5,24.8,24.3,24,30.5); ctx.fill();
    ctx.globalAlpha=1;
    dot(24,6.8,4); dot(29.6,11,4); dot(27.4,17.2,4); dot(20.6,17.2,4); dot(18.4,11,4);
    ctx.fillStyle=bg; dot(24,12.4,2.7);
  }else if(id==='sonnet'){
    ctx.globalAlpha=0.75; ctx.beginPath();
    ctx.ellipse(24,24,18.5,8,-24*Math.PI/180,0,7); ctx.stroke(); ctx.globalAlpha=1;
    ctx.beginPath(); ctx.arc(24,24,10.5,0,7); ctx.stroke();
    ctx.font='900 15px Outfit,sans-serif'; ctx.textAlign='center';
    ctx.fillText('S',24,29.8);
    dot(40,15.5,2.7);
    poly([[9,6.5],[10.1,9.9],[13.5,11],[10.1,12.1],[9,15.5],[7.9,12.1],[4.5,11],[7.9,9.9]]);
  }else if(id==='chatgpt'){
    ctx.globalAlpha=0.7; ctx.setLineDash([4.5,4]); ctx.beginPath();
    ctx.ellipse(24,24,19,8,20*Math.PI/180,0,7); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha=1;
    ctx.beginPath(); ctx.moveTo(20.5,10); ctx.lineTo(32.5,10);
    ctx.arcTo(37.5,10,37.5,15,5); ctx.lineTo(37.5,26);
    ctx.arcTo(37.5,31,32.5,31,5); ctx.lineTo(26.5,31);
    ctx.lineTo(18.5,38.5); ctx.lineTo(18.5,31); ctx.lineTo(15.5,31);
    ctx.arcTo(10.5,31,10.5,26,5); ctx.lineTo(10.5,15);
    ctx.arcTo(10.5,10,15.5,10,5); ctx.closePath(); ctx.stroke();
    ctx.font='900 15px Outfit,sans-serif'; ctx.textAlign='center';
    ctx.fillText('G',24,26.8);
  }else if(id==='madrasa'){
    ctx.beginPath(); ctx.moveTo(24,14.5); ctx.lineTo(24,10); ctx.stroke();
    dot(24,7.8,2);
    ctx.beginPath(); ctx.arc(24,25,10.5,Math.PI,0); ctx.stroke();
    ctx.beginPath(); ctx.arc(8.7,19.5,3.2,Math.PI,0); ctx.stroke();
    ctx.beginPath(); ctx.arc(39.3,19.5,3.2,Math.PI,0); ctx.stroke();
    ctx.beginPath();
    [7,10.4,37.6,41].forEach(function(x){ctx.moveTo(x,19.5);ctx.lineTo(x,38);});
    ctx.stroke();
    ctx.strokeRect(12,25,24,13);
    ctx.beginPath(); ctx.moveTo(20,38); ctx.lineTo(20,32.5);
    ctx.arc(24,32.5,4,Math.PI,0); ctx.lineTo(28,38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8,43.5);
    ctx.bezierCurveTo(13,40.9,19,40.9,24,43.9);
    ctx.bezierCurveTo(29,40.9,35,40.9,40,43.5); ctx.stroke();
  }
  ctx.restore();
}


/* ============================== BRAND LOGOS ============================== */
/* Proper brand marks drawn as vector paths (DOM SVG + canvas for 3D cubes):
   GitHub octocat, LinkedIn in, WhatsApp bubble+phone. */
var BRAND_PATHS={
  github:'M13.2 5.2 19.4 10.6a17.5 17.5 0 0 1 9.2 0l6.2-5.4c1.4 3.9 1.2 8-.7 11.7A16.8 16.8 0 0 1 38.6 29c0 6.4-4.4 9.7-10.1 10.9V45h-9v-5.1C13.8 38.7 9.4 35.4 9.4 29a16.8 16.8 0 0 1 4.5-12.1C12 13.2 11.8 9.1 13.2 5.2Z',
  linkedin:'M8 19h7.4v24H8Z M11.7 5a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8Z M19.5 43V19h7.1v3.3c1.6-2.7 4.6-4.2 8-4.2 6 0 9.4 4 9.4 10.4V43h-7.4V29.6c0-3.2-1.5-5.1-4.3-5.1s-4.4 1.9-4.4 5.1V43Z',
  whatsapp:'M24 3.5C12.7 3.5 3.5 12.6 3.5 23.8c0 4 1.2 7.9 3.4 11.2L4.2 44.5l9.9-2.6c3 1.7 6.4 2.6 9.9 2.6 11.3 0 20.5-9.1 20.5-20.3S35.3 3.5 24 3.5Z'
};
var WA_PHONE='M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z';
function brandKey(name){
  name=name.toLowerCase();
  if(name.indexOf('github')>-1)return 'github';
  if(name.indexOf('linkedin')>-1)return 'linkedin';
  if(name.indexOf('whatsapp')>-1)return 'whatsapp';
  return 'github';
}
function brandSVG(name,fg,bg){
  var k=brandKey(name), inner='<path d="'+BRAND_PATHS[k]+'" fill="'+fg+'"/>';
  if(k==='github'){
    inner+='<circle cx="18.6" cy="24.5" r="2.15" fill="'+bg+'"/><circle cx="29.4" cy="24.5" r="2.15" fill="'+bg+'"/>'
      +'<path d="M20.5 31.2c2.3 1.5 4.7 1.5 7 0" stroke="'+bg+'" stroke-width="2.1" fill="none" stroke-linecap="round"/>'
      +'<path d="M9.4 32c-3.4.6-5.6-.8-7-3.4" stroke="'+fg+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  if(k==='whatsapp'){
    inner+='<path d="'+WA_PHONE+'" fill="'+bg+'" transform="translate(11.4 10.8) scale(1.06)"/>';
  }
  return '<svg viewBox="0 0 48 48" aria-hidden="true">'+inner+'</svg>';
}
function drawBrand(ctx,name,cx,cy,size,fg,bg){
  var k=brandKey(name);
  ctx.save(); ctx.translate(cx-size/2,cy-size/2); ctx.scale(size/48,size/48);
  ctx.fillStyle=fg;
  ctx.fill(new Path2D(BRAND_PATHS[k]));
  if(k==='github'){
    ctx.fillStyle=bg;
    ctx.beginPath();ctx.arc(18.6,24.5,2.15,0,7);ctx.fill();
    ctx.beginPath();ctx.arc(29.4,24.5,2.15,0,7);ctx.fill();
    ctx.strokeStyle=bg;ctx.lineWidth=2.1;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(20.5,31.2);ctx.quadraticCurveTo(24,33.2,27.5,31.2);ctx.stroke();
    ctx.strokeStyle=fg;ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(9.4,32);ctx.quadraticCurveTo(5.6,32.4,2.4,28.6);ctx.stroke();
  }
  if(k==='whatsapp'){
    ctx.translate(11.4,10.8);ctx.scale(1.06,1.06);
    ctx.fillStyle=bg; ctx.fill(new Path2D(WA_PHONE));
  }
  ctx.restore();
}


/* ============================== SKILL BRAND LOGOS ============================== */
/* Original-style marks: React atom, Next.js N, TypeScript TS, Figma F,
   Canva C, GitHub octocat, Tailwind waves, AI chip/spark. */
function drawSkillLogo(ctx,name,cx,cy,size){
  ctx.save(); ctx.translate(cx,cy);
  var u=size/100; ctx.scale(u,u); ctx.translate(-50,-50);
  ctx.lineCap='round'; ctx.lineJoin='round';
  if(name==='React'){
    ctx.strokeStyle='#61dafb'; ctx.lineWidth=5;
    [0,60,120].forEach(function(deg){
      ctx.save(); ctx.translate(50,50); ctx.rotate(deg*Math.PI/180);
      ctx.beginPath(); ctx.ellipse(0,0,44,17.5,0,0,7); ctx.stroke(); ctx.restore();
    });
    ctx.fillStyle='#61dafb'; ctx.beginPath(); ctx.arc(50,50,8.5,0,7); ctx.fill();
  }else if(name==='Next.js'){
    ctx.fillStyle='#000000'; ctx.beginPath(); ctx.arc(50,50,47,0,7); ctx.fill();
    ctx.strokeStyle='#ffffff'; ctx.lineWidth=7;
    ctx.beginPath(); ctx.moveTo(34,72); ctx.lineTo(34,28); ctx.lineTo(66,72); ctx.lineTo(66,28); ctx.stroke();
    ctx.strokeStyle='#000000'; ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(58,18); ctx.lineTo(82,82); ctx.stroke();
  }else if(name==='TypeScript'){
    ctx.fillStyle='#3178c6'; roundRect(ctx,4,4,92,92,10); ctx.fill();
    ctx.fillStyle='#ffffff'; ctx.font='900 52px Outfit,sans-serif'; ctx.textAlign='right';
    ctx.fillText('TS',90,86);
  }else if(name==='Figma'){
    /* geometric F: red, orange, purple, blue, green segments */
    ctx.fillStyle='#f24e1e'; ctx.beginPath(); ctx.arc(34,22,17,Math.PI/2,Math.PI*1.5); ctx.fill();
    ctx.fillRect(34,5,17,34);
    ctx.fillStyle='#ff7262'; ctx.beginPath(); ctx.arc(68,22,17,Math.PI*1.5,Math.PI/2); ctx.fill();
    ctx.fillStyle='#a259ff'; ctx.beginPath(); ctx.arc(34,56,17,Math.PI/2,Math.PI*1.5); ctx.fill();
    ctx.fillRect(34,39,17,34);
    ctx.fillStyle='#1abcfe'; ctx.beginPath(); ctx.arc(68,56,17,0,7); ctx.fill();
    ctx.fillStyle='#0acf83'; ctx.beginPath();
    ctx.moveTo(34,73); ctx.lineTo(51,73); ctx.lineTo(51,90);
    ctx.arc(34,90,17,0,Math.PI/2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(34,90,17,Math.PI/2,Math.PI); ctx.fill();
    ctx.fillRect(17,73,17,17);
  }else if(name==='Canva'){
    var g=ctx.createLinearGradient(8,92,92,8);
    g.addColorStop(0,'#7d2ae8'); g.addColorStop(0.55,'#00c4cc'); g.addColorStop(1,'#00d2ae');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(50,50,47,0,7); ctx.fill();
    ctx.strokeStyle='#ffffff'; ctx.lineWidth=13;
    ctx.beginPath(); ctx.arc(52,50,27,Math.PI*0.32,Math.PI*1.68); ctx.stroke();
    ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(76,34,7.5,0,7); ctx.fill();
  }else if(name==='GitHub'){
    drawBrand(ctx,'GitHub',50,50,96,'#181717','#ffffff');
  }else if(name==='Tailwind'){
    ctx.fillStyle='#38bdf8';
    function wave(y){
      ctx.beginPath();
      ctx.moveTo(6,y+16);
      ctx.bezierCurveTo(18,y-8,32,y-12,46,y+2);
      ctx.bezierCurveTo(58,y+14,72,y+16,94,y-4);
      ctx.bezierCurveTo(86,y+22,70,y+30,54,y+18);
      ctx.bezierCurveTo(40,y+7,24,y+8,6,y+16);
      ctx.closePath(); ctx.fill();
    }
    wave(18); wave(52);
  }else{ /* AI Agents */
    var g2=ctx.createLinearGradient(10,90,90,10);
    g2.addColorStop(0,'#0e7c86'); g2.addColorStop(1,'#12c2b2');
    ctx.fillStyle=g2; roundRect(ctx,14,14,72,72,18); ctx.fill();
    ctx.strokeStyle='#ffffff'; ctx.lineWidth=5;
    [30,50,70].forEach(function(v){
      ctx.beginPath();ctx.moveTo(v,4);ctx.lineTo(v,14);ctx.stroke();
      ctx.beginPath();ctx.moveTo(v,86);ctx.lineTo(v,96);ctx.stroke();
      ctx.beginPath();ctx.moveTo(4,v);ctx.lineTo(14,v);ctx.stroke();
      ctx.beginPath();ctx.moveTo(86,v);ctx.lineTo(96,v);ctx.stroke();
    });
    ctx.fillStyle='#ffffff';
    ctx.beginPath();
    ctx.moveTo(50,26);ctx.lineTo(56,44);ctx.lineTo(74,50);ctx.lineTo(56,56);
    ctx.lineTo(50,74);ctx.lineTo(44,56);ctx.lineTo(26,50);ctx.lineTo(44,44);
    ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.arc(71,29,4.5,0,7);ctx.fill();
  }
  ctx.restore();
}
function skillPanel(skill,colorHex){
  var tex=canvasTex(512,620,function(ctx,W,H){
    ctx.fillStyle='#ffffff'; roundRect(ctx,6,6,W-12,H-12,46); ctx.fill();
    ctx.fillStyle=colorHex; roundRect(ctx,6,6,W-12,86,46); ctx.fill();
    ctx.fillRect(6,52,W-12,40);
    ctx.strokeStyle='rgba(6,48,58,0.16)'; ctx.lineWidth=5;
    roundRect(ctx,12,12,W-24,H-24,40); ctx.stroke();
    drawSkillLogo(ctx,skill,W/2,300,330);
    ctx.fillStyle='#06303a'; ctx.textAlign='center';
    ctx.font='900 64px Outfit,sans-serif';
    ctx.fillText(skill,W/2,H-62,W-56);
    ctx.fillStyle=colorHex; roundRect(ctx,W/2-52,H-44,104,10,5); ctx.fill();
  });
  var m=new THREE.Mesh(new THREE.PlaneGeometry(4.25,5.15),
    new THREE.MeshStandardMaterial({map:tex,roughness:0.5}));
  m.castShadow=true; return m;
}

var ZONES=[
 {id:"home",x:0,z:52,r:20,icon:"⌂",
  en:{name:"Home",title:"Isahak Ali — Web Developer",text:"I'm Isahak Ali, a web developer and AI builder from Dinajpur, Bangladesh. I build fast, modern websites and AI-powered tools. Reach me on WhatsApp "+WHATSAPP+" or "+EMAIL+". Drive the ring road — or tap Teleport to jump anywhere."},
  bn:{name:"হোম",title:"ইসাহাক আলী — ওয়েব ডেভেলপার",text:"আমি ইসাহাক আলী, দিনাজপুর, বাংলাদেশের একজন ওয়েব ডেভেলপার ও AI বিল্ডার। আমি দ্রুত, আধুনিক ওয়েবসাইট আর AI-চালিত টুল বানাই। WhatsApp "+WHATSAPP+" অথবা "+EMAIL+"-এ যোগাযোগ করুন। রিং রোড ধরে ঘুরুন — অথবা Teleport চেপে সরাসরি যেকোনো জায়গায় যান।"}},
 {id:"projects",x:52,z:0,r:22,icon:"▦",
  en:{name:"Projects",title:"My Projects",text:"Five live websites you can open right now, plus a premium admin-panel demo. Tap a billboard — or a button below — to visit the real site."},
  bn:{name:"প্রজেক্ট",title:"আমার প্রজেক্ট",text:"পাঁচটি লাইভ ওয়েবসাইট এখনই খুলে দেখতে পারবেন, সঙ্গে একটি প্রিমিয়াম অ্যাডমিন প্যানেল ডেমো। আসল সাইট দেখতে বিলবোর্ডে বা নিচের বাটনে চাপ দিন।"}},
 {id:"skills",x:-52,z:0,r:22,icon:"◆",
  en:{name:"Skills",title:"Skills Tower",text:"The tools I build with every day: React, Next.js and TypeScript for the web; AI agents for automation; Figma and Canva for design; GitHub to ship it all live."},
  bn:{name:"স্কিল",title:"স্কিল টাওয়ার",text:"প্রতিদিন যেসব টুল দিয়ে বানাই: ওয়েবের জন্য React, Next.js ও TypeScript; অটোমেশনের জন্য AI এজেন্ট; ডিজাইনের জন্য Figma ও Canva; আর সব লাইভ করতে GitHub।"}},
 {id:"about",x:-37,z:-41,r:21,icon:"☺",
  en:{name:"About",title:"About Me",text:"I started building for the web out of curiosity and never stopped. Now I work with AI models and agents every day — designing, coding and shipping real sites for real people, from travel pages to admin panels. Realistic, grounded, practical: that's how I like to build."},
  bn:{name:"আমার সম্পর্কে",title:"আমার সম্পর্কে",text:"কৌতূহল থেকে ওয়েবের জন্য বানানো শুরু, আর থামিনি। এখন প্রতিদিন AI মডেল ও এজেন্ট নিয়ে কাজ করি — আসল মানুষের জন্য আসল সাইট ডিজাইন, কোড আর লাইভ করি, ট্রাভেল পেজ থেকে অ্যাডমিন প্যানেল পর্যন্ত। বাস্তববাদী ও ব্যবহারিক — এভাবেই বানাতে পছন্দ করি।"}},
 {id:"socials",x:37,z:-41,r:21,icon:"✦",
  en:{name:"Socials",title:"Find Me Online",text:"Code on GitHub, the professional side on LinkedIn, and a direct line on WhatsApp. Tap a cube or a button to open."},
  bn:{name:"সোশ্যাল",title:"অনলাইনে আমাকে পাবেন",text:"GitHub-এ কোড, LinkedIn-এ পেশাদার দিক, আর WhatsApp-এ সরাসরি যোগাযোগ। খুলতে কিউব বা বাটনে চাপ দিন।"}},
 {id:"contact",x:0,z:-56,r:20,icon:"✉",
  en:{name:"Contact",title:"Let's Build Something",text:"Have a project in mind — a website, a dashboard, an AI tool? Email me at "+EMAIL+" or WhatsApp me at "+WHATSAPP+" and tell me about it. I reply to every serious message."},
  bn:{name:"যোগাযোগ",title:"চলুন কিছু বানাই",text:"মাথায় কোনো প্রজেক্ট আছে — ওয়েবসাইট, ড্যাশবোর্ড বা AI টুল? "+EMAIL+"-এ ইমেইল করুন অথবা "+WHATSAPP+" নম্বরে WhatsApp করুন। প্রতিটি গুরুত্বপূর্ণ মেসেজের উত্তর দিই।"}},
 {id:"playground",x:36,z:40,r:22,icon:"⚑",
  en:{name:"Playground",title:"Playground & Circuit",text:"No portfolio talk here — just ramps, cones, glowing launch pads and a mini circuit. Hit a pad at speed, catch some air, and try not to land in the sea."},
  bn:{name:"প্লেগ্রাউন্ড",title:"প্লেগ্রাউন্ড ও সার্কিট",text:"এখানে পোর্টফলিওর কথা নেই — শুধু র‍্যাম্প, কোন, জ্বলজ্বলে লঞ্চ প্যাড আর মিনি সার্কিট। গতিতে প্যাডে উঠুন, হাওয়ায় ভাসুন, আর সাগরে পড়বেন না যেন!"}}
];

var STR={
 en:{role:"Web Developer · AI Builder",loc:"Dinajpur, Bangladesh",map:"Teleport",list:"List",night:"Night",day:"Day",
  achievement:"Achievement unlocked",hint:"W A S D drive · drag to look around · scroll / pinch to zoom · C reset camera · Shift boost · Space jump · tap signs & icons",
  left:"Left",right:"Right",horn:"Horn",reset:"Reset",boost:"Boost",jump:"Jump",brake:"Brake",gas:"Gas",
  mapTitle:"Island Map",mapSub:"Tap a place to teleport there — or close the map and drive.",
  listSub:"Web Developer & AI Builder from Dinajpur, Bangladesh. Everything on the island, in one list:",
  loadDesc:"Welcome to my island — my profile is right in front of you. Drive to explore my projects, skills and story, or tap Teleport to jump anywhere instantly.",resumeDl:"Resume",downloadPdf:"Download PDF",openPdf:"Open PDF",pdfBlank:"Tap the page or use + to zoom in and read. Download PDF saves the real file to your device.",about:"About",selectedProjects:"Selected Projects",contactSocials:"Contact & Socials",resumeAbout:"I build fast, modern websites and AI-powered tools, working with AI models and agents every day — designing, coding and shipping real sites for real people, from travel pages and interactive dashboards to admin panels. My focus: clean design, real content, and experiences that work beautifully on a phone first.",demoAsk:"Demo — ask me for a walkthrough",waOnline:"online",waType:"Type a message…",waMsg1:"Hi Isahak, can you build a website for my business?",waMsg2:"Yes! Tell me about your business and goals, and I will send you a quote.",waMsg3:"We sell products online.",waMsg4:"Perfect — an online shop is a great fit. Let us talk.",teleportHint:"Tap Teleport to jump anywhere",
  start:"Start Driving",loadAlt:"Prefer a simple list? Open it here",zone:"Zone",visit:"Visit site ↗",emailMe:"Email me",
  copyEmail:"Copy email",copied:"Copied!",projects:"Projects",socials:"Socials",contact:"Contact",skills:"Skills",
  exploring:"Exploring the island",youAreHere:"You are here",pause:"Pause",camera:"Camera",resetCamera:"Reset camera",dragZoom:"Drag to look · pinch / scroll to zoom",paused:"Paused",resume:"Resume driving",restart:"Back to start",quality:"Graphics quality",qLow:"Low",qMed:"Medium",qHigh:"High",sound:"Sound",dayNight:"Day / Night",language:"Language",drift:"Drift",entering:"Now entering",stars:"stars",zonesWord:"zones",objective:"Collect the stars & visit every zone",vehicle:"Choose your vehicle",vehCar:"Car",vehBike:"Motorbike",vehRover:"Robot Rover",road:"Road",whatsapp:"WhatsApp",loadStars:"30 stars to collect",loadZones:"7 zones",loadProjects:"6 projects",loading:"Loading island…",ready:"Ready — good luck, driver!",on:"On",off:"Off"},
 bn:{role:"ওয়েব ডেভেলপার · AI বিল্ডার",loc:"দিনাজপুর, বাংলাদেশ",map:"টেলিপোর্ট",list:"তালিকা",night:"রাত",day:"দিন",
  achievement:"অর্জন আনলক হয়েছে",hint:"W A S D দিয়ে চালান · ড্র্যাগ করে চারদিকে দেখুন · স্ক্রল / পিঞ্চ করে জুম · C ক্যামেরা রিসেট · Shift বুস্ট · Space লাফ",
  left:"বামে",right:"ডানে",horn:"হর্ন",reset:"রিসেট",boost:"বুস্ট",jump:"লাফ",brake:"ব্রেক",gas:"গ্যাস",
  mapTitle:"দ্বীপের ম্যাপ",mapSub:"জায়গায় চাপ দিলে সেখানে পৌঁছে যাবেন — অথবা ম্যাপ বন্ধ করে নিজে চালান।",
  listSub:"দিনাজপুর, বাংলাদেশের ওয়েব ডেভেলপার ও AI বিল্ডার। দ্বীপের সবকিছু, এক তালিকায়:",
  loadDesc:"আমার দ্বীপে স্বাগতম — আমার প্রোফাইল ঠিক আপনার সামনেই। গাড়ি চালিয়ে প্রজেক্ট, স্কিল আর গল্প দেখুন, অথবা Teleport চেপে সরাসরি যেকোনো জায়গায় যান।",resumeDl:"রেজুমে",downloadPdf:"PDF ডাউনলোড করুন",openPdf:"PDF খুলুন",pdfBlank:"পেজে ট্যাপ করুন বা + চেপে জুম করে পড়ুন। Download PDF চাপলে আসল ফাইলটি ডিভাইসে সেভ হবে।",about:"সম্পর্কে",selectedProjects:"নির্বাচিত প্রজেক্ট",contactSocials:"যোগাযোগ ও সোশ্যাল",resumeAbout:"আমি দ্রুত, আধুনিক ওয়েবসাইট আর AI-চালিত টুল বানাই — প্রতিদিন AI মডেল ও এজেন্টদের সঙ্গে কাজ করে ডিজাইন, কোড আর আসল মানুষের জন্য আসল সাইট লাইভ করি, ট্রাভেল পেজ ও ইন্টারঅ্যাক্টিভ ড্যাশবোর্ড থেকে অ্যাডমিন প্যানেল পর্যন্ত। আমার ফোকাস: পরিষ্কার ডিজাইন, আসল কনটেন্ট, আর ফোনে আগে সুন্দরভাবে চলা অভিজ্ঞতা।",demoAsk:"ডেমো — দেখতে চাইলে জানান",waOnline:"অনলাইনে আছেন",waType:"মেসেজ লিখুন…",waMsg1:"আসসালামু আলাইকুম ইসাহাক, আমার ব্যবসার জন্য একটা ওয়েবসাইট বানিয়ে দিতে পারবেন?",waMsg2:"অবশ্যই! আপনার ব্যবসা আর লক্ষ্যের কথা বলুন, আমি দাম জানিয়ে দিচ্ছি।",waMsg3:"আমরা অনলাইনে পণ্য বিক্রি করি।",waMsg4:"দারুণ — অনলাইন শপই আপনার জন্য সেরা হবে। চলুন কথা বলি।",teleportHint:"Teleport চেপে সরাসরি যান",
  start:"ড্রাইভিং শুরু করুন",loadAlt:"সাধারণ তালিকা পছন্দ? এখানে খুলুন",zone:"জোন",visit:"সাইট দেখুন ↗",emailMe:"ইমেইল করুন",
  copyEmail:"ইমেইল কপি করুন",copied:"কপি হয়েছে!",projects:"প্রজেক্ট",socials:"সোশ্যাল",contact:"যোগাযোগ",skills:"স্কিল",
  exploring:"দ্বীপ ঘুরে দেখছেন",youAreHere:"আপনি এখানে",pause:"পজ",camera:"ক্যামেরা",resetCamera:"ক্যামেরা রিসেট",dragZoom:"ড্র্যাগ করে ঘোরান · পিঞ্চ / স্ক্রল করে জুম",paused:"পজ করা হয়েছে",resume:"আবার চালান",restart:"শুরুতে ফিরুন",quality:"গ্রাফিক্স কোয়ালিটি",qLow:"লো",qMed:"মিডিয়াম",qHigh:"হাই",sound:"সাউন্ড",dayNight:"দিন / রাত",language:"ভাষা",drift:"ড্রিফট",entering:"এখন ঢুকছেন",stars:"স্টার",zonesWord:"জোন",objective:"স্টার সংগ্রহ করুন ও সব জোন ঘুরুন",vehicle:"আপনার যান বেছে নিন",vehCar:"গাড়ি",vehBike:"মোটরবাইক",vehRover:"রোবট রোভার",road:"রাস্তা",whatsapp:"WhatsApp",loadStars:"৩০টি স্টার সংগ্রহ করুন",loadZones:"৭টি জোন",loadProjects:"৬টি প্রজেক্ট",loading:"দ্বীপ লোড হচ্ছে…",ready:"প্রস্তুত — শুভকামনা, ড্রাইভার!",on:"চালু",off:"বন্ধ"}
};
var ACH={
 en:{firstDrive:"First drive!",boost:"Turbo boost!",jump:"Air time!",horn:"Beep beep!",night:"Night owl",explorer:"Island explorer — every zone visited!",splash:"Careful — that's the sea!",pad:"Launch pad!",star10:"10 stars collected!",starAll:"All 30 stars — island champion!",driftKing:"Drift master!",bigAir:"Big air!"},
 bn:{firstDrive:"প্রথম ড্রাইভ!",boost:"টার্বো বুস্ট!",jump:"হাওয়ায় ভাসলেন!",horn:"বিপ বিপ!",night:"রাতের পাখি",explorer:"দ্বীপ অভিযাত্রী — সব জোন ঘোরা শেষ!",splash:"সাবধান — ওটা সাগর!",pad:"লঞ্চ প্যাড!",star10:"১০টি স্টার সংগ্রহ হয়েছে!",starAll:"সব ৩০টি স্টার — দ্বীপ চ্যাম্পিয়ন!",driftKing:"ড্রিফট মাস্টার!",bigAir:"বড় লাফ!"}
};
var lang="en", started=false, isNight=false, soundOn=true;
try{if(localStorage.getItem('ia-lang')==='bn')lang='bn';}catch(e){}
function t(k){return STR[lang][k]||k;}

/* ============================== THREE SETUP ============================== */
var container=document.getElementById('scene');
var isPhone=Math.min(window.innerWidth,window.innerHeight)<640;
var renderer;
try{
  if(typeof THREE==='undefined')throw new Error('3D library did not load');
  renderer=new THREE.WebGLRenderer({antialias:!isPhone,powerPreference:'high-performance',stencil:false,depth:true});
 }catch(e){
  document.getElementById('loader').style.display='none';
  document.getElementById('listSheet').classList.add('open');
  var fb=document.getElementById('listBody');
  if(fb)fb.innerHTML='<p class="sub">3D could not start on this device — everything is still here:</p>'
    +PROJECTS.filter(function(pr){return pr.url;}).map(function(pr){
        return '<a class="listRow" href="'+pr.url+'" target="_blank" rel="noopener"><span class="lt">'+pr.name+'</span><span class="arr">↗</span></a>';}).join('')
    +SOCIALS.map(function(so){
        return '<a class="listRow" href="'+so.url+'" target="_blank" rel="noopener"><span class="lt">'+so.name+' · '+so.handle+'</span><span class="arr">↗</span></a>';}).join('')
    +'<a class="listRow" href="mailto:'+EMAIL+'"><span class="lt">Email · '+EMAIL+'</span><span class="arr">↗</span></a>'
    +'<a class="listRow" href="assets/Isahak-Ali-Resume.pdf" download="Isahak-Ali-Resume.pdf"><span class="lt">Resume (PDF)</span><span class="arr">↓</span></a>';
  document.querySelectorAll('[data-close]').forEach(function(b){
    b.addEventListener('click',function(){document.getElementById(b.getAttribute('data-close')).classList.remove('open');});
  });
  return;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,isPhone?1.25:1.75));
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;
container.appendChild(renderer.domElement);

var scene=new THREE.Scene();
scene.background=new THREE.Color(0x9fdcf0);
scene.fog=new THREE.Fog(0x9fdcf0,120,340);
var camera=new THREE.PerspectiveCamera(55,window.innerWidth/window.innerHeight,0.1,600);
var baseFov=55;
function fitCamera(){
  var a=window.innerWidth/Math.max(1,window.innerHeight);
  baseFov=a<0.72?72:a<1.05?63:55;
  camera.aspect=a; camera.fov=baseFov; camera.updateProjectionMatrix();
}
fitCamera();

var hemi=new THREE.HemisphereLight(0xcfefff,0x5d8a5a,0.95); scene.add(hemi);
var sun=new THREE.DirectionalLight(0xfff2d8,2.2);
sun.position.set(70,95,40); sun.castShadow=true;
sun.shadow.mapSize.set(isPhone?512:2048,isPhone?512:2048);
sun.shadow.camera.left=-95; sun.shadow.camera.right=95;
sun.shadow.camera.top=95; sun.shadow.camera.bottom=-95;
sun.shadow.camera.far=280; sun.shadow.bias=-0.0006;
scene.add(sun); scene.add(sun.target);
var moonLight=new THREE.DirectionalLight(0x8fb8ff,0); moonLight.position.set(-60,80,-50); scene.add(moonLight);

/* palette */
function mat(color,rough,metal){return new THREE.MeshStandardMaterial({color:color,roughness:rough==null?0.85:rough,metalness:metal||0});}
var M={
 grass:mat(0x6fbf5e,1), grassDark:mat(0x57a84c,1), sand:mat(0xf0dca8,1), water:mat(0x1595a8,0.35),
 road:mat(0x3c4650,0.95), roadLine:mat(0xf5f2e4,0.8), trunk:mat(0x8a5a3b,1),
 leaf:mat(0x3e9e4f,0.95), leaf2:mat(0x2f8f6e,0.95), leaf3:mat(0x7cc24a,0.95),
 rock:mat(0x9aa5ad,1), white:mat(0xf7f5ee,0.7), silver:mat(0xd9e2e8,0.35,0.3),
 teal:mat(0x0e8a96,0.38,0.15), tealDark:mat(0x0a5f68,0.5,0.1),
 roof:mat(0xd96a4a,0.85), roofTeal:mat(0x0e7c86,0.8), wood:mat(0xb07a4a,0.95),
 tyre:mat(0x22282e,0.95), glass:new THREE.MeshStandardMaterial({color:0x9fd8e8,roughness:0.12,metalness:0.4}),
 lampGlow:new THREE.MeshStandardMaterial({color:0xfff3c4,emissive:0xffdf8a,emissiveIntensity:0.25}),
 pad:new THREE.MeshStandardMaterial({color:0x12c2b2,emissive:0x0e9aa8,emissiveIntensity:0.9,roughness:0.4})
};
var colliders=[]; /* {x,z,r} */
var interactives=[]; /* meshes with userData.url */
var lampMats=[M.lampGlow];
var animated={clouds:[],pads:[],flags:[],trees:[],birds:[],foam:[],drones:[],holograms:[],sky:null,water:null,stars:null,beacon:null,windmill:null};

function box(w,h,d,material,x,y,z,ry){
  var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
  m.position.set(x||0,y||0,z||0); if(ry)m.rotation.y=ry;
  m.castShadow=true; m.receiveShadow=true; return m;
}
function cyl(rt,rb,h,material,x,y,z,seg){
  var m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||14),material);
  m.position.set(x||0,y||0,z||0); m.castShadow=true; m.receiveShadow=true; return m;
}
function cone(r,h,material,x,y,z,seg){
  var m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg||12),material);
  m.position.set(x||0,y||0,z||0); m.castShadow=true; return m;
}
function ball(r,material,x,y,z){
  var m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),material);
  m.position.set(x||0,y||0,z||0); m.castShadow=true; return m;
}
var texRedraws=[];
function canvasTex(w,h,draw){
  var c=document.createElement('canvas'); c.width=w; c.height=h;
  draw(c.getContext('2d'),w,h);
  var tex=new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace;
  tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  texRedraws.push(function(){draw(c.getContext('2d'),w,h); tex.needsUpdate=true;});
  return tex;
}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){
  texRedraws.forEach(function(f){try{f();}catch(e){}});
});
function roundRect(ctx,x,y,w,h,r){
  ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
}
function signPlane(w,h,title,sub,bg,fg,accent){
  var tex=canvasTex(1024,Math.round(1024*h/w),function(ctx,W,H){
    ctx.fillStyle=bg; roundRect(ctx,6,6,W-12,H-12,44); ctx.fill();
    ctx.strokeStyle=accent; ctx.lineWidth=10; roundRect(ctx,16,16,W-32,H-32,36); ctx.stroke();
    ctx.fillStyle=fg; ctx.textAlign='center';
    var lines=title.split('\n');
    ctx.font='900 '+(sub?92:104)+'px Outfit, Hind Siliguri, sans-serif';
    var startY=H/2-(lines.length-1)*52-(sub?34:0)+34;
    lines.forEach(function(ln,i){ctx.fillText(ln,W/2,startY+i*104,W-90);});
    if(sub){ctx.font='700 52px Outfit, Hind Siliguri, sans-serif';ctx.fillStyle=accent;
      ctx.fillText(sub,W/2,H-58,W-90);}
  });
  var signMat=new THREE.MeshStandardMaterial({map:tex,roughness:0.6,side:THREE.DoubleSide});
  var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),signMat);
  var back=new THREE.Mesh(new THREE.PlaneGeometry(w,h),signMat);
  back.rotation.y=Math.PI; back.position.z=-0.03; m.add(back);
  m.castShadow=true; return m;
}
function projectBoard(p){
  var tex=canvasTex(1024,576,function(ctx,W,H){
    var grad=ctx.createLinearGradient(0,0,W,H);
    grad.addColorStop(0,p.color); grad.addColorStop(1,shade(p.color,-46));
    ctx.fillStyle=grad; roundRect(ctx,4,4,W-8,H-8,40); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.10)';
    [[950,40,160],[880,540,120],[40,560,100]].forEach(function(c){
      ctx.beginPath();ctx.arc(c[0],c[1],c[2],0,7);ctx.fill();});
    ctx.strokeStyle='rgba(255,255,255,0.55)'; ctx.lineWidth=6;
    roundRect(ctx,16,16,W-32,H-32,32); ctx.stroke();
    /* white logo badge */
    ctx.save();
    ctx.shadowColor='rgba(0,20,26,0.35)'; ctx.shadowBlur=34; ctx.shadowOffsetY=14;
    ctx.fillStyle='#ffffff'; roundRect(ctx,64,128,320,320,74); ctx.fill();
    ctx.restore();
    drawLogo(ctx,p.id,224,288,240,p.color,'#ffffff');
    /* name lockup */
    var tx=438;
    ctx.textAlign='left'; ctx.fillStyle='rgba(255,255,255,0.78)';
    ctx.font='800 29px Outfit, Hind Siliguri, sans-serif';
    try{ctx.letterSpacing='7px';}catch(e){}
    ctx.fillText('PROJECT',tx,182);
    try{ctx.letterSpacing='0px';}catch(e){}
    var lines;
    if(p.name.indexOf(' × ')>-1) lines=p.name.replace(' × ','\n× ').split('\n');
    else if(p.name.length>15){var w=p.name.split(' ');var half=Math.ceil(w.length/2);
      lines=[w.slice(0,half).join(' '),w.slice(half).join(' ')];}
    else lines=[p.name];
    var size=78;
    ctx.font='900 '+size+'px Outfit, Hind Siliguri, sans-serif';
    var widest=Math.max.apply(null,lines.map(function(l){return ctx.measureText(l).width;}));
    if(widest>528){size=Math.floor(size*528/widest);
      ctx.font='900 '+size+'px Outfit, Hind Siliguri, sans-serif';}
    var lh=size*1.14, base=lines.length>1?282:318;
    ctx.fillStyle='#ffffff';
    lines.forEach(function(l,i){ctx.fillText(l,tx,base+i*lh);});
    /* visit pill */
    var sub=p.url?'Tap to visit ↗':'Demo build';
    ctx.font='700 33px Outfit, Hind Siliguri, sans-serif';
    var pw=ctx.measureText(sub).width+58, py=base+(lines.length-1)*lh+30;
    ctx.fillStyle='rgba(255,255,255,0.16)';
    roundRect(ctx,tx,py,pw,58,29); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.65)'; ctx.lineWidth=3;
    roundRect(ctx,tx,py,pw,58,29); ctx.stroke();
    ctx.fillStyle='#ffffff'; ctx.fillText(sub,tx+29,py+40);
  });
  var boardMat=new THREE.MeshStandardMaterial({map:tex,roughness:0.55});
  var m=new THREE.Mesh(new THREE.PlaneGeometry(9.6,5.4),boardMat);
  var back=new THREE.Mesh(new THREE.PlaneGeometry(9.6,5.4),boardMat);
  /* sit proud of the frame box behind, so the back face is visible + tappable */
  back.rotation.y=Math.PI; back.position.z=-0.40; m.add(back);
  m.castShadow=true; return m;
}
/* Big profile board at Home — the first thing a visitor sees, facing spawn. */
function profileBoard(){
  var W=1600,H=800;
  var canvas=document.createElement('canvas'); canvas.width=W; canvas.height=H;
  var ctx=canvas.getContext('2d');
  function draw(img){
    var grad=ctx.createLinearGradient(0,0,W,H);
    grad.addColorStop(0,'#07333d'); grad.addColorStop(0.62,'#0a5561'); grad.addColorStop(1,'#0e7c86');
    ctx.fillStyle=grad; roundRect(ctx,4,4,W-8,H-8,44); ctx.fill();
    ctx.fillStyle='rgba(46,230,200,0.10)';
    [[1520,60,210],[1440,760,150],[60,780,120]].forEach(function(c){
      ctx.beginPath();ctx.arc(c[0],c[1],c[2],0,7);ctx.fill();});
    var stripe=ctx.createLinearGradient(0,0,W,0);
    stripe.addColorStop(0,'#0e9aa8'); stripe.addColorStop(0.55,'#2ee6c8'); stripe.addColorStop(1,'#ffd166');
    ctx.fillStyle=stripe; roundRect(ctx,4,4,W-8,20,10); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.5)'; ctx.lineWidth=6;
    roundRect(ctx,18,18,W-36,H-36,36); ctx.stroke();
    /* photo */
    var px=302,py=372,pr=228;
    ctx.save();
    ctx.shadowColor='rgba(0,20,26,0.45)'; ctx.shadowBlur=42; ctx.shadowOffsetY=16;
    ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(px,py,pr+14,0,7); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.arc(px,py,pr,0,7); ctx.clip();
    if(img)ctx.drawImage(img,px-pr,py-pr,pr*2,pr*2);
    else{ctx.fillStyle='#dfe6ea';ctx.fillRect(px-pr,py-pr,pr*2,pr*2);
      ctx.fillStyle='#07333d';ctx.font='900 190px Outfit,sans-serif';ctx.textAlign='center';
      ctx.fillText('IA',px,py+68);}
    ctx.restore();
    ctx.strokeStyle='#2ee6c8'; ctx.lineWidth=9;
    ctx.beginPath(); ctx.arc(px,py,pr+14,0,7); ctx.stroke();
    /* name lockup */
    var tx=612;
    ctx.textAlign='left';
    ctx.fillStyle='#2ee6c8'; ctx.font='800 34px Outfit,sans-serif';
    try{ctx.letterSpacing='9px';}catch(e){}
    ctx.fillText("HELLO, I'M",tx,150);
    try{ctx.letterSpacing='0px';}catch(e){}
    ctx.fillStyle='#ffffff'; ctx.font='900 126px Outfit,sans-serif';
    ctx.fillText('Isahak Ali',tx-4,272);
    ctx.fillStyle='#7fe9dc'; ctx.font='800 56px Outfit,sans-serif';
    ctx.fillText('Web Developer · AI Builder',tx,348);
    ctx.fillStyle='rgba(255,255,255,0.85)'; ctx.font='600 42px Outfit,sans-serif';
    ctx.fillText('Dinajpur, Bangladesh',tx,410);
    /* contact pills */
    function pill(x,y,w,bg,fg,label,brand){
      ctx.fillStyle=bg; roundRect(ctx,x,y,w,74,37); ctx.fill();
      if(brand)drawBrand(ctx,brand,x+44,y+37,46,fg,bg);
      ctx.fillStyle=fg; ctx.font='800 37px Outfit,sans-serif'; ctx.textAlign='left';
      ctx.fillText(label,x+(brand?82:34),y+50);
    }
    pill(tx,452,470,'#25d366','#06351c',WHATSAPP,'WhatsApp');
    pill(tx+492,452,470,'rgba(255,255,255,0.14)','#ffffff','@isahakdev','GitHub');
    ctx.fillStyle='rgba(255,255,255,0.92)'; ctx.font='700 39px Outfit,sans-serif';
    ctx.fillText('✉  '+EMAIL,tx+6,592);
    /* social row */
    SOCIALS.forEach(function(soc,i){
      var cx=tx+150+i*310, cy=676;
      ctx.fillStyle=soc.color; ctx.beginPath(); ctx.arc(cx,cy,46,0,7); ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.75)'; ctx.lineWidth=4;
      ctx.beginPath(); ctx.arc(cx,cy,46,0,7); ctx.stroke();
      drawBrand(ctx,soc.name,cx,cy,58,'#ffffff',soc.color);
      ctx.fillStyle='rgba(255,255,255,0.9)'; ctx.font='700 27px Outfit,sans-serif';
      ctx.textAlign='center';
      ctx.fillText(soc.name,cx,cy+86);
      ctx.textAlign='left';
    });
    ctx.fillStyle='#ffd166'; ctx.font='800 31px Outfit,sans-serif';
    ctx.fillText('Tap an icon to open it ↗',64,H-88);
    ctx.fillStyle='rgba(255,255,255,0.75)'; ctx.font='700 27px Outfit,sans-serif';
    ctx.fillText('Tap board → profile & resume',64,H-44);
  }
  draw(null);
  var tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=8;
  var img=new Image();
  img.onload=function(){draw(img); tex.needsUpdate=true;};
  img.src='assets/photo.svg';
  texRedraws.push(function(){draw(img.complete&&img.naturalWidth?img:null); tex.needsUpdate=true;});
  var boardMat=new THREE.MeshStandardMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:0.34,roughness:0.55});
  var g=new THREE.Group();
  var front=new THREE.Mesh(new THREE.PlaneGeometry(19,9.5),boardMat);
  front.rotation.y=Math.PI; front.position.z=-0.16; front.castShadow=true; g.add(front);
  var back=new THREE.Mesh(new THREE.PlaneGeometry(19,9.5),boardMat);
  back.position.z=0.16; back.castShadow=true; g.add(back);
  /* Clickable regions in canvas pixels (1600×800), matched to the drawing
     above: contact pills, email line and the social icon row. Taps are
     raycast to UVs and tested against these; anywhere else on the board
     opens the profile list. */
  var regions=[
    {x:600,y:440,w:494,h:98,url:WHATSAPP_URL,label:'WhatsApp · '+WHATSAPP+' ↗'},
    {x:1092,y:440,w:494,h:98,url:SOCIALS[0].url,label:'GitHub · @isahakdev ↗'},
    {x:600,y:538,w:700,h:78,url:'mailto:'+EMAIL,label:'Email · '+EMAIL}
  ];
  SOCIALS.forEach(function(soc,i){
    regions.push({x:612+150+i*310-140,y:616,w:280,h:172,url:soc.url,
      label:soc.name+' · '+soc.handle+' ↗'});
  });
  [front,back].forEach(function(m){
    m.userData.action='profile';
    m.userData.regions=regions;
    m.userData.canvasW=W; m.userData.canvasH=H;
    m.userData.label='Isahak Ali — profile & resume';
    interactives.push(m);
  });
  return g;
}
function addCollider(x,z,r){colliders.push({x:x,z:z,r:r});}

/* ============================== WORLD ============================== */
var ISLAND_R=74;
/* Road geometry — single source of truth for the 3D roads, the minimap
   and the big map, so all three always match. */
var RING_R=42, RING_W=11, SPOKE_W=9, SPOKE_FROM=11.5;
function spokeEndDist(z){return Math.hypot(z.x,z.z)+(z.id==='home'?5:0);}
/* Is this point on asphalt/plaza/circuit? Grass and sand are drivable
   too — just slower. No invisible walls anywhere on the island. */
function isOnRoad(x,z){
  var d=Math.hypot(x,z);
  if(d<=13.5)return true;                                   /* centre plaza */
  if(Math.abs(d-RING_R)<=RING_W/2+0.4)return true;          /* ring road */
  if(Math.hypot(x-40,z-44)<=15)return true;                 /* playground circuit */
  for(var i=0;i<ZONES.length;i++){
    var zz=ZONES[i], ang=Math.atan2(zz.x,zz.z);
    var along=x*Math.sin(ang)+z*Math.cos(ang), side=x*Math.cos(ang)-z*Math.sin(ang);
    if(along>=SPOKE_FROM-1&&along<=spokeEndDist(zz)+SPOKE_W/2&&Math.abs(side)<=SPOKE_W/2+0.4)return true;
  }
  return false;
}
(function buildWorld(){
  /* water + sand + grass */
  var water=new THREE.Mesh(new THREE.CircleGeometry(320,48),
    new THREE.MeshStandardMaterial({color:0x1595a8,roughness:0.3,metalness:0.05,transparent:true,opacity:0.94}));
  water.rotation.x=-Math.PI/2; water.position.y=-1.6; scene.add(water); animated.water=water;
  var sand=cyl(ISLAND_R+5,ISLAND_R-2,3.4,M.sand,0,-1.7,0,56); sand.castShadow=false; scene.add(sand);
  var grass=new THREE.Mesh(new THREE.CircleGeometry(ISLAND_R,56),M.grass);
  grass.rotation.x=-Math.PI/2; grass.position.y=0.02; grass.receiveShadow=true; scene.add(grass);
  /* gentle inner meadow patches */
  for(var i=0;i<14;i++){
    var a=Math.random()*Math.PI*2, d=14+Math.random()*48;
    var patch=new THREE.Mesh(new THREE.CircleGeometry(4+Math.random()*7,20),
      Math.random()<0.5?M.grassDark:mat(0x83cc68,1));
    patch.rotation.x=-Math.PI/2; patch.position.set(Math.cos(a)*d,0.035,Math.sin(a)*d);
    patch.receiveShadow=true; scene.add(patch);
  }
  /* ---- roads: wide, smooth, clearly marked ----
     Ring road + a spoke to every zone, all with pale shoulders, solid
     edge lines, dashed centre lines, rounded junctions and painted
     direction arrows. Nothing is placed on the asphalt. */
  var shoulderMat=mat(0xd8d2bd,1);
  function flatDisc(r,material,x,z,y){
    var m=new THREE.Mesh(new THREE.CircleGeometry(r,36),material);
    m.rotation.x=-Math.PI/2; m.position.set(x,y||0.058,z);
    m.receiveShadow=true; scene.add(m); return m;
  }
  /* ring road */
  var ringShoulder=new THREE.Mesh(new THREE.RingGeometry(RING_R-RING_W/2-0.7,RING_R+RING_W/2+0.7,96),shoulderMat);
  ringShoulder.rotation.x=-Math.PI/2; ringShoulder.position.y=0.045; ringShoulder.receiveShadow=true; scene.add(ringShoulder);
  var ring=new THREE.Mesh(new THREE.RingGeometry(RING_R-RING_W/2,RING_R+RING_W/2,96),M.road);
  ring.rotation.x=-Math.PI/2; ring.position.y=0.06; ring.receiveShadow=true; scene.add(ring);
  [RING_R-RING_W/2+0.45,RING_R+RING_W/2-0.45].forEach(function(er){
    var edge=new THREE.Mesh(new THREE.RingGeometry(er-0.22,er+0.22,96),M.roadLine);
    edge.rotation.x=-Math.PI/2; edge.position.y=0.075; scene.add(edge);
  });
  for(var k=0;k<56;k++){
    var ang=k/56*Math.PI*2;
    var dash=box(0.45,0.04,2.6,M.roadLine,Math.cos(ang)*RING_R,0.08,Math.sin(ang)*RING_R,-ang+Math.PI/2);
    dash.castShadow=false; scene.add(dash);
  }
  /* painted direction arrow texture (chevrons pointing "up" the canvas) */
  var arrowTex=canvasTex(256,256,function(ctx){
    ctx.clearRect(0,0,256,256);
    ctx.strokeStyle='rgba(255,255,255,0.95)'; ctx.lineWidth=36;
    ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath(); ctx.moveTo(44,168); ctx.lineTo(128,66); ctx.lineTo(212,168); ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.moveTo(44,228); ctx.lineTo(128,126); ctx.lineTo(212,228); ctx.stroke();
  });
  var arrowMat=new THREE.MeshBasicMaterial({map:arrowTex,transparent:true,depthWrite:false});
  var arrowGeo=new THREE.PlaneGeometry(3.4,4.4); arrowGeo.rotateX(-Math.PI/2);
  function roadArrow(x,z,heading){
    var m=new THREE.Mesh(arrowGeo,arrowMat);
    m.position.set(x,0.095,z); m.rotation.y=heading+Math.PI;
    scene.add(m);
  }
  /* spoke roads: plaza roundabout -> ring junction -> each zone */
  ZONES.forEach(function(z){
    var ang=Math.atan2(z.x,z.z), dx=Math.sin(ang), dz=Math.cos(ang);
    var px=dz, pz=-dx; /* side vector */
    var end=spokeEndDist(z), len=end-SPOKE_FROM, mid=SPOKE_FROM+len/2;
    var shoulder=box(SPOKE_W+1.4,0.04,len,shoulderMat,dx*mid,0.045,dz*mid,ang);
    shoulder.castShadow=false; scene.add(shoulder);
    var road=box(SPOKE_W,0.05,len,M.road,dx*mid,0.058,dz*mid,ang);
    road.castShadow=false; scene.add(road);
    /* solid edge lines */
    [-1,1].forEach(function(side){
      var off=side*(SPOKE_W/2-0.45);
      var line=box(0.42,0.04,len,M.roadLine,dx*mid+px*off,0.075,dz*mid+pz*off,ang);
      line.castShadow=false; scene.add(line);
    });
    /* dashed centre line (kept clear of the ring junction) */
    for(var d=SPOKE_FROM+4;d<end-2.5;d+=6){
      if(Math.abs(d-RING_R)<7)continue;
      var cd=box(0.45,0.04,2.6,M.roadLine,dx*d,0.08,dz*d,ang);
      cd.castShadow=false; scene.add(cd);
    }
    /* rounded junction with the ring + turnaround cap at the zone */
    flatDisc(7.6,shoulderMat,dx*RING_R,dz*RING_R,0.05);
    flatDisc(6.9,M.road,dx*RING_R,dz*RING_R,0.062);
    flatDisc(SPOKE_W/2+0.7,shoulderMat,dx*end,dz*end,0.05);
    flatDisc(SPOKE_W/2,M.road,dx*end,dz*end,0.062);
    /* direction arrows: leaving the plaza, and just past the ring exit */
    roadArrow(dx*24,dz*24,ang);
    var exitD=Math.min(end-4.5,RING_R+9);
    if(exitD>RING_R+6.5)roadArrow(dx*exitD,dz*exitD,ang);
  });
  /* centre plaza + fountain + IA monument */
  var plaza=cyl(13,13,0.22,mat(0xe8e2d2,0.9),0,0.11,0,36); plaza.castShadow=false; scene.add(plaza);
  var basin=cyl(5.4,6,1.1,M.silver,0,0.55,0,28); scene.add(basin);
  var pool=cyl(4.8,4.8,0.25,mat(0x2fb9c9,0.25),0,1.12,0,28); pool.castShadow=false; scene.add(pool);
  var pillar=cyl(0.55,0.8,5.2,M.silver,0,3.4,0,14); scene.add(pillar);
  var diamond=new THREE.Mesh(new THREE.OctahedronGeometry(1.9),
    new THREE.MeshStandardMaterial({color:0x14c8d8,emissive:0x0e7c86,emissiveIntensity:0.55,roughness:0.2,metalness:0.3,flatShading:true}));
  diamond.position.set(0,7.6,0); diamond.castShadow=true; scene.add(diamond);
  animated.beacon=diamond; addCollider(0,0,6.6);
  /* gantry over the home spoke — high enough to drive under, tap for profile */
  var nameSign=signPlane(17,3.6,"ISHAK ALI","Web Developer · Dinajpur","#07333d","#ffffff","#2ee6c8");
  nameSign.position.set(0,4.9,12.6); scene.add(nameSign);
  nameSign.userData.action='profile'; nameSign.userData.label='Isahak Ali — profile & resume';
  interactives.push(nameSign);
  scene.add(box(0.4,6.4,0.4,M.silver,-7.6,3.2,12.9)); scene.add(box(0.4,6.4,0.4,M.silver,7.6,3.2,12.9));
  addCollider(-7.6,12.9,0.7); addCollider(7.6,12.9,0.7);

  /* trees, rocks, flowers, lamps — scattered, avoiding roads/zones */
  function clearOf(x,z){
    var d=Math.hypot(x,z);
    if(d>ISLAND_R-3.5||d<15) return false;
    if(d>RING_R-RING_W/2-2.5&&d<RING_R+RING_W/2+2.5) return false; /* ring road */
    if(Math.hypot(x-40,z-44)<17.5) return false; /* playground circuit */
    for(var i=0;i<ZONES.length;i++){
      var zz=ZONES[i];
      if(Math.hypot(x-zz.x,z-zz.z)<15) return false;
      /* spoke road corridor, full length from plaza to zone */
      var ang=Math.atan2(zz.x,zz.z), along=x*Math.sin(ang)+z*Math.cos(ang), side=x*Math.cos(ang)-z*Math.sin(ang);
      if(along>9&&Math.abs(side)<SPOKE_W/2+2.2) return false;
      /* zone direction sign beside the spoke */
      var sx=Math.sin(ang)*31+Math.cos(ang)*10.5, sz=Math.cos(ang)*31-Math.sin(ang)*10.5;
      if(Math.hypot(x-sx,z-sz)<7.5) return false;
    }
    return true;
  }
  var placed=0,guard=0;
  while(placed<85&&guard++<1400){
    var a2=Math.random()*Math.PI*2,d2=16+Math.random()*(ISLAND_R-19);
    var x=Math.cos(a2)*d2,z=Math.sin(a2)*d2;
    if(!clearOf(x,z)) continue;
    var kind=Math.random();
    if(kind<0.62){ /* tree */
      var s=0.8+Math.random()*0.75, g=new THREE.Group();
      g.add(cyl(0.22*s,0.34*s,1.7*s,M.trunk,0,0.85*s,0,8));
      var leafM=[M.leaf,M.leaf2,M.leaf3][Math.floor(Math.random()*3)];
      if(Math.random()<0.5){
        g.add(cone(1.7*s,3.6*s,leafM,0,3.4*s,0,10));
        g.add(cone(1.25*s,2.7*s,leafM,0,5*s,0,10));
      }else{
        g.add(ball(1.65*s,leafM,0,3.1*s,0));
        g.add(ball(1.15*s,leafM,0.95*s,2.4*s,0.4*s));
        g.add(ball(1.0*s,leafM,-0.9*s,2.5*s,-0.35*s));
      }
      g.position.set(x,0,z); g.rotation.y=Math.random()*Math.PI*2; g.userData.phase=Math.random()*6.28; scene.add(g); animated.trees.push(g);
      addCollider(x,z,0.75*s);
    }else if(kind<0.8){ /* rock */
      var r=0.6+Math.random()*1.1;
      var rock=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),M.rock);
      rock.position.set(x,r*0.45,z); rock.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
      rock.castShadow=true; rock.receiveShadow=true; scene.add(rock);
      addCollider(x,z,r*0.95);
    }else{ /* flower patch */
      var cols=[0xff7d9c,0xffd166,0xc39bff,0xff8c5a,0xffffff];
      for(var f=0;f<7;f++){
        var fx=x+(Math.random()-0.5)*3,fz=z+(Math.random()-0.5)*3;
        scene.add(cyl(0.035,0.035,0.55,M.leaf2,fx,0.28,fz,5));
        var head=ball(0.17,mat(cols[Math.floor(Math.random()*cols.length)],0.7),fx,0.62,fz);
        head.castShadow=false; scene.add(head);
      }
    }
    placed++;
  }
  /* street lamps around ring road */
  for(var L=0;L<16;L++){
    var la=L/16*Math.PI*2+0.19, lx=Math.cos(la)*(RING_R+RING_W/2+1.6), lz=Math.sin(la)*(RING_R+RING_W/2+1.6);
    var lamp=new THREE.Group();
    lamp.add(cyl(0.09,0.13,4.4,M.tealDark,0,2.2,0,8));
    var bulb=ball(0.34,M.lampGlow,0,4.55,0); bulb.castShadow=false; lamp.add(bulb);
    lamp.add(cone(0.55,0.5,M.tealDark,0,4.95,0,10));
    lamp.position.set(lx,0,lz); scene.add(lamp); addCollider(lx,lz,0.4);
  }
  /* clouds */
  for(var c2=0;c2<11;c2++){
    var cloud=new THREE.Group();
    var cm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0.92});
    var n=3+Math.floor(Math.random()*3);
    for(var b=0;b<n;b++){
      var s2=2.2+Math.random()*2.6;
      var puff=ball(s2,cm,b*2.6-n*1.2,Math.random()*0.9,Math.random()*1.6-0.8);
      puff.castShadow=false; puff.scale.y=0.55; cloud.add(puff);
    }
    var ca=Math.random()*Math.PI*2, cd=30+Math.random()*130;
    cloud.position.set(Math.cos(ca)*cd,42+Math.random()*26,Math.sin(ca)*cd);
    scene.add(cloud); animated.clouds.push(cloud);
  }
  /* distant mini-islands */
  [[-150,-90,16],[165,-60,12],[120,140,14],[-140,120,10]].forEach(function(cfg){
    var isl=new THREE.Group();
    isl.add(cyl(cfg[2],cfg[2]*0.45,5,M.sand,0,-2.4,0,22));
    isl.add(cyl(cfg[2]*0.92,cfg[2]*0.92,0.6,M.grass,0,0.3,0,22));
    for(var ti=0;ti<5;ti++){
      var tx=(Math.random()-0.5)*cfg[2]*1.2,tz=(Math.random()-0.5)*cfg[2]*1.2;
      isl.add(cyl(0.3,0.45,2.4,M.trunk,tx,1.7,tz,7));
      isl.add(cone(2.2,5,M.leaf2,tx,5.4,tz,9));
    }
    isl.position.set(cfg[0],0,cfg[1]); scene.add(isl);
  });
  /* stars (night) */
  var starGeo=new THREE.BufferGeometry(), pts=[];
  for(var st=0;st<700;st++){
    var sa=Math.random()*Math.PI*2, se=Math.random()*Math.PI*0.48+0.06, sr=380;
    pts.push(Math.cos(sa)*Math.cos(se)*sr,Math.sin(se)*sr,Math.sin(sa)*Math.cos(se)*sr);
  }
  starGeo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  var stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:1.7,transparent:true,opacity:0,fog:false}));
  scene.add(stars); animated.stars=stars;
  /* sun disc + moon disc */
  var sunDisc=ball(11,new THREE.MeshBasicMaterial({color:0xffe9a8,fog:false}),230,150,-190);
  sunDisc.castShadow=false; scene.add(sunDisc); animated.sunDisc=sunDisc;
  var moonDisc=ball(8,new THREE.MeshBasicMaterial({color:0xe8f0ff,fog:false,transparent:true,opacity:0}),-220,165,-160);
  moonDisc.castShadow=false; scene.add(moonDisc); animated.moonDisc=moonDisc;
})();

/* ---- zone sign helper ---- */
function zoneSign(zone,title,sub){
  /* Direction sign beside the spoke, before the ring junction — clear of
     both roads, facing drivers leaving the plaza. Tap/click it to
     teleport straight to the zone and open its panel. */
  var ang=Math.atan2(zone.x,zone.z);
  var sx=Math.sin(ang)*31+Math.cos(ang)*10.5, sz=Math.cos(ang)*31-Math.sin(ang)*10.5;
  var sign=signPlane(10.5,2.9,title,sub?sub+'  ↑':sub,"#ffffff","#06303a","#0e9aa8");
  sign.position.set(sx,3.6,sz); sign.rotation.y=ang+Math.PI; scene.add(sign);
  sign.userData.action='zone'; sign.userData.zoneId=zone.id;
  sign.userData.label=title+' — tap to go there';
  interactives.push(sign);
  var px=Math.cos(ang)*4.2,pz=-Math.sin(ang)*4.2;
  scene.add(box(0.35,3.4,0.35,M.tealDark,sx+px,1.7,sz+pz));
  scene.add(box(0.35,3.4,0.35,M.tealDark,sx-px,1.7,sz-pz));
  addCollider(sx+px,sz+pz,0.55); addCollider(sx-px,sz-pz,0.55);
}
function house(x,z,ry,wallColor,roofMat,w,h,d){
  var g=new THREE.Group();
  g.add(box(w,h,d,mat(wallColor,0.9),0,h/2,0));
  var roof=cone(Math.max(w,d)*0.78,h*0.62,roofMat,0,h+h*0.31,0,4);
  roof.rotation.y=Math.PI/4; roof.scale.set(w/Math.max(w,d),1,d/Math.max(w,d)); g.add(roof);
  g.add(box(1.3,2.3,0.18,M.wood,0,1.15,d/2+0.06));
  var winM=new THREE.MeshStandardMaterial({color:0xbfe8f2,emissive:0xffdf8a,emissiveIntensity:0.12,roughness:0.3});
  lampMats.push(winM);
  g.add(box(1.25,1.25,0.14,winM,-w/2+1.5,h*0.58,d/2+0.05));
  g.add(box(1.25,1.25,0.14,winM,w/2-1.5,h*0.58,d/2+0.05));
  g.add(box(0.7,1.7,0.7,mat(0xb0a49a,1),w/2-1.1,h+h*0.34,0));
  g.position.set(x,0,z); g.rotation.y=ry; scene.add(g);
  addCollider(x,z,Math.max(w,d)*0.62);
  return g;
}

/* ============================== ZONES 3D ============================== */
(function buildZones(){
  var byId={}; ZONES.forEach(function(z){byId[z.id]=z;});

  /* HOME — house, flag, welcome arch */
  zoneSign(byId.home,"HOME","Isahak Ali");
  house(-13.5,60,0.5,0xfff3e0,M.roofTeal,8,4.6,7);
  house(13.5,61,-0.6,0xe8f4f2,M.roof,6.4,3.9,5.6);
  /* PROFILE BILLBOARD — dead ahead of spawn, drive-under gantry style */
  (function buildProfileBoard(){
    var board=profileBoard();
    board.position.set(0,8.9,57.5);
    scene.add(board);
    var frame=box(19.7,10.2,0.24,M.tealDark,0,8.9,57.5); scene.add(frame);
    var lightBar=box(19.7,0.28,0.5,new THREE.MeshStandardMaterial({color:0x2ee6c8,emissive:0x0e9aa8,emissiveIntensity:1.1}),0,14.15,57.5);
    scene.add(lightBar);
    [-8.3,8.3].forEach(function(x){
      scene.add(box(0.62,8.9,0.62,M.tealDark,x,4.45,57.5));
      scene.add(box(1.5,0.55,1.5,M.silver,x,0.28,57.5));
      scene.add(box(1.1,0.4,1.1,M.silver,x,3.55,57.5));
      addCollider(x,57.5,0.85);
    });
  })();
  var pole=cyl(0.09,0.12,8.5,M.silver,-11,4.25,48,8); scene.add(pole); addCollider(-11,48,0.4);
  var flagTex=canvasTex(512,320,function(ctx,W,H){
    ctx.fillStyle='#0e7c86'; ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#ffffff'; ctx.font='900 150px Outfit,sans-serif'; ctx.textAlign='center';
    ctx.fillText('IA',W/2,H/2+54);
    ctx.fillStyle='#2ee6c8'; ctx.beginPath();
    ctx.moveTo(W/2,26); ctx.lineTo(W/2+24,58); ctx.lineTo(W/2,90); ctx.lineTo(W/2-24,58); ctx.closePath(); ctx.fill();
  });
  var flag=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.1,12,1),
    new THREE.MeshStandardMaterial({map:flagTex,side:THREE.DoubleSide,roughness:0.8}));
  flag.position.set(-9.25,7.4,48); flag.rotation.y=Math.PI; scene.add(flag); animated.flags.push(flag);
  /* IA MONOGRAM — entrance arch + rotating silver sculpture (his original logo) */
  (function buildIA(){
    var silverMetal=new THREE.MeshStandardMaterial({color:0xf4f7f9,roughness:0.28,metalness:0.38,emissive:0xaebbc4,emissiveIntensity:0.42});
    var silverBright=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.2,metalness:0.32,emissive:0xd7e2e9,emissiveIntensity:0.5});
    var darkMetal=new THREE.MeshStandardMaterial({color:0x1b2129,roughness:0.42,metalness:0.55});
    function extrudeShape(pts,hole,mat){
      var shape=new THREE.Shape();
      shape.moveTo(pts[0][0],pts[0][1]);
      for(var i=1;i<pts.length;i++)shape.lineTo(pts[i][0],pts[i][1]);
      shape.closePath();
      if(hole){
        var h=new THREE.Path();
        h.moveTo(hole[0][0],hole[0][1]);
        for(var j=1;j<hole.length;j++)h.lineTo(hole[j][0],hole[j][1]);
        h.closePath(); shape.holes.push(h);
      }
      var geo=new THREE.ExtrudeGeometry(shape,{depth:0.72,bevelEnabled:true,bevelThickness:0.09,bevelSize:0.07,bevelSegments:2});
      geo.translate(0,0,-0.36);
      var m=new THREE.Mesh(geo,mat);
      m.castShadow=true; return m;
    }
    function monogram(scale){
      var g=new THREE.Group();
      var inner=new THREE.Group(); inner.position.set(-0.5,-2.25,0); g.add(inner);
      g=inner;
      /* I stem with slanted top, like the original mark */
      g.add(extrudeShape([[-2.35,0],[-1.25,0],[-1.25,3.35],[-2.35,2.72]],null,silverMetal));
      /* A with triangular counter + arrow crossbar notch */
      g.add(extrudeShape(
        [[-1.25,0],[0.95,4.95],[3.35,0],[2.15,0],[1.72,1.28],[0.05,1.28],[-0.32,0]],
        [[0.52,2.0],[0.98,3.35],[1.38,2.0]],silverBright));
      /* diamond dot */
      var dia=new THREE.Mesh(new THREE.OctahedronGeometry(0.52),silverBright);
      dia.scale.set(0.78,1.35,0.55); dia.position.set(-1.8,4.55,0); dia.castShadow=true;
      g.add(dia);
      var outer=g.parent;
      outer.userData.diamond=dia;
      var disc=new THREE.Mesh(new THREE.CylinderGeometry(3.55,3.55,0.28,40),
        new THREE.MeshStandardMaterial({color:0x14181f,roughness:0.42,metalness:0.35}));
      disc.rotation.x=Math.PI/2; disc.position.z=-0.62; disc.castShadow=true;
      outer.add(disc);
      var rim=new THREE.Mesh(new THREE.TorusGeometry(3.55,0.11,10,56),silverMetal);
      rim.position.z=-0.5; outer.add(rim);
      var back=inner.clone(); back.rotation.y=Math.PI; back.position.x=0.5; back.position.z=-1.24;
      outer.add(back);
      outer.scale.setScalar(scale);
      return outer;
    }
    /* entrance arch across the home road */
    var arch=new THREE.Group();
    [-6.4,6.4].forEach(function(x){
      arch.add(box(1.15,7.4,1.15,darkMetal,x,3.7,0));
      arch.add(box(1.7,0.55,1.7,silverMetal,x,7.62,0));
      arch.add(box(1.9,0.6,1.9,darkMetal,x,0.3,0));
      var strip=box(0.22,6.4,0.1,new THREE.MeshStandardMaterial({color:0x2ee6c8,emissive:0x0e9aa8,emissiveIntensity:0.9}),x+(x<0?0.62:-0.62),3.7,0);
      arch.add(strip);
      addCollider(x,45.5,1.05);
    });
    arch.add(box(14.6,1.05,1.25,darkMetal,0,8.12,0));
    arch.add(box(14.6,0.2,1.35,silverMetal,0,8.75,0));
    arch.position.set(0,0,45.5);
    scene.add(arch);
    /* original logo sign on the arch beam, both faces */
    new THREE.TextureLoader().load('assets/logo.svg',function(tex){
      tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=4;
      animated.logoTex=tex;
      [56.78,58.22].forEach(function(z){
        var sign=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.3),
          new THREE.MeshStandardMaterial({map:tex,roughness:0.4,metalness:0.25}));
        sign.position.set(0,14.35,z);
        if(z<57.5)sign.rotation.y=Math.PI;
        scene.add(sign);
      });
      /* car roof + door decals */
      var decalMat=new THREE.MeshStandardMaterial({map:tex,roughness:0.35,metalness:0.2});
      var roofDecal=new THREE.Mesh(new THREE.PlaneGeometry(1.45,1.45),decalMat);
      roofDecal.rotation.x=-Math.PI/2; roofDecal.rotation.z=Math.PI;
      roofDecal.position.set(0,1.955,0.28); carBody.add(roofDecal);
      [-1,1].forEach(function(side){
        var door=new THREE.Mesh(new THREE.PlaneGeometry(1.02,1.02),decalMat);
        door.position.set(side*1.045,0.78,0.15);
        door.rotation.y=side*Math.PI/2;
        carBody.add(door);
      });
    });
    /* large rotating sculpture floating above the arch */
    var hero=monogram(1.18);
    hero.position.set(0,16.6,45.5);
    scene.add(hero); animated.iaHero=hero;
    var halo=new THREE.Mesh(new THREE.TorusGeometry(4.6,0.09,10,64),
      new THREE.MeshStandardMaterial({color:0xd9e2e8,emissive:0x2ee6c8,emissiveIntensity:0.5,roughness:0.3,metalness:0.7}));
    halo.position.set(0,16.6,45.5); halo.rotation.x=Math.PI/2.35;
    scene.add(halo); animated.iaHalo=halo;
    /* pedestal sculpture in the home garden */
    var ped=cyl(2.5,3.0,1.0,darkMetal,-3.5,0.5,63,24); scene.add(ped);
    var pedRing=cyl(2.62,2.62,0.22,silverMetal,-3.5,1.08,63,24); scene.add(pedRing);
    var garden=monogram(0.92);
    garden.position.set(-3.5,4.35,63);
    scene.add(garden); animated.iaGarden=garden;
    addCollider(-3.5,63,3.1);
    var spot=new THREE.PointLight(0xdff4ff,0,34,1.6);
    spot.position.set(0,16.6,45.5); scene.add(spot); animated.iaLight=spot;
  })();


  /* PROJECTS — billboards in an arc facing the road */
  zoneSign(byId.projects,"PROJECTS","6 live builds");
  PROJECTS.forEach(function(p,i){
    var ang=-0.95+i*0.38; /* spread around east point, facing centre */
    var bx=52+Math.cos(ang)*9.5, bz=Math.sin(ang)*17;
    var g=new THREE.Group();
    g.add(box(0.45,4.6,0.45,M.silver,-3.4,2.3,0));
    g.add(box(0.45,4.6,0.45,M.silver,3.4,2.3,0));
    var board=projectBoard(p);
    board.position.y=7.2; g.add(board);
    var back=box(9.9,5.7,0.3,M.tealDark,0,7.2,-0.22); g.add(back);
    g.position.set(bx,0,bz);
    g.rotation.y=Math.atan2(-bx,-bz);
    scene.add(g);
    /* whole billboard (front + back face) is tappable; the demo build
       has no live URL, so it opens the portfolio list instead */
    if(p.url){board.userData.url=p.url; board.userData.label=p.name+' ↗';}
    else{board.userData.action='list'; board.userData.label=p.name+' — demo';}
    interactives.push(board);
    addCollider(bx-Math.sin(g.rotation.y)*0-3.4*Math.cos(g.rotation.y),bz+3.4*Math.sin(g.rotation.y),0.7);
    addCollider(bx+3.4*Math.cos(g.rotation.y),bz-3.4*Math.sin(g.rotation.y),0.7);
  });

  /* SKILLS — towers */
  zoneSign(byId.skills,"SKILLS","Tools of the trade");
  var skillCols=[0x14b8c4,0x2b2f36,0x3178c6,0x12b886,0xa259ff,0x7c4dff,0x24292f,0x38bdf8];
  SKILLS.forEach(function(s,i){
    var ang=Math.PI+(i-(SKILLS.length-1)/2)*0.30;
    var tx=Math.cos(ang)*60, tz=Math.sin(ang)*34;
    var h=6.5+((i*37)%5)*1.7;
    var tower=box(4.4,h,4.4,mat(skillCols[i],0.55,0.1),tx,h/2,tz);
    tower.rotation.y=-ang; scene.add(tower);
    var cap=box(4.9,0.5,4.9,M.silver,tx,h+0.25,tz); cap.rotation.y=-ang; scene.add(cap);
    var panelHex='#'+skillCols[i].toString(16).padStart(6,'0');
    var lbl=skillPanel(s,panelHex);
    var fx=tx-Math.cos(ang)*2.28, fz=tz-Math.sin(ang)*2.28;
    lbl.position.set(fx,Math.max(3.1,h-2.85),fz);
    lbl.rotation.y=Math.atan2(-Math.cos(ang),-Math.sin(ang));
    lbl.userData.action='zone'; lbl.userData.zoneId='skills';
    lbl.userData.label='Skills · '+s+' — tap to go there';
    scene.add(lbl); interactives.push(lbl);
    var lblBack=lbl.clone();
    lblBack.position.set(tx+Math.cos(ang)*2.28,Math.max(3.1,h-2.85),tz+Math.sin(ang)*2.28);
    lblBack.rotation.y=Math.atan2(Math.cos(ang),Math.sin(ang));
    scene.add(lblBack); interactives.push(lblBack);
    var orb=ball(0.55,M.lampGlow,tx,h+1.15,tz); orb.castShadow=false; scene.add(orb);
    addCollider(tx,tz,3.4);
  });

  /* ABOUT — cottage + garden + windmill */
  zoneSign(byId.about,"ABOUT","My story");
  house(-40,-46,0.85,0xffe9d2,M.roof,9,5,7.5);
  house(-30,-50,0.35,0xe6f2e8,M.roofTeal,6,3.8,5.4);
  var wm=new THREE.Group();
  wm.add(cyl(0.5,1.5,9,mat(0xf2ead8,0.9),0,4.5,0,10));
  wm.add(cone(1.9,2.2,M.roof,0,10,0,10));
  var blades=new THREE.Group();
  for(var bl=0;bl<4;bl++){
    var blade=box(0.55,4.6,0.12,M.white,0,2.3,0);
    var holder=new THREE.Group(); holder.add(blade); holder.rotation.z=bl*Math.PI/2; blades.add(holder);
  }
  blades.position.set(0,8.6,1.35); wm.add(blades);
  wm.position.set(-47,-33,0); wm.rotation.y=0.9; scene.add(wm);
  animated.windmill=blades; addCollider(-47,-33,1.9);
  /* beside the About spoke (was sitting on the asphalt) — tap to go there */
  var aboutBoard=signPlane(10,4.6,"Isahak Ali","Dinajpur · Bangladesh","#07333d","#ffffff","#2ee6c8");
  aboutBoard.position.set(-24.1,3.4,-40.2); aboutBoard.rotation.y=0.73; scene.add(aboutBoard);
  aboutBoard.userData.action='zone'; aboutBoard.userData.zoneId='about';
  aboutBoard.userData.label='About — tap to go there';
  interactives.push(aboutBoard);
  addCollider(-24.1,-40.2,1.2);

  /* SOCIALS — floating cubes */
  zoneSign(byId.socials,"SOCIALS","Find me online");
  SOCIALS.forEach(function(s,i){
    var cx=37+(i-1)*7.8, cz=-47+((i%2)*4.5);
    var tex=canvasTex(512,512,function(ctx,W,H){
      var grad=ctx.createLinearGradient(0,0,W,H);
      grad.addColorStop(0,s.color); grad.addColorStop(1,shade(s.color,-42));
      ctx.fillStyle=grad; roundRect(ctx,8,8,W-16,H-16,84); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,0.12)';
      ctx.beginPath();ctx.arc(448,52,130,0,7);ctx.fill();
      ctx.beginPath();ctx.arc(46,478,96,0,7);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.55)';ctx.lineWidth=6;
      roundRect(ctx,20,20,W-40,H-40,74);ctx.stroke();
      drawBrand(ctx,s.name,W/2,218,252,'#ffffff',s.color);
      ctx.fillStyle='#ffffff'; ctx.textAlign='center';
      ctx.font='900 62px Outfit,sans-serif'; ctx.fillText(s.name,W/2,H-96);
      ctx.font='700 40px Outfit,sans-serif'; ctx.fillStyle='rgba(255,255,255,0.82)';
      ctx.fillText(s.handle,W/2,H-42);
    });
    var cube=new THREE.Mesh(new THREE.BoxGeometry(4.6,4.6,4.6),
      new THREE.MeshStandardMaterial({map:tex,roughness:0.45}));
    cube.position.set(cx,4.6,cz); cube.castShadow=true;
    cube.userData.url=s.url; cube.userData.label=s.name+' · '+s.handle+' ↗';
    cube.userData.floatBase=4.6; cube.userData.phase=i*1.3;
    scene.add(cube); interactives.push(cube); animated['cube'+i]=cube;
    scene.add(cyl(0.16,0.3,2.2,M.silver,cx,1.1,cz,8));
    addCollider(cx,cz,1.1);
  });

  /* CONTACT — mailbox arch + envelope */
  zoneSign(byId.contact,"CONTACT","Say hello");
  var archM=M.teal;
  scene.add(box(0.7,7.5,0.7,archM,-6.4,3.75,-56));
  scene.add(box(0.7,7.5,0.7,archM,6.4,3.75,-56));
  var archTop=box(14.2,1.1,0.9,archM,0,7.8,-56); scene.add(archTop);
  archTop.userData.action='zone'; archTop.userData.zoneId='contact';
  archTop.userData.label='Contact — tap to go there';
  interactives.push(archTop);
  addCollider(-6.4,-56,0.8); addCollider(6.4,-56,0.8);
  var mailSign=signPlane(11,2.6,"✉  "+EMAIL,null,"#ffffff","#06303a","#0e9aa8");
  mailSign.position.set(0,6.1,-55.4); scene.add(mailSign);
  mailSign.userData.url='mailto:'+EMAIL; mailSign.userData.label='Email · '+EMAIL;
  interactives.push(mailSign);
  var env=new THREE.Group();
  env.add(box(6.4,4.2,0.7,M.white,0,0,0));
  var flap=cone(4.4,2.6,M.teal,0,1.15,0.42,4);
  flap.rotation.x=Math.PI; flap.rotation.y=Math.PI/4; flap.scale.set(1.02,1,0.16); env.add(flap);
  var seal=ball(0.62,mat(0xf2a541,0.5),0,-0.2,0.55); seal.scale.z=0.45; env.add(seal);
  env.position.set(0,3.1,-62); env.rotation.y=0; scene.add(env);
  env.userData.url=WHATSAPP_URL; env.userData.label='WhatsApp · '+WHATSAPP+' ↗';
  interactives.push(env);
  animated.envelope=env; addCollider(0,-62,3.4);
  var mbox=box(2.6,1.7,1.7,mat(0xe05252,0.6),7.5,1.7,-52); scene.add(mbox);
  scene.add(box(0.35,1.1,0.35,M.wood,7.5,0.55,-52));
  scene.add(box(0.16,1.1,0.5,mat(0xffd166,0.6),8.95,2.6,-52));
  addCollider(7.5,-52,1.5);

  /* PLAYGROUND — circuit, ramps, cones, launch pads */
  zoneSign(byId.playground,"PLAYGROUND","Ramps & circuit");
  var track=new THREE.Mesh(new THREE.RingGeometry(9.5,14.5,44),mat(0x46525e,0.95));
  track.rotation.x=-Math.PI/2; track.position.set(40,0.07,44); track.receiveShadow=true; scene.add(track);
  for(var td=0;td<20;td++){
    var ta=td/20*Math.PI*2;
    var tdash=box(0.35,0.04,1.7,M.roadLine,40+Math.cos(ta)*12,0.09,44+Math.sin(ta)*12,-ta+Math.PI/2);
    tdash.castShadow=false; scene.add(tdash);
  }
  /* start gantry */
  scene.add(box(0.5,5.6,0.5,M.silver,40,2.8,44-14.5));
  scene.add(box(0.5,5.6,0.5,M.silver,40,2.8,44-9.5));
  var gantry=signPlane(7.5,1.9,"START · FINISH",null,"#07333d","#ffffff","#ffd166");
  gantry.position.set(40,6.1,44-12); gantry.rotation.y=Math.PI/2; scene.add(gantry);
  gantry.userData.action='zone'; gantry.userData.zoneId='playground';
  gantry.userData.label='Playground — tap to go there';
  interactives.push(gantry);
  /* ramps */
  function ramp(x,z,ry,color){
    var shape=new THREE.Shape();
    shape.moveTo(-3.4,0); shape.lineTo(3.4,0); shape.lineTo(3.4,2.6); shape.lineTo(-3.4,0);
    var geo=new THREE.ExtrudeGeometry(shape,{depth:4.6,bevelEnabled:false});
    var m=new THREE.Mesh(geo,mat(color,0.8));
    m.position.set(x,0.05,z); m.rotation.y=ry;
    m.castShadow=true; m.receiveShadow=true; scene.add(m);
    return m;
  }
  ramp(28,52,0.6,0xf2a541); ramp(52,34,-2.2,0x14b8c4); ramp(46,56,2.6,0xe05252);
  /* cones — kept off the spoke road that passes the circuit */
  var pgAng=Math.atan2(36,40);
  for(var ci=0;ci<12;ci++){
    var cang=ci/12*Math.PI*2;
    var cx2=40+Math.cos(cang)*16.6, cz2=44+Math.sin(cang)*16.6;
    var cAlong=cx2*Math.sin(pgAng)+cz2*Math.cos(pgAng);
    var cSide=cx2*Math.cos(pgAng)-cz2*Math.sin(pgAng);
    if(Math.abs(cSide)<6.5&&cAlong<58)continue;
    var cn=cone(0.55,1.25,mat(0xf2762e,0.8),cx2,0.63,cz2,12); scene.add(cn);
    scene.add(cyl(0.34,0.42,0.3,M.white,cx2,0.72,cz2,12));
  }
  /* launch pads (off the main road, so cruising stays smooth) */
  [[25,40],[50,50],[40,30]].forEach(function(p){
    var pad=cyl(2.3,2.5,0.28,M.pad,p[0],0.14,p[1],24);
    pad.castShadow=false; scene.add(pad);
    var ringP=new THREE.Mesh(new THREE.RingGeometry(2.55,2.95,24),
      new THREE.MeshBasicMaterial({color:0x2ee6c8,transparent:true,opacity:0.75,side:THREE.DoubleSide}));
    ringP.rotation.x=-Math.PI/2; ringP.position.set(p[0],0.1,p[1]); scene.add(ringP);
    animated.pads.push({x:p[0],z:p[1],ring:ringP,cool:0});
  });
  /* tyre stacks */
  [[26,44],[54,44],[40,60]].forEach(function(p){
    for(var ty=0;ty<3;ty++){
      var tyre=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.38,10,20),
        mat(ty===1?0xf2f2f2:0xe05252,0.9));
      tyre.rotation.x=Math.PI/2; tyre.position.set(p[0],0.42+ty*0.72,p[1]);
      tyre.castShadow=true; scene.add(tyre);
    }
    addCollider(p[0],p[1],1.35);
  });
})();


/* ============================== GAME SYSTEMS ============================== */
var paused=false, countdownT=0, shake=0, nitro=1, quality=(isPhone&&((navigator.connection&&navigator.connection.saveData)||(navigator.deviceMemory&&navigator.deviceMemory<=2)))?'low':isPhone?'medium':'high';
try{var _q=localStorage.getItem('ia-quality');if(_q==='low'||_q==='medium'||_q==='high')quality=_q;}catch(e){}
var coins=[], coinsGot=0, COIN_TOTAL=30, driftTime=0, driftScore=0, airTime=0;
var particleMul=1;

/* collectible star-coins */
(function buildCoins(){
  var coinTex=canvasTex(256,256,function(ctx,W,H){
    var g=ctx.createRadialGradient(96,88,10,128,128,126);
    g.addColorStop(0,'#ffeeb0'); g.addColorStop(0.65,'#ffd166'); g.addColorStop(1,'#e08a1e');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(128,128,124,0,7); ctx.fill();
    ctx.strokeStyle='rgba(146,90,0,.65)'; ctx.lineWidth=9;
    ctx.beginPath(); ctx.arc(128,128,104,0,7); ctx.stroke();
    ctx.fillStyle='#fff3cf'; ctx.strokeStyle='#b96f00'; ctx.lineWidth=6;
    ctx.beginPath();
    for(var i=0;i<10;i++){
      var r=i%2?34:76, a=-Math.PI/2+i*Math.PI/5;
      var px=128+Math.cos(a)*r, py=128+Math.sin(a)*r;
      if(i===0)ctx.moveTo(px,py); else ctx.lineTo(px,py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  });
  var coinMat=new THREE.MeshStandardMaterial({map:coinTex,emissive:0xcc7a00,emissiveIntensity:0.34,roughness:0.32,metalness:0.45});
  var edgeMat=new THREE.MeshStandardMaterial({color:0xe8a33a,emissive:0x9a5c00,emissiveIntensity:0.3,roughness:0.35,metalness:0.5});
  var spots=[];
  for(var i=0;i<12;i++){var a=i/12*Math.PI*2+0.22; spots.push([Math.cos(a)*42,Math.sin(a)*42]);}
  ZONES.forEach(function(z){
    var d=Math.hypot(z.x,z.z), ux=z.x/d, uz=z.z/d;
    spots.push([ux*52,uz*52]);
    spots.push([z.x-ux*5-uz*4.5, z.z-uz*5+ux*4.5]);
  });
  spots.push([40,32],[52,44],[40,56],[28,44]); /* playground circuit */
  spots=spots.slice(0,COIN_TOTAL);
  spots.forEach(function(sp,i){
    var grp=new THREE.Group();
    var coin=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.95,0.2,26),[edgeMat,coinMat,coinMat]);
    coin.rotation.x=Math.PI/2; coin.castShadow=true; grp.add(coin);
    var halo=new THREE.Mesh(new THREE.RingGeometry(1.25,1.45,26),
      new THREE.MeshBasicMaterial({color:0xffd166,transparent:true,opacity:0.55,side:THREE.DoubleSide}));
    halo.rotation.x=-Math.PI/2; halo.position.y=-1.25; grp.add(halo);
    grp.position.set(sp[0],1.55,sp[1]);
    scene.add(grp);
    coins.push({grp:grp,coin:coin,x:sp[0],z:sp[1],got:false,phase:i*0.73,baseY:1.55});
  });
})();

/* birds — six flocks circling at different heights and directions */
(function buildBirds(){
  var bodyMats=[0xffffff,0xf2e8d8,0xdfe9ee].map(function(c){
    return new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});});
  var wingMats=[0x33505c,0x0e7c86,0x5a6b74].map(function(c){
    return new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});});
  var bodyGeo=new THREE.ConeGeometry(0.32,1.5,8);
  var wgeo=new THREE.PlaneGeometry(2.1,0.62); wgeo.translate(1.05,0,0);
  var flocks=[
    {n:7,r:72,h:36,speed:0.052,phase:0.4},
    {n:9,r:96,h:47,speed:-0.038,phase:2.4},
    {n:6,r:58,h:30,speed:0.066,phase:4.1},
    {n:8,r:122,h:56,speed:0.03,phase:1.2},
    {n:5,r:84,h:42,speed:-0.055,phase:5.3},
    {n:7,r:64,h:33,speed:0.058,phase:3.2}
  ];
  flocks.forEach(function(cfg,f){
    var flock=new THREE.Group();
    for(var i=0;i<cfg.n;i++){
      var bird=new THREE.Group();
      var body=new THREE.Mesh(bodyGeo,bodyMats[f%3]);
      body.rotation.x=Math.PI/2; bird.add(body);
      var wl=new THREE.Mesh(wgeo,wingMats[f%3]); bird.add(wl);
      var wr=new THREE.Mesh(wgeo,wingMats[f%3]); wr.scale.x=-1; bird.add(wr);
      var row=Math.ceil(i/2), side=i===0?0:(i%2?1:-1);
      bird.position.set(side*row*3.4,-row*0.5,row*3.1);
      bird.userData={wl:wl,wr:wr,phase:i*0.9+f*1.7};
      flock.add(bird);
    }
    flock.userData={r:cfg.r,h:cfg.h,speed:cfg.speed,phase:cfg.phase};
    scene.add(flock); animated.birds.push(flock);
  });
})();

/* ============================== SKY ==============================
   Drones, tech holograms, satellite, planets, hot-air balloons and a
   banner plane. Shared low-poly geometry, no shadow casting, fog-free
   materials so distant craft stay readable. */
(function buildSky(){
  var sky={planets:[],balloons:[]};
  animated.sky=sky;
  function noShadow(g){g.traverse(function(o){o.castShadow=false;o.receiveShadow=false;});return g;}
  function basic(color,opts){
    var o={color:color,fog:false}; if(opts)for(var k in opts)o[k]=opts[k];
    return new THREE.MeshBasicMaterial(o);
  }

  /* ---- drones patrolling above the zones ---- */
  var droneBodyGeo=new THREE.BoxGeometry(1.15,0.34,1.15);
  var droneArmGeo=new THREE.BoxGeometry(2.5,0.13,0.3);
  var rotorGeo=new THREE.BoxGeometry(0.95,0.035,0.14);
  var rotorDiscGeo=new THREE.CircleGeometry(0.5,20); rotorDiscGeo.rotateX(-Math.PI/2);
  var droneMat=mat(0x232b33,0.45,0.4), droneAccent=mat(0x0e9aa8,0.4,0.3);
  var rotorDiscMat=basic(0xdfe9ee,{transparent:true,opacity:0.28,side:THREE.DoubleSide});
  [{x:30,z:26,r:13,h:21,speed:0.34,phase:0},
   {x:-34,z:-18,r:11,h:24,speed:-0.28,phase:2.1},
   {x:8,z:-44,r:12,h:20,speed:0.3,phase:4.2},
   {x:-14,z:40,r:10,h:23,speed:-0.38,phase:1.3}].forEach(function(cfg){
    var d=new THREE.Group();
    var body=new THREE.Mesh(droneBodyGeo,droneMat); d.add(body);
    var cap=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.2,0.7),droneAccent);
    cap.position.y=0.26; d.add(cap);
    [Math.PI/4,-Math.PI/4].forEach(function(ry){
      var arm=new THREE.Mesh(droneArmGeo,droneMat); arm.rotation.y=ry; d.add(arm);
    });
    var rotors=[];
    [[0.88,0.88],[0.88,-0.88],[-0.88,0.88],[-0.88,-0.88]].forEach(function(p){
      var motor=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.24,8),droneMat);
      motor.position.set(p[0],0.12,p[1]); d.add(motor);
      var disc=new THREE.Mesh(rotorDiscGeo,rotorDiscMat);
      disc.position.set(p[0],0.27,p[1]); d.add(disc);
      var blade=new THREE.Mesh(rotorGeo,droneMat);
      blade.position.set(p[0],0.28,p[1]); d.add(blade); rotors.push(blade);
    });
    var eye=new THREE.Mesh(new THREE.SphereGeometry(0.24,12,10),
      new THREE.MeshStandardMaterial({color:0x10181f,roughness:0.2,metalness:0.5}));
    eye.position.set(0,-0.3,0.42); d.add(eye);
    var ledMat=new THREE.MeshStandardMaterial({color:0x2ee6c8,emissive:0x2ee6c8,emissiveIntensity:1.6});
    var led=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),ledMat);
    led.position.set(0,-0.05,0.62); d.add(led);
    d.userData={cfg:cfg,rotors:rotors,ledMat:ledMat};
    scene.add(noShadow(d)); animated.drones.push(d);
  });

  /* ---- hologram panels ---- */
  function holoPanel(w,h,draw){
    var tex=canvasTex(512,Math.round(512*h/w),function(ctx,W,H){
      ctx.clearRect(0,0,W,H);
      ctx.fillStyle='rgba(6,47,56,0.55)';
      roundRect(ctx,10,10,W-20,H-20,42); ctx.fill();
      ctx.strokeStyle='rgba(46,230,200,0.9)'; ctx.lineWidth=5;
      roundRect(ctx,10,10,W-20,H-20,42); ctx.stroke();
      ctx.strokeStyle='rgba(46,230,200,0.35)'; ctx.lineWidth=2;
      roundRect(ctx,24,24,W-48,H-48,34); ctx.stroke();
      draw(ctx,W,H);
    });
    /* two faces back to back, so text reads correctly from either side */
    var g=new THREE.Group();
    var mat=basic(0xffffff,{map:tex,transparent:true,depthWrite:false});
    var front=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
    front.position.z=0.03; g.add(front);
    var back=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
    back.rotation.y=Math.PI; back.position.z=-0.03; g.add(back);
    return g;
  }
  var holoRingGeo=new THREE.TorusGeometry(3.7,0.07,8,48); holoRingGeo.rotateX(Math.PI/2);
  var holoRingMat=basic(0x2ee6c8,{transparent:true,opacity:0.75});
  function addHologram(obj,x,y,z,spin){
    var g=new THREE.Group(); g.add(obj);
    var ring=new THREE.Mesh(holoRingGeo,holoRingMat);
    ring.position.y=-4.4; g.add(ring);
    g.position.set(x,y,z);
    g.userData={baseY:y,phase:Math.random()*6.28,spin:spin||0.35,ring:ring,obj:obj};
    scene.add(noShadow(g)); animated.holograms.push(g);
    return g;
  }
  /* React atom over Skills */
  (function(){
    var atom=new THREE.Group();
    var ringMat=basic(0x61dafb,{transparent:true,opacity:0.9});
    [0,Math.PI/3,2*Math.PI/3].forEach(function(rz){
      var holder=new THREE.Group(); holder.rotation.z=rz;
      var ring=new THREE.Mesh(new THREE.TorusGeometry(3.3,0.1,8,56),ringMat);
      ring.scale.y=0.42; holder.add(ring);
      var electron=new THREE.Mesh(new THREE.SphereGeometry(0.34,10,8),basic(0xffffff));
      electron.position.set(3.3,0,0); holder.add(electron);
      atom.add(holder);
    });
    atom.add(new THREE.Mesh(new THREE.SphereGeometry(0.8,16,12),basic(0x61dafb)));
    atom.rotation.x=0.45;
    addHologram(atom,-56,29,-6,0.5);
  })();
  /* AI chip over Projects */
  addHologram(holoPanel(8.4,8.4,function(ctx,W,H){
    ctx.strokeStyle='#2ee6c8'; ctx.lineWidth=9; ctx.lineCap='round';
    for(var i=0;i<5;i++){
      var p=150+i*53;
      ctx.beginPath();ctx.moveTo(p,86);ctx.lineTo(p,140);ctx.stroke();
      ctx.beginPath();ctx.moveTo(p,H-86);ctx.lineTo(p,H-140);ctx.stroke();
      ctx.beginPath();ctx.moveTo(86,p);ctx.lineTo(140,p);ctx.stroke();
      ctx.beginPath();ctx.moveTo(W-86,p);ctx.lineTo(W-140,p);ctx.stroke();
    }
    ctx.fillStyle='rgba(14,124,134,0.85)';
    roundRect(ctx,140,140,W-280,H-280,30); ctx.fill();
    ctx.strokeStyle='#7fe9dc'; ctx.lineWidth=5;
    roundRect(ctx,140,140,W-280,H-280,30); ctx.stroke();
    ctx.fillStyle='#ffffff'; ctx.textAlign='center';
    ctx.font='900 118px Outfit,sans-serif'; ctx.fillText('AI',W/2,H/2+16);
    ctx.fillStyle='#ffd166'; ctx.font='800 34px Outfit,sans-serif';
    ctx.fillText('AGENT',W/2,H/2+72);
  }),58,30,8,0.32);
  /* code brackets over About */
  addHologram(holoPanel(9.4,6.6,function(ctx,W,H){
    ctx.fillStyle='#ffffff'; ctx.textAlign='center';
    ctx.font='900 190px Outfit,sans-serif';
    ctx.fillText('</>',W/2,H/2+38);
    ['#e05252','#ffd166','#2ee6c8'].forEach(function(c,i){
      ctx.fillStyle=c; ctx.beginPath(); ctx.arc(66+i*44,62,14,0,7); ctx.fill();
    });
    ctx.fillStyle='rgba(127,233,220,0.8)';
    [0.62,0.45,0.55].forEach(function(f,i){
      roundRect(ctx,90,H-96+i*30,(W-180)*f,13,6); ctx.fill();
    });
  }),-38,28,-42,0.3);
  /* cloud over Socials */
  addHologram(holoPanel(9.4,6.6,function(ctx,W,H){
    ctx.strokeStyle='#ffffff'; ctx.lineWidth=13; ctx.lineJoin='round';
    ctx.beginPath();
    ctx.arc(W/2-92,H/2+26,66,Math.PI*0.5,Math.PI*1.5);
    ctx.arc(W/2-18,H/2-34,80,Math.PI*1.05,Math.PI*1.95);
    ctx.arc(W/2+96,H/2+22,58,Math.PI*1.5,Math.PI*0.5);
    ctx.closePath(); ctx.stroke();
    ctx.strokeStyle='#ffd166'; ctx.lineWidth=15; ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(W/2,H/2+118);ctx.lineTo(W/2,H/2+8);ctx.stroke();
    ctx.beginPath();ctx.moveTo(W/2-36,H/2+42);ctx.lineTo(W/2,H/2+4);ctx.lineTo(W/2+36,H/2+42);ctx.stroke();
  }),38,28,-42,0.3);
  /* wireframe globe over Contact */
  (function(){
    var globe=new THREE.Group();
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(3.5,20,14),
      basic(0x14b8c4,{transparent:true,opacity:0.14,depthWrite:false})));
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(3.55,18,12),
      basic(0x2ee6c8,{wireframe:true,transparent:true,opacity:0.5})));
    addHologram(globe,0,29,-58,0.45);
  })();
  /* AI spark over Playground */
  addHologram(holoPanel(7.6,7.6,function(ctx,W,H){
    ctx.fillStyle='#ffd166';
    ctx.beginPath();
    ctx.moveTo(W/2,58);ctx.quadraticCurveTo(W/2+34,H/2-34,W-58,H/2);
    ctx.quadraticCurveTo(W/2+34,H/2+34,W/2,H-58);
    ctx.quadraticCurveTo(W/2-34,H/2+34,58,H/2);
    ctx.quadraticCurveTo(W/2-34,H/2-34,W/2,58);
    ctx.fill();
    ctx.fillStyle='#07333d'; ctx.textAlign='center';
    ctx.font='900 92px Outfit,sans-serif'; ctx.fillText('AI',W/2,H/2+34);
  }),38,27,42,0.36);

  /* ---- satellite ---- */
  (function(){
    var sat=new THREE.Group();
    var bodyM=mat(0xd9e2e8,0.35,0.6), goldM=mat(0xd9a441,0.4,0.6);
    var body=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.2,3.4),goldM); sat.add(body);
    var panelM=basic(0x2456a8,{side:THREE.DoubleSide});
    [-1,1].forEach(function(side){
      var wing=new THREE.Mesh(new THREE.BoxGeometry(7.5,0.14,2.6),panelM);
      wing.position.x=side*5.1; sat.add(wing);
      var spar=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.22,0.22),bodyM);
      spar.position.x=side*1.9; sat.add(spar);
    });
    var dish=new THREE.Mesh(new THREE.ConeGeometry(1.5,1.1,18,1,true),
      basic(0xf4f7f9,{side:THREE.DoubleSide}));
    dish.rotation.x=Math.PI/2.4; dish.position.set(0,-0.7,2.2); sat.add(dish);
    var blinkMat=new THREE.MeshStandardMaterial({color:0xff5a5a,emissive:0xff3b3b,emissiveIntensity:2});
    var blink=new THREE.Mesh(new THREE.SphereGeometry(0.3,10,8),blinkMat);
    blink.position.set(0,1.45,0); sat.add(blink);
    sat.userData={blinkMat:blinkMat};
    scene.add(noShadow(sat)); sky.satellite=sat;
  })();

  /* ---- planets ---- */
  function planet(x,y,z,r,cols,ringed){
    var tex=canvasTex(512,256,function(ctx,W,H){
      var band=H/cols.length;
      cols.forEach(function(c,i){ctx.fillStyle=c;ctx.fillRect(0,i*band,W,band+2);});
      ctx.fillStyle='rgba(255,255,255,0.16)';
      for(var i=0;i<26;i++){
        ctx.beginPath();
        ctx.ellipse(Math.random()*W,Math.random()*H,26+Math.random()*60,5+Math.random()*9,0,0,7);
        ctx.fill();
      }
    });
    var g=new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(r,28,20),
      basic(0xffffff,{map:tex,transparent:true,opacity:0.96})));
    if(ringed){
      var ring=new THREE.Mesh(new THREE.TorusGeometry(r*1.62,r*0.17,8,64),
        basic(0xe8d9b8,{transparent:true,opacity:0.75}));
      ring.rotation.x=Math.PI/2.25; ring.scale.z=0.32; g.add(ring);
    }
    g.position.set(x,y,z);
    scene.add(noShadow(g)); sky.planets.push(g);
  }
  planet(-205,102,-175,21,['#d9b98a','#f0dcba','#c9a06a','#e8cfa4','#b98d5a','#ecd6ae'],true);
  planet(225,86,-135,13,['#7fd4dc','#bfeef2','#4fb3c4','#9fe2e8','#3d9db0'],false);
  planet(185,128,165,8.5,['#c9d4dc','#e8eef2','#aebbc4','#d7e2e9'],false);

  /* ---- hot-air balloons ---- */
  function balloon(cols,r,h,speed,phase,scale){
    var tex=canvasTex(512,512,function(ctx,W,H){
      var panels=12,pw=W/panels;
      for(var i=0;i<panels;i++){ctx.fillStyle=cols[i%cols.length];ctx.fillRect(i*pw,0,pw+2,H);}
      ctx.fillStyle='rgba(6,47,56,0.88)';ctx.fillRect(0,H-92,W,92);
      ctx.fillStyle='#ffffff';ctx.textAlign='center';
      ctx.font='900 54px Outfit,sans-serif';ctx.fillText('IA',W/4,H-30);ctx.fillText('IA',3*W/4,H-30);
    });
    var g=new THREE.Group();
    var env=new THREE.Mesh(new THREE.SphereGeometry(5.2,26,20),
      new THREE.MeshStandardMaterial({map:tex,roughness:0.65,fog:false}));
    env.scale.y=1.14; g.add(env);
    var skirt=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.05,1.6,16,1,true),
      new THREE.MeshStandardMaterial({color:0x07333d,roughness:0.8,side:THREE.DoubleSide,fog:false}));
    skirt.position.y=-6.1; g.add(skirt);
    var basket=new THREE.Mesh(new THREE.BoxGeometry(2.1,1.7,2.1),
      new THREE.MeshStandardMaterial({color:0x9a6a42,roughness:0.95,fog:false}));
    basket.position.y=-8.6; g.add(basket);
    var ropeM=basic(0x3c4650);
    [[-0.95,-0.95],[0.95,-0.95],[-0.95,0.95],[0.95,0.95]].forEach(function(p){
      var rope=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,2.6,5),ropeM);
      rope.position.set(p[0]*0.82,-7.15,p[1]*0.82);
      rope.rotation.z=p[0]*0.16; rope.rotation.x=-p[1]*0.16; g.add(rope);
    });
    g.scale.setScalar(scale);
    g.userData={r:r,h:h,speed:speed,phase:phase};
    scene.add(noShadow(g)); sky.balloons.push(g);
  }
  balloon(['#0e9aa8','#ffffff','#f2762e','#ffffff'],88,47,0.03,0.8,1);
  balloon(['#f2a541','#ffffff','#0e7c86','#ffffff'],112,60,-0.021,3.6,0.78);

  /* ---- banner plane ---- */
  (function(){
    var plane=new THREE.Group(), inner=new THREE.Group();
    plane.add(inner);
    var white=mat(0xf7f5ee,0.5,0.15), teal=mat(0x0e9aa8,0.45,0.2), orange=mat(0xf2762e,0.55,0.1);
    [white,teal,orange].forEach(function(m){m.fog=false;});
    var fus=new THREE.Mesh(new THREE.CylinderGeometry(0.88,0.72,6.4,16),white);
    fus.rotation.x=Math.PI/2; inner.add(fus);
    var nose=new THREE.Mesh(new THREE.ConeGeometry(0.88,1.7,16),teal);
    nose.rotation.x=Math.PI/2; nose.position.z=4.05; inner.add(nose);
    var tailCone=new THREE.Mesh(new THREE.ConeGeometry(0.72,2.2,14),white);
    tailCone.rotation.x=-Math.PI/2; tailCone.position.z=-4.3; inner.add(tailCone);
    var wing=new THREE.Mesh(new THREE.BoxGeometry(9.6,0.22,1.8),teal);
    wing.position.set(0,0.32,0.5); inner.add(wing);
    [-4.55,4.55].forEach(function(x){
      var tip=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.5,1.8),orange);
      tip.position.set(x,0.42,0.5); inner.add(tip);
    });
    var tailWing=new THREE.Mesh(new THREE.BoxGeometry(3.8,0.18,1.15),teal);
    tailWing.position.set(0,0.35,-5.1); inner.add(tailWing);
    var fin=new THREE.Mesh(new THREE.BoxGeometry(0.18,1.9,1.35),orange);
    fin.position.set(0,1.05,-5.1); inner.add(fin);
    var cockpit=new THREE.Mesh(new THREE.SphereGeometry(0.78,16,12),
      new THREE.MeshStandardMaterial({color:0x9fd8e8,roughness:0.12,metalness:0.4,fog:false}));
    cockpit.scale.set(0.92,0.72,1.5); cockpit.position.set(0,0.82,1.35); inner.add(cockpit);
    var prop=new THREE.Group(); prop.position.z=5.05;
    var bladeM=basic(0x232b33);
    var b1=new THREE.Mesh(new THREE.BoxGeometry(0.3,3.6,0.09),bladeM); prop.add(b1);
    var b2=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.3,0.09),bladeM); prop.add(b2);
    var hub=new THREE.Mesh(new THREE.SphereGeometry(0.34,12,10),orange); prop.add(hub);
    inner.add(prop);
    inner.rotation.z=0.1; /* gentle bank */
    /* towed banner, readable from both sides */
    var bannerTex=canvasTex(1600,272,function(ctx,W,H){
      ctx.fillStyle='#ffffff'; roundRect(ctx,4,4,W-8,H-8,36); ctx.fill();
      ctx.fillStyle='#0e9aa8'; roundRect(ctx,4,4,W-8,34,16); ctx.fill();
      ctx.fillStyle='#f2762e'; roundRect(ctx,4,H-38,W-8,34,16); ctx.fill();
      ctx.save(); ctx.translate(118,H/2); ctx.rotate(Math.PI/4);
      ctx.fillStyle='#0e7c86'; ctx.fillRect(-40,-40,80,80); ctx.restore();
      ctx.fillStyle='#ffffff'; ctx.textAlign='center';
      ctx.font='900 62px Outfit,sans-serif'; ctx.fillText('IA',118,H/2+23);
      ctx.textAlign='left'; ctx.fillStyle='#06303a';
      ctx.font='900 118px Outfit,sans-serif';
      ctx.fillText('ISAHAK ALI',232,H/2+8);
      ctx.fillStyle='#0e7c86'; ctx.font='800 56px Outfit,sans-serif';
      ctx.fillText('Web Developer · AI Builder',238,H/2+82);
    });
    /* banner runs along the flight path, so mirror the texture for the
       text to read correctly from both sides of the plane */
    bannerTex.wrapS=THREE.RepeatWrapping; bannerTex.repeat.x=-1;
    var bannerMat=basic(0xffffff,{map:bannerTex,side:THREE.FrontSide});
    var bannerGeo=new THREE.PlaneGeometry(30,5.1,28,1);
    var bannerA=new THREE.Mesh(bannerGeo,bannerMat);
    bannerA.rotation.y=Math.PI/2; bannerA.position.set(0.05,-0.5,-21);
    var bannerB=new THREE.Mesh(bannerGeo,bannerMat);
    bannerB.rotation.y=-Math.PI/2; bannerB.position.set(-0.05,-0.5,-21);
    inner.add(bannerA); inner.add(bannerB);
    var ropePts=[];
    [[0,0.3,-5.4,0,1.9,-6.2],[0,-0.4,-5.4,0,-2.9,-6.2]].forEach(function(r){
      ropePts.push(r[0],r[1],r[2],r[3],r[4],r[5]);
    });
    var ropeGeo=new THREE.BufferGeometry();
    ropeGeo.setAttribute('position',new THREE.Float32BufferAttribute(ropePts,3));
    inner.add(new THREE.LineSegments(ropeGeo,new THREE.LineBasicMaterial({color:0x3c4650,fog:false})));
    plane.userData={prop:prop,bannerGeo:bannerGeo};
    scene.add(noShadow(plane)); sky.plane=plane;
  })();
})();

/* shoreline foam rings */
(function buildFoam(){
  for(var i=0;i<3;i++){
    var ring=new THREE.Mesh(new THREE.RingGeometry(ISLAND_R+2.6,ISLAND_R+4.1,64),
      new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.35,side:THREE.DoubleSide}));
    ring.rotation.x=-Math.PI/2; ring.position.y=-0.85;
    ring.userData.phase=i/3;
    scene.add(ring); animated.foam.push(ring);
  }
})();

/* particle pool (bursts, smoke, dust, sparks) */
var particleTex=canvasTex(128,128,function(ctx){
  var g=ctx.createRadialGradient(64,64,4,64,64,62);
  g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(0.55,'rgba(255,255,255,.55)');
  g.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=g; ctx.fillRect(0,0,128,128);
});
var particles=[];
(function buildParticles(){
  for(var i=0;i<260;i++){
    var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:particleTex,transparent:true,opacity:0,depthWrite:false}));
    sp.visible=false; scene.add(sp);
    particles.push({sp:sp,life:0,maxLife:1,vx:0,vy:0,vz:0,grav:0,grow:0,size:1,baseOpacity:0.8});
  }
})();
var particleIdx=0;
function spawnParticle(x,y,z,vx,vy,vz,life,size,color,opacity,grav,grow){
  var p=particles[particleIdx]; particleIdx=(particleIdx+1)%particles.length;
  p.sp.visible=true; p.sp.position.set(x,y,z);
  p.sp.material.color.setHex(color); p.baseOpacity=opacity; p.sp.material.opacity=opacity;
  p.vx=vx; p.vy=vy; p.vz=vz; p.life=life; p.maxLife=life; p.size=size; p.grav=grav||0; p.grow=grow||0;
  p.sp.scale.set(size,size,1);
}
function spawnBurst(x,y,z,color,count,speed,life,size){
  count=Math.max(2,Math.round(count*particleMul));
  for(var i=0;i<count;i++){
    var a=Math.random()*Math.PI*2, up=Math.random()*0.95+0.25, sp=speed*(0.4+Math.random()*0.85);
    spawnParticle(x,y,z,Math.cos(a)*sp,up*speed*0.75,Math.sin(a)*sp,
      life*(0.6+Math.random()*0.7),size*(0.7+Math.random()*0.7),color,0.95,-7,0.4);
  }
}
function updateParticles(dt){
  for(var i=0;i<particles.length;i++){
    var p=particles[i]; if(p.life<=0)continue;
    p.life-=dt;
    if(p.life<=0){p.sp.visible=false;p.sp.material.opacity=0;continue;}
    p.vy+=p.grav*dt;
    p.sp.position.x+=p.vx*dt; p.sp.position.y+=p.vy*dt; p.sp.position.z+=p.vz*dt;
    if(p.sp.position.y<0.16){p.sp.position.y=0.16;p.vy*=-0.35;}
    var frac=p.life/p.maxLife;
    p.sp.material.opacity=p.baseOpacity*Math.min(1,frac*2.2);
    var sz=p.size*(1+p.grow*(1-frac));
    p.sp.scale.set(sz,sz,1);
  }
}

/* skid marks */
var skids=[], skidIdx=0, skidTimer=0;
(function buildSkids(){
  var geo=new THREE.PlaneGeometry(0.46,1.5);
  for(var i=0;i<150;i++){
    var m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x1c2228,transparent:true,opacity:0,depthWrite:false}));
    m.rotation.x=-Math.PI/2; m.position.y=0.085; m.visible=false; scene.add(m);
    skids.push({m:m,life:0});
  }
})();
function spawnSkid(x,z,heading){
  var s=skids[skidIdx]; skidIdx=(skidIdx+1)%skids.length;
  s.m.visible=true; s.m.position.x=x; s.m.position.z=z;
  s.m.rotation.z=-heading; s.life=5.5; s.m.material.opacity=0.5;
}
function updateSkids(dt){
  for(var i=0;i<skids.length;i++){
    var s=skids[i]; if(s.life<=0)continue;
    s.life-=dt;
    s.m.material.opacity=Math.max(0,Math.min(0.5,s.life*0.22));
    if(s.life<=0)s.m.visible=false;
  }
}

/* DOM confetti */
var confettiCvs=document.getElementById('confetti'), confettiCtx=confettiCvs.getContext('2d'), confettiBits=[];
function sizeConfetti(){confettiCvs.width=window.innerWidth;confettiCvs.height=window.innerHeight;}
sizeConfetti(); window.addEventListener('resize',sizeConfetti);
function launchConfetti(){
  if(reduced)return;
  var cols=['#2ee6c8','#ffd166','#0e9aa8','#ff7d9c','#ffffff','#f2762e'];
  for(var i=0;i<70;i++){
    confettiBits.push({x:window.innerWidth/2+(Math.random()-0.5)*220,y:window.innerHeight*0.22,
      vx:(Math.random()-0.5)*13,vy:-(5+Math.random()*8),w:3.5+Math.random()*4.5,h:5+Math.random()*6,
      rot:Math.random()*6.28,vr:(Math.random()-0.5)*0.35,col:cols[i%cols.length],life:1});
  }
}
function updateConfetti(dt){
  if(!confettiBits.length){confettiCtx.clearRect(0,0,confettiCvs.width,confettiCvs.height);return;}
  confettiCtx.clearRect(0,0,confettiCvs.width,confettiCvs.height);
  confettiBits=confettiBits.filter(function(b){return b.life>0&&b.y<confettiCvs.height+30;});
  confettiBits.forEach(function(b){
    b.vy+=15*dt; b.vx*=0.99; b.x+=b.vx*60*dt*0.32; b.y+=b.vy*60*dt*0.32;
    b.rot+=b.vr; b.life-=dt*0.42;
    confettiCtx.save(); confettiCtx.translate(b.x,b.y); confettiCtx.rotate(b.rot);
    confettiCtx.globalAlpha=Math.max(0,Math.min(1,b.life*1.6));
    confettiCtx.fillStyle=b.col; confettiCtx.fillRect(-b.w/2,-b.h/2,b.w,b.h);
    confettiCtx.restore();
  });
}

/* HUD helpers */
function updateCoinHud(pop){
  document.getElementById('coinCount').textContent=coinsGot+' / '+COIN_TOTAL;
  document.getElementById('coinBar').style.width=(coinsGot/COIN_TOTAL*100)+'%';
  var hud=document.getElementById('coinHud');
  if(pop){hud.classList.remove('pop'); void hud.offsetWidth; hud.classList.add('pop');}
  updateObjective();
}
function updateObjective(){
  var el=document.getElementById('objective');
  if(el)el.textContent='★ '+coinsGot+'/'+COIN_TOTAL+' '+t('stars')+' · ◆ '+Object.keys(visited).length+'/'+ZONES.length+' '+t('zonesWord')+' — '+t('objective')+' · '+t('teleportHint');
}
var bannerTimer=null;
function showZoneBanner(zone){
  document.getElementById('zbKicker').textContent=t('entering');
  document.getElementById('zbTitle').textContent=zone.icon+' '+zone[lang].name;
  var b=document.getElementById('zoneBanner');
  b.classList.add('show');
  clearTimeout(bannerTimer);
  bannerTimer=setTimeout(function(){b.classList.remove('show');},2400);
}
var comboTimer=null;
function showCombo(text){
  var el=document.getElementById('combo');
  el.textContent=text; el.classList.add('show');
  clearTimeout(comboTimer);
  comboTimer=setTimeout(function(){el.classList.remove('show');},1300);
}
function coinSound(){
  beep(1319,0.14,'sine',0.15); beep(1760,0.24,'sine',0.14,0.07);
}
function collectCoin(c){
  c.got=true; c.grp.visible=false; coinsGot++;
  updateCoinHud(true); coinSound();
  spawnBurst(c.x,1.8,c.z,0xffd166,22,5.2,0.75,0.62);
  spawnBurst(c.x,1.8,c.z,0xffffff,10,3.4,0.6,0.42);
  showCombo('★ +1 · '+coinsGot+' / '+COIN_TOTAL);
  if(coinsGot===10)achieve('star10');
  if(coinsGot>=COIN_TOTAL)achieve('starAll');
}

/* minimap */
var mmCtx=document.getElementById('minimap').getContext('2d'), mmTimer=0;
function drawMinimap(){
  drawIslandMap(mmCtx,220,false);
}
document.getElementById('minimapWrap').addEventListener('click',function(){if(started)toggleSheet('mapSheet');});


/* ============================== CAR ============================== */
var car=new THREE.Group(), carBody=new THREE.Group(), wheels=[], frontWheels=[];
(function buildCar(){
  var paint=new THREE.MeshStandardMaterial({color:0x0e9aa8,roughness:0.32,metalness:0.25});
  var paintSilver=new THREE.MeshStandardMaterial({color:0xe2e9ee,roughness:0.3,metalness:0.3});
  /* lower body — rounded via scaled boxes */
  var body=box(2.05,0.72,4.15,paint,0,0.72,0); carBody.add(body);
  var nose=box(1.95,0.55,0.9,paint,0,0.62,-2.25); nose.rotation.x=0.10; carBody.add(nose);
  var tail=box(1.95,0.6,0.7,paint,0,0.78,2.15); carBody.add(tail);
  var stripe=box(0.62,0.1,4.3,paintSilver,0,1.1,-0.1); carBody.add(stripe);
  /* cabin */
  var cabin=box(1.8,0.78,2.05,M.glass,0,1.42,0.28); carBody.add(cabin);
  var roofC=box(1.86,0.16,2.1,paintSilver,0,1.86,0.28); carBody.add(roofC);
  carBody.add(box(0.14,0.72,0.14,paint,-0.88,1.42,-0.72));
  carBody.add(box(0.14,0.72,0.14,paint,0.88,1.42,-0.72));
  carBody.add(box(0.14,0.72,0.14,paint,-0.88,1.42,1.28));
  carBody.add(box(0.14,0.72,0.14,paint,0.88,1.42,1.28));
  /* spoiler */
  carBody.add(box(0.14,0.5,0.14,M.tealDark,-0.8,1.28,2.32));
  carBody.add(box(0.14,0.5,0.14,M.tealDark,0.8,1.28,2.32));
  var wing=box(2.15,0.12,0.62,paintSilver,0,1.56,2.36); wing.rotation.x=-0.14; carBody.add(wing);
  /* bumpers + grille */
  carBody.add(box(2.1,0.42,0.34,paintSilver,0,0.46,-2.62));
  carBody.add(box(2.1,0.42,0.34,paintSilver,0,0.5,2.48));
  carBody.add(box(1.25,0.34,0.1,M.tealDark,0,0.72,-2.72));
  /* headlights / taillights */
  var headM=new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xffe9a8,emissiveIntensity:0.5});
  lampMats.push(headM);
  [-0.68,0.68].forEach(function(x){
    var h=ball(0.21,headM,x,0.82,-2.66); h.scale.z=0.55; carBody.add(h);
    var tl=box(0.5,0.2,0.1,new THREE.MeshStandardMaterial({color:0xe05252,emissive:0xc22e2e,emissiveIntensity:0.55}),x,0.9,2.52);
    carBody.add(tl);
  });
  /* IA plate */
  var plate=signPlane(1.15,0.42,"IA · 03",null,"#ffffff","#06303a","#0e9aa8");
  plate.position.set(0,0.52,2.67); carBody.add(plate);
  /* mirrors */
  carBody.add(box(0.34,0.22,0.12,paint,-1.12,1.42,-0.62));
  carBody.add(box(0.34,0.22,0.12,paint,1.12,1.42,-0.62));
  /* exhausts */
  [-0.55,0.55].forEach(function(x){
    var ex=cyl(0.11,0.13,0.4,M.silver,x,0.34,2.62,10); ex.rotation.x=Math.PI/2; carBody.add(ex);
  });
  /* wheels */
  function wheel(x,z,front){
    var pivot=new THREE.Group(); pivot.position.set(x,0.52,z);
    var spin=new THREE.Group();
    var tyre=new THREE.Mesh(new THREE.CylinderGeometry(0.52,0.52,0.42,20),M.tyre);
    tyre.rotation.z=Math.PI/2; tyre.castShadow=true; spin.add(tyre);
    var hub=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.27,0.46,14),paintSilver);
    hub.rotation.z=Math.PI/2; spin.add(hub);
    for(var sp=0;sp<3;sp++){
      var spoke=box(0.47,0.11,0.11,M.tealDark,0,0,0);
      spoke.rotation.x=sp*Math.PI/3; spin.add(spoke);
    }
    pivot.add(spin); carBody.add(pivot);
    wheels.push(spin); if(front)frontWheels.push(pivot);
    return pivot;
  }
  wheel(-1.02,-1.62,true); wheel(1.02,-1.62,true);
  wheel(-1.02,1.62,false); wheel(1.02,1.62,false);
  car.add(carBody);
  car.position.set(0,0,42);
  scene.add(car);
})();
/* headlight beam for night */
var headBeam=new THREE.SpotLight(0xffe9b0,0,55,0.62,0.5,1.2);
scene.add(headBeam); scene.add(headBeam.target);

/* boost flames */
var flames=[];
[-0.55,0.55].forEach(function(x){
  var f=cone(0.24,1.7,new THREE.MeshBasicMaterial({color:0x35d6e8,transparent:true,opacity:0.85}),x,0.34,3.55,10);
  f.rotation.x=-Math.PI/2; f.visible=false; carBody.add(f); flames.push(f);
});


/* ============================== VEHICLES ============================== */
var VEHICLE_STATS={
  car:{max:38,boostMax:58,accel:30,turn:1.7,grip:7.5,driftGrip:1.15,jump:11.2,lean:1,label:'Car'},
  bike:{max:44,boostMax:66,accel:36,turn:2.1,grip:8.5,driftGrip:1.5,jump:12.4,lean:2.4,label:'Motorbike'},
  rover:{max:30,boostMax:46,accel:24,turn:1.35,grip:10,driftGrip:2.2,jump:13.2,lean:0.55,label:'Robot Rover'}
};
var currentVehicle='car', activeBody=carBody, activeWheels=wheels, activeFront=frontWheels, activeFlames=flames;
var vehicleBodies={car:carBody};
function vehicleWheel(parent,x,y,z,r,w,front,list,frontList){
  var pivot=new THREE.Group(); pivot.position.set(x,y,z);
  var spin=new THREE.Group();
  var tyre=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,20),M.tyre);
  tyre.rotation.z=Math.PI/2; tyre.castShadow=true; spin.add(tyre);
  var hub=new THREE.Mesh(new THREE.CylinderGeometry(r*0.48,r*0.48,w+0.05,14),M.silver);
  hub.rotation.z=Math.PI/2; spin.add(hub);
  for(var sp=0;sp<3;sp++){
    var spoke=box(w+0.06,r*0.2,r*0.2,M.tealDark,0,0,0);
    spoke.rotation.x=sp*Math.PI/3; spin.add(spoke);
  }
  pivot.add(spin); parent.add(pivot);
  list.push(spin); if(front)frontList.push(pivot);
  return pivot;
}
function addFlames(parent,y,z,spread){
  var list=[];
  [-spread,spread].forEach(function(x){
    var f=cone(0.22,1.6,new THREE.MeshBasicMaterial({color:0x35d6e8,transparent:true,opacity:0.85}),x,y,z,10);
    f.rotation.x=-Math.PI/2; f.visible=false; parent.add(f); list.push(f);
  });
  return list;
}
/* --- motorbike + rider --- */
var bikeBody=new THREE.Group(), bikeWheels=[], bikeFront=[];
(function buildBike(){
  var paint=new THREE.MeshStandardMaterial({color:0xe05252,roughness:0.3,metalness:0.25});
  var dark=new THREE.MeshStandardMaterial({color:0x22282e,roughness:0.55,metalness:0.3});
  vehicleWheel(bikeBody,0,0.56,-1.55,0.56,0.3,true,bikeWheels,bikeFront);
  vehicleWheel(bikeBody,0,0.56,1.5,0.56,0.36,false,bikeWheels,bikeFront);
  /* frame + tank + fairing */
  var tank=ball(0.52,paint,0,1.18,-0.35); tank.scale.set(0.82,0.72,1.7); bikeBody.add(tank);
  var fairing=cone(0.55,1.7,paint,0,1.02,-1.35,10);
  fairing.rotation.x=-Math.PI/2.25; fairing.scale.set(0.9,1,0.75); bikeBody.add(fairing);
  var screen=box(0.62,0.72,0.08,M.glass,0,1.62,-1.28); screen.rotation.x=-0.5; bikeBody.add(screen);
  bikeBody.add(box(0.52,0.22,1.25,dark,0,1.22,0.72)); /* seat */
  var tailB=box(0.44,0.3,0.85,paint,0,1.32,1.42); tailB.rotation.x=0.22; bikeBody.add(tailB);
  bikeBody.add(box(0.62,0.5,1.15,dark,0,0.72,0.15)); /* engine */
  var forkL=cyl(0.06,0.06,1.65,M.silver,-0.2,1.05,-1.48,8); forkL.rotation.x=0.42; bikeBody.add(forkL);
  var forkR=cyl(0.06,0.06,1.65,M.silver,0.2,1.05,-1.48,8); forkR.rotation.x=0.42; bikeBody.add(forkR);
  var bars=cyl(0.05,0.05,1.25,dark,0,1.72,-1.02,8); bars.rotation.z=Math.PI/2; bikeBody.add(bars);
  bikeBody.add(box(0.3,0.2,0.08,dark,-0.72,1.88,-1.02));
  bikeBody.add(box(0.3,0.2,0.08,dark,0.72,1.88,-1.02));
  var exhaust=cyl(0.13,0.16,1.35,M.silver,0.42,0.62,0.95,10); exhaust.rotation.x=Math.PI/2; bikeBody.add(exhaust);
  var headM2=new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xffe9a8,emissiveIntensity:0.7});
  lampMats.push(headM2);
  var hl=ball(0.19,headM2,0,1.18,-1.98); hl.scale.z=0.55; bikeBody.add(hl);
  bikeBody.add(box(0.42,0.16,0.1,new THREE.MeshStandardMaterial({color:0xe05252,emissive:0xc22e2e,emissiveIntensity:0.7}),0,1.42,1.86));
  /* rider */
  var suit=new THREE.MeshStandardMaterial({color:0x0e7c86,roughness:0.6});
  var torso=box(0.62,0.95,0.42,suit,0,1.95,0.28); torso.rotation.x=0.52; bikeBody.add(torso);
  var helmet=ball(0.4,new THREE.MeshStandardMaterial({color:0xf2f5f7,roughness:0.25,metalness:0.2}),0,2.52,-0.28);
  bikeBody.add(helmet);
  var visor=box(0.56,0.24,0.3,M.glass,0,2.52,-0.58); bikeBody.add(visor);
  [-1,1].forEach(function(side){
    var arm=cyl(0.11,0.13,1.05,suit,side*0.48,1.95,-0.45,8);
    arm.rotation.x=1.0; arm.rotation.z=side*0.35; bikeBody.add(arm);
    var leg=cyl(0.14,0.16,1.1,dark,side*0.42,1.05,0.45,8);
    leg.rotation.x=-0.55; bikeBody.add(leg);
  });
  bikeBody.visible=false;
  car.add(bikeBody);
  vehicleBodies.bike=bikeBody;
  bikeBody.userData.flames=addFlames(bikeBody,0.62,2.35,0.0);
})();
/* --- robot rover --- */
var roverBody=new THREE.Group(), roverWheels=[], roverFront=[];
(function buildRover(){
  var shell=new THREE.MeshStandardMaterial({color:0xe8edf1,roughness:0.35,metalness:0.45});
  var accent=new THREE.MeshStandardMaterial({color:0xf2762e,roughness:0.45,metalness:0.2});
  [-1.08,1.08].forEach(function(x){
    [-1.55,0,1.55].forEach(function(z,i){
      vehicleWheel(roverBody,x,0.55,z,0.55,0.42,i===0,roverWheels,roverFront);
      var armLeg=box(0.22,0.22,1.5,M.silver,x*0.82,0.95,z*0.55);
      armLeg.rotation.x=z===0?0:(z<0?0.5:-0.5); roverBody.add(armLeg);
    });
  });
  roverBody.add(box(1.9,0.85,3.3,shell,0,1.28,0));
  roverBody.add(box(2.0,0.28,3.45,accent,0,0.82,0));
  var deck=box(1.7,0.16,2.2,new THREE.MeshStandardMaterial({color:0x14406e,roughness:0.3,metalness:0.5}),0,1.82,0.45);
  roverBody.add(deck);
  for(var gi=0;gi<4;gi++)roverBody.add(box(1.66,0.05,0.07,M.silver,0,1.92,-0.35+gi*0.55));
  /* camera mast + head */
  roverBody.add(cyl(0.11,0.14,1.5,M.silver,0,2.55,-1.15,10));
  var head=box(1.15,0.62,0.55,shell,0,3.45,-1.15); roverBody.add(head);
  [-0.3,0.3].forEach(function(x){
    var eye=ball(0.17,new THREE.MeshStandardMaterial({color:0x12c2b2,emissive:0x0e9aa8,emissiveIntensity:1.2}),x,3.5,-1.46);
    eye.scale.z=0.55; roverBody.add(eye);
  });
  var ant=cyl(0.035,0.035,1.7,M.silver,0.72,2.9,1.25,6); roverBody.add(ant);
  var dish=cone(0.55,0.4,shell,0.72,3.85,1.25,14); dish.rotation.x=-0.7; roverBody.add(dish);
  var beaconR=ball(0.15,new THREE.MeshStandardMaterial({color:0xffd166,emissive:0xf2a541,emissiveIntensity:1.4}),0,3.92,-1.15);
  roverBody.add(beaconR); roverBody.userData.beacon=beaconR;
  /* robot arm */
  var armBase=cyl(0.3,0.36,0.5,accent,-0.95,1.55,-1.35,12); roverBody.add(armBase);
  var arm1=box(0.24,1.35,0.24,shell,-1.25,2.15,-1.6); arm1.rotation.z=0.5; arm1.rotation.x=-0.4; roverBody.add(arm1);
  var arm2=box(0.2,1.2,0.2,shell,-1.75,1.75,-2.05); arm2.rotation.x=0.9; roverBody.add(arm2);
  roverBody.add(box(0.42,0.18,0.42,accent,-1.75,1.28,-2.45));
  roverBody.visible=false;
  car.add(roverBody);
  vehicleBodies.rover=roverBody;
  roverBody.userData.flames=addFlames(roverBody,0.85,2.45,0.55);
})();
carBody.userData.flames=flames;
function setVehicle(v,announce){
  if(!VEHICLE_STATS[v])return;
  currentVehicle=v;
  Object.keys(vehicleBodies).forEach(function(k){vehicleBodies[k].visible=k===v;});
  activeBody=vehicleBodies[v];
  activeWheels=v==='bike'?bikeWheels:v==='rover'?roverWheels:wheels;
  activeFront=v==='bike'?bikeFront:v==='rover'?roverFront:frontWheels;
  activeFlames=activeBody.userData.flames||flames;
  document.querySelectorAll('[data-vehicle]').forEach(function(b){
    var on=b.getAttribute('data-vehicle')===v;
    b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false');
  });
  if(announce!==false&&started){
    showCombo('◆ '+t(v==='car'?'vehCar':v==='bike'?'vehBike':'vehRover'));
    beep(660,0.16,'sine',0.13); beep(880,0.2,'sine',0.12,0.09);
    spawnBurst(P.x,1.4,P.z,0x2ee6c8,18,4.6,0.65,0.55);
  }
}
document.querySelectorAll('[data-vehicle]').forEach(function(b){
  b.addEventListener('click',function(){setVehicle(b.getAttribute('data-vehicle'));});
});
window.addEventListener('keydown',function(e){
  if(e.code==='KeyV'&&!e.repeat&&started&&!document.querySelector('.sheet.open')){
    var order=['car','bike','rover'];
    setVehicle(order[(order.indexOf(currentVehicle)+1)%3]);
  }
});

/* ============================== AUDIO ============================== */
var AC=null,engineOsc=null,engineGain=null,engineFilter=null,skidGain=null;
function initAudio(){
  if(AC||!window.AudioContext&&!window.webkitAudioContext) { if(AC&&AC.state==='suspended')AC.resume(); return; }
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    engineOsc=AC.createOscillator(); engineOsc.type='sawtooth'; engineOsc.frequency.value=55;
    var sub=AC.createOscillator(); sub.type='square'; sub.frequency.value=28;
    engineFilter=AC.createBiquadFilter(); engineFilter.type='lowpass'; engineFilter.frequency.value=420;
    engineGain=AC.createGain(); engineGain.gain.value=0;
    engineOsc.connect(engineFilter); sub.connect(engineFilter);
    engineFilter.connect(engineGain); engineGain.connect(AC.destination);
    engineOsc.start(); sub.start();
    engineOsc._sub=sub;
    var noiseBuf=AC.createBuffer(1,AC.sampleRate*1.2,AC.sampleRate);
    var nd=noiseBuf.getChannelData(0);
    for(var ni=0;ni<nd.length;ni++)nd[ni]=Math.random()*2-1;
    var noise=AC.createBufferSource(); noise.buffer=noiseBuf; noise.loop=true;
    var bp=AC.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=950; bp.Q.value=1.4;
    skidGain=AC.createGain(); skidGain.gain.value=0;
    noise.connect(bp); bp.connect(skidGain); skidGain.connect(AC.destination);
    noise.start();
  }catch(e){AC=null;}
}
function beep(freq,dur,type,vol,when){
  if(!AC||!soundOn)return;
  var o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+(when||0);
  o.type=type||'sine'; o.frequency.value=freq;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(vol||0.16,t0+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0+dur+0.05);
}
function hornSound(){beep(392,0.42,'square',0.10);beep(494,0.42,'square',0.10);}
function chime(){beep(784,0.22,'sine',0.15);beep(1047,0.3,'sine',0.15,0.11);beep(1319,0.42,'sine',0.13,0.22);}

/* ============================== STATE & INPUT ============================== */
var P={x:0,z:42,y:0,heading:0,speed:0,vx:0,vz:0,steer:0,vy:0,airborne:false,tilt:0,drifting:false,slip:0,surface:1};
var input={gas:false,brake:false,left:false,right:false,boost:false,drift:false};
var camYaw=0,camDist=isPhone?26.5:19.5,camHeight=isPhone?12:9.2,dragging=false;
var camYawT=0,camDistT=camDist,camHeightT=camHeight;
function camDefaults(){
  var phone=Math.min(window.innerWidth,window.innerHeight)<640;
  return {dist:phone?26.5:19.5,height:phone?12:9.2};
}
function clampCam(){
  camDistT=Math.max(8.5,Math.min(38,camDistT));
  camHeightT=Math.max(3.5,Math.min(22,camHeightT));
}
/* Reset only when the user asks (button / C key) — never automatically.
   Yaw target takes the shortest way back so it glides, not spins. */
function resetCamera(){
  var d=camDefaults();
  camYawT=Math.round(camYaw/(Math.PI*2))*Math.PI*2;
  camDistT=d.dist; camHeightT=d.height;
  if(started)showCombo('◎ '+t('resetCamera'));
}
function clearInputs(){
  for(var k in input)input[k]=false;
  document.querySelectorAll('.ctl.on').forEach(function(el){el.classList.remove('on');});
  if(typeof pointers!=='undefined'){pointers={};lastPinch=0;lastPinchMid=null;gesturePointers=0;downPos=null;}
  dragging=false; syncButtons();
}
function silenceAudio(){
  if(engineGain)engineGain.gain.value=0;
  if(skidGain)skidGain.gain.value=0;
}
window.addEventListener('blur',function(){clearInputs();silenceAudio();});
document.addEventListener('visibilitychange',function(){
  if(document.hidden){clearInputs();silenceAudio();}
  else if(AC&&AC.state==='suspended'&&started)AC.resume();
});
var currentZone=null,panelDismissedFor=null,visited={},achieved={};
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var keyMap={KeyW:'gas',ArrowUp:'gas',KeyS:'brake',ArrowDown:'brake',KeyA:'left',ArrowLeft:'left',
  KeyD:'right',ArrowRight:'right',ShiftLeft:'boost',ShiftRight:'boost',KeyX:'drift',ControlLeft:'drift',ControlRight:'drift'};
window.addEventListener('keydown',function(e){
  if((e.ctrlKey||e.metaKey||e.altKey)&&e.code!=='ControlLeft'&&e.code!=='ControlRight')return;
  if(e.code==='Escape'&&document.getElementById('pdfSheet').classList.contains('open')){closePdf();return;}
  var anyOpen=document.querySelector('.sheet.open');
  if((e.code==='KeyP'||e.code==='Escape')&&!e.repeat){
    if(anyOpen&&!(anyOpen.id==='pauseSheet'))closeSheets();
    else if(started)togglePause();
    return;
  }
  if(e.code==='KeyM'&&!e.repeat&&started){
    if(!anyOpen||anyOpen.id==='mapSheet')toggleSheet('mapSheet');
    return;
  }
  if(!started||anyOpen)return; /* driving keys stay inert behind sheets */
  if(e.code==='Space'){e.preventDefault(); if(!e.repeat)doJump();}
  if(keyMap[e.code]){input[keyMap[e.code]]=true; if(e.code.indexOf('Arrow')===0)e.preventDefault();}
  if(e.code==='KeyH'&&!e.repeat)doHorn();
  if(e.code==='KeyR'&&!e.repeat)resetCar();
  if(e.code==='KeyC'&&!e.repeat)resetCamera();
  syncButtons();
});
window.addEventListener('keyup',function(e){
  if(keyMap[e.code])input[keyMap[e.code]]=false;
  syncButtons();
});
function bindHold(id,prop,action){
  var el=document.getElementById(id),active={};
  function on(e){e.preventDefault();
    try{el.setPointerCapture(e.pointerId);}catch(err){}
    active[e.pointerId]=1; el.classList.add('on');
    if(action)action(); else input[prop]=true;}
  function off(e){e.preventDefault(); delete active[e.pointerId];
    if(Object.keys(active).length)return;
    el.classList.remove('on');
    if(prop)input[prop]=false;}
  el.addEventListener('pointerdown',on);
  el.addEventListener('pointerup',off);
  el.addEventListener('pointercancel',off);
  el.addEventListener('lostpointercapture',off);
  el.addEventListener('contextmenu',function(e){e.preventDefault();});
}
bindHold('btnGas','gas'); bindHold('btnBrake','brake');
bindHold('btnLeft','left'); bindHold('btnRight','right');
bindHold('btnBoost','boost');
bindHold('btnDrift','drift');
bindHold('btnJump',null,function(){doJump();});
bindHold('btnHorn',null,function(){doHorn();});
bindHold('btnReset',null,function(){resetCar();});
/* Phone only: boost/drift/jump/horn/reset live behind the ••• toggle
   so the drive controls stay left/right/brake/gas. */
var moreBtn=document.getElementById('moreBtn');
function setExtraCtls(on){
  document.body.classList.toggle('showExtra',!!on);
  moreBtn.setAttribute('aria-expanded',on?'true':'false');
  if(!on){input.boost=false;input.drift=false;syncButtons();}
}
moreBtn.addEventListener('click',function(){
  setExtraCtls(!document.body.classList.contains('showExtra'));
});
function syncButtons(){
  var map={btnGas:'gas',btnBrake:'brake',btnLeft:'left',btnRight:'right',btnBoost:'boost',btnDrift:'drift'};
  for(var id in map)document.getElementById(id).classList.toggle('on',!!input[map[id]]);
}
/* camera drag + pinch zoom + tap/click interactives */
var pointers={},lastPinch=0,lastPinchMid=null,downPos=null,downTime=0,movedDist=0,gesturePointers=0;
var cvs=renderer.domElement;
var hoverTip=document.getElementById('hoverTip');
function setBodyClass(name,on){
  if(document.body.classList.contains(name)!==on)document.body.classList.toggle(name,on);
}
function hideHover(){
  hoverTip.classList.remove('show');
  setBodyClass('cur-pointer',false);
}
function positionHoverTip(cx,cy){
  hoverTip.style.left=Math.max(76,Math.min(window.innerWidth-76,cx))+'px';
  hoverTip.style.top=Math.max(44,cy)+'px';
}
/* ---- custom cursor state: one place owns every cursor class, classes
   only change when the state actually changes (no flicker), and the
   native cursor stays visible at all times as the fallback. ---- */
var finePointer=window.matchMedia('(hover:hover) and (pointer:fine)');
var cursorRing=document.getElementById('cursorRing');
var lastMouse=null,lastCursorTarget=null;
var ringX=-100,ringY=-100,ringTX=-100,ringTY=-100,ringRaf=0;
function ringStep(){
  ringRaf=0;
  ringX+=(ringTX-ringX)*0.16; ringY+=(ringTY-ringY)*0.16;
  if(Math.abs(ringTX-ringX)<0.1&&Math.abs(ringTY-ringY)<0.1){ringX=ringTX;ringY=ringTY;}
  cursorRing.style.transform='translate3d('+ringX+'px,'+ringY+'px,0)';
  if(ringX!==ringTX||ringY!==ringTY)ringRaf=requestAnimationFrame(ringStep);
}
function moveRing(x,y,snap){
  ringTX=x; ringTY=y;
  if(snap){ringX=x;ringY=y;cursorRing.style.transform='translate3d('+x+'px,'+y+'px,0)';}
  else if(!ringRaf)ringRaf=requestAnimationFrame(ringStep);
}
function refreshCursorEl(el){
  var clickEl=(el&&el.closest)?el.closest('a,button,[role="button"],label,summary'):null;
  var clickable=!!clickEl&&!clickEl.disabled;
  setBodyClass('cur-clickable',clickable);
  setBodyClass('cur-canvas',el===cvs&&!clickable);
  if(el!==cvs)hideHover();
  return el;
}
function refreshCursorAt(x,y){
  if(!finePointer.matches)return null;
  lastCursorTarget=refreshCursorEl(document.elementFromPoint(x,y));
  return lastCursorTarget;
}
function cursorOff(){
  setBodyClass('cur-on',false); setBodyClass('cur-clickable',false);
  setBodyClass('cur-canvas',false); setBodyClass('cur-down',false);
  setBodyClass('cur-grabbing',false); hideHover(); lastCursorTarget=null;
}
window.addEventListener('pointermove',function(e){
  if(e.pointerType!=='mouse'||!finePointer.matches)return;
  lastMouse={x:e.clientX,y:e.clientY};
  var wasOn=document.body.classList.contains('cur-on');
  setBodyClass('cur-on',true);
  moveRing(e.clientX,e.clientY,!wasOn);
  if(document.body.classList.contains('cur-grabbing'))return;
  if(e.target!==lastCursorTarget){lastCursorTarget=e.target;refreshCursorEl(e.target);}
},{passive:true});
window.addEventListener('pointerdown',function(e){
  if(e.pointerType!=='mouse'||!finePointer.matches)return;
  lastMouse={x:e.clientX,y:e.clientY};
  setBodyClass('cur-on',true); setBodyClass('cur-down',true);
  moveRing(e.clientX,e.clientY,false);
},{passive:true});
function cursorUp(e){
  if(e.pointerType!=='mouse')return;
  setBodyClass('cur-down',false);
  if(Object.keys(pointers).length===0)setBodyClass('cur-grabbing',false);
}
window.addEventListener('pointerup',cursorUp,{passive:true});
window.addEventListener('pointercancel',cursorUp,{passive:true});
document.addEventListener('mouseleave',cursorOff);
window.addEventListener('blur',cursorOff);
document.addEventListener('visibilitychange',function(){if(document.hidden)cursorOff();});
/* Sheets opening / the island moving under a still mouse change what is
   under the cursor without a pointermove — re-check periodically so the
   cursor state is never stale. */
setInterval(function(){
  if(!finePointer.matches||!lastMouse||!document.body.classList.contains('cur-on'))return;
  if(document.body.classList.contains('cur-grabbing'))return;
  var el=refreshCursorAt(lastMouse.x,lastMouse.y);
  if(el===cvs&&started&&!dragging)hoverPick(lastMouse.x,lastMouse.y);
},160);
cvs.addEventListener('pointerdown',function(e){
  if(e.pointerType==='mouse'&&e.button>2)return;
  try{cvs.setPointerCapture(e.pointerId);}catch(err){}
  if(Object.keys(pointers).length===0){
    downPos={x:e.clientX,y:e.clientY}; downTime=performance.now(); movedDist=0;
  }
  pointers[e.pointerId]={x:e.clientX,y:e.clientY};
  gesturePointers=Math.max(gesturePointers,Object.keys(pointers).length);
  dragging=true;
  hideHover();
  if(e.pointerType==='mouse'){
    setBodyClass('cur-on',true); setBodyClass('cur-grabbing',true);
    setBodyClass('cur-clickable',false); setBodyClass('cur-canvas',true);
  }
});
cvs.addEventListener('pointermove',function(e){
  if(!pointers[e.pointerId]){
    /* mouse hover (no button held): pointer cursor + label over tappables */
    if(e.pointerType==='mouse'&&started){
      if(hoverTip.classList.contains('show'))positionHoverTip(e.clientX,e.clientY);
      hoverPick(e.clientX,e.clientY);
    }
    return;
  }
  var prev=pointers[e.pointerId];
  var dx=e.clientX-prev.x, dy=e.clientY-prev.y;
  pointers[e.pointerId]={x:e.clientX,y:e.clientY};
  movedDist+=Math.abs(dx)+Math.abs(dy);
  var ids=Object.keys(pointers);
  if(ids.length===2){
    var a=pointers[ids[0]],b=pointers[ids[1]];
    var d=Math.hypot(a.x-b.x,a.y-b.y);
    var mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    if(lastPinch>0){
      camDistT-=(d-lastPinch)*0.055;                 /* pinch zoom */
      if(lastPinchMid){                              /* two-finger drag orbits too */
        camYawT-=(mid.x-lastPinchMid.x)*0.0052;
        camHeightT+=(mid.y-lastPinchMid.y)*0.045;
      }
      clampCam();
    }
    lastPinch=d; lastPinchMid=mid;
  }else if(ids.length===1&&movedDist>4){
    /* only orbit once the gesture is clearly a drag, so taps stay taps.
       The angle/height stay exactly where the user leaves them. */
    camYawT-=dx*0.0052;
    camHeightT+=dy*0.045;
    clampCam();
  }
});
function endPointer(e,isCancel){
  /* a tap: one finger, barely moved, reasonably quick — generous enough
     for thumbs, strict enough not to fire after a camera drag/pinch */
  var wasTap=!isCancel&&downPos&&gesturePointers===1&&movedDist<14
    &&performance.now()-downTime<700&&Object.keys(pointers).length===1;
  delete pointers[e.pointerId];
  if(Object.keys(pointers).length<2){lastPinch=0;lastPinchMid=null;}
  if(Object.keys(pointers).length===0){dragging=false;gesturePointers=0;downPos=null;}
  if(e.pointerType==='mouse'&&Object.keys(pointers).length===0){
    setBodyClass('cur-grabbing',false); setBodyClass('cur-down',false);
    if(wasTap)hideHover();
    else if(started&&!isCancel)hoverPick(e.clientX,e.clientY,true);
  }
  if(wasTap&&started){
    pickInteractive(e.clientX,e.clientY);
    if(e.pointerType==='mouse')refreshCursorAt(e.clientX,e.clientY);
  }
}
cvs.addEventListener('pointerup',function(e){endPointer(e,false);});
cvs.addEventListener('pointercancel',function(e){endPointer(e,true);});
cvs.addEventListener('pointerleave',hideHover);
cvs.addEventListener('contextmenu',function(e){e.preventDefault();});
cvs.addEventListener('gesturestart',function(e){e.preventDefault();});
cvs.addEventListener('wheel',function(e){
  e.preventDefault();
  if(!started)return;
  var delta=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);
  camDistT+=delta*(e.ctrlKey?0.012:0.02);   /* ctrl = trackpad pinch */
  clampCam();
  if(lastMouse&&started&&!dragging)hoverPick(lastMouse.x,lastMouse.y,true);
},{passive:false});
var raycaster=new THREE.Raycaster();
/* Raycast a screen point against tappable 3D objects. Boards with
   userData.regions (the profile billboard) resolve the exact icon/pill
   under the finger from the hit UV; everything else is whole-object. */
function pickAt(cx,cy){
  var mouse=new THREE.Vector2((cx/window.innerWidth)*2-1,-(cy/window.innerHeight)*2+1);
  raycaster.setFromCamera(mouse,camera);
  var hits=raycaster.intersectObjects(interactives,true);
  for(var i=0;i<hits.length;i++){
    var hit=hits[i],o=hit.object;
    while(o&&!o.userData.url&&!o.userData.action&&!o.userData.regions)o=o.parent;
    if(!o)continue;
    if(o.userData.regions&&hit.uv){
      var px=hit.uv.x*o.userData.canvasW, py=(1-hit.uv.y)*o.userData.canvasH;
      for(var r=0;r<o.userData.regions.length;r++){
        var rg=o.userData.regions[r];
        if(px>=rg.x&&px<=rg.x+rg.w&&py>=rg.y&&py<=rg.y+rg.h)
          return {url:rg.url,label:rg.label,point:hit.point};
      }
      return {action:o.userData.action,label:o.userData.label,point:hit.point};
    }
    if(o.userData.url)return {url:o.userData.url,label:o.userData.label,point:hit.point};
    if(o.userData.action)return {action:o.userData.action,zoneId:o.userData.zoneId,label:o.userData.label,point:hit.point};
  }
  return null;
}
var hoverLast=0;
function hoverPick(cx,cy,force){
  var now=performance.now();
  if(!force&&now-hoverLast<24)return;
  hoverLast=now;
  var hit=pickAt(cx,cy);
  if(hit){
    setBodyClass('cur-pointer',true);
    if(hit.label){
      if(hoverTip.textContent!==hit.label)hoverTip.textContent=hit.label;
      positionHoverTip(cx,cy);
      hoverTip.classList.add('show');
    }else hoverTip.classList.remove('show');
  }else hideHover();
}
var lastPickKey='',lastPickAt=0;
function pickInteractive(cx,cy){
  var hit=pickAt(cx,cy);
  if(!hit)return;
  var key=(hit.url||hit.action||'')+'|'+(hit.zoneId||'');
  var now=performance.now();
  if(key===lastPickKey&&now-lastPickAt<700)return;
  lastPickKey=key; lastPickAt=now;
  if(hit.point)spawnBurst(hit.point.x,hit.point.y,hit.point.z,0x2ee6c8,16,4.2,0.7,0.5);
  beep(880,0.14,'sine',0.1); beep(1175,0.18,'sine',0.08,0.07);
  if(hit.url){
    if(hit.url.indexOf('mailto:')===0||hit.url.indexOf('tel:')===0){
      var a=document.createElement('a'); a.href=hit.url;
      document.body.appendChild(a); a.click(); a.remove();
    }else window.open(hit.url,'_blank','noopener');
    return;
  }
  if(hit.action==='profile'||hit.action==='list'){toggleSheet('listSheet');return;}
  if(hit.action==='zone'&&hit.zoneId){
    for(var i=0;i<ZONES.length;i++){
      if(ZONES[i].id===hit.zoneId){
        teleport(ZONES[i]);            /* car jumps to the zone approach */
        showZonePanel(ZONES[i]);       /* and its panel opens right away */
        spawnBurst(P.x,1.6,P.z,0x2ee6c8,24,5.5,0.8,0.6);
        break;
      }
    }
  }
}
window.addEventListener('resize',function(){
  fitCamera();
  renderer.setSize(window.innerWidth,window.innerHeight);
});

/* ============================== ACTIONS ============================== */
function achieve(id){
  if(achieved[id])return; achieved[id]=true;
  var toast=document.getElementById('toast');
  document.getElementById('toastMsg').textContent=ACH[lang][id]||id;
  toast.classList.add('show'); chime(); launchConfetti();
  spawnBurst(P.x,2.6,P.z,0x2ee6c8,26,6,0.9,0.6);
  clearTimeout(achieve._tm);
  achieve._tm=setTimeout(function(){toast.classList.remove('show');},3200);
}
function doJump(){
  if(!started||paused||countdownT>0||P.airborne||P.y>0.05)return;
  P.vy=VEHICLE_STATS[currentVehicle].jump; P.airborne=true; airTime=0; achieve('jump');
  spawnBurst(P.x,0.4,P.z,0xd9e8dd,12,3.4,0.55,0.85);
  beep(330,0.18,'sine',0.1);
}
function doHorn(){ if(!started)return; initAudio(); hornSound(); achieve('horn'); }
function snapCamera(){
  var ang=P.heading+Math.PI+camYaw;
  camPos.set(P.x+Math.sin(ang)*camDist,camHeight+P.y*0.55,P.z+Math.cos(ang)*camDist);
  lastCarX=P.x; lastCarY=P.y; lastCarZ=P.z;
}
function resetCar(){
  var z=currentZone||ZONES[0];
  var ang=Math.atan2(z.x,z.z);
  P.x=z.x-Math.sin(ang)*9; P.z=z.z-Math.cos(ang)*9;
  if(z.id==='home'){P.x=0;P.z=42;}
  P.y=0;P.vy=0;P.speed=0;P.vx=0;P.vz=0;P.airborne=false;
  P.heading=Math.atan2(-(z.x-P.x),-(z.z-P.z))+Math.PI;
  snapCamera(); /* keep the user's camera angle & zoom */
}
function teleport(zone){
  var ang=Math.atan2(zone.x,zone.z);
  P.x=zone.x-Math.sin(ang)*10; P.z=zone.z-Math.cos(ang)*10;
  P.y=0;P.vy=0;P.speed=0;P.vx=0;P.vz=0;P.airborne=false;
  P.heading=Math.atan2(zone.x-P.x,zone.z-P.z);
  snapCamera();
  panelDismissedFor=null;
  closeSheets();
  currentZone=zone; visited[zone.id]=true;
  document.getElementById('zoneName').textContent=zone[lang].name;
  showZonePanel(zone); showZoneBanner(zone); updateObjective();
}

/* ============================== UI: PANEL / MAP / LIST ============================== */
var panel=document.getElementById('panel');
document.getElementById('panelClose').addEventListener('click',function(){
  panel.classList.remove('show');
  if(currentZone)panelDismissedFor=currentZone.id;
});
function panelLinksFor(zone){
  var wrap=document.getElementById('panelLinks'); wrap.innerHTML='';
  function addLink(label,url,alt){
    var a=document.createElement('a');
    a.className='plink'+(alt?' alt':''); a.textContent=label;
    a.href=url; if(url.indexOf('mailto:')!==0){a.target='_blank';a.rel='noopener';}
    wrap.appendChild(a); return a;
  }
  if(zone.id==='projects'){
    PROJECTS.forEach(function(p){
      if(p.url){
        var a=addLink((lang==='bn'?p.bn:p.name)+' ↗',p.url);
        a.innerHTML='<span class="chip" style="color:'+p.color+'">'+logoSVG(p.id,p.color,'#ffffff')
          +'</span><span>'+(lang==='bn'?p.bn:p.name)+' ↗</span>';
      }
    });
  }else if(zone.id==='socials'){
    SOCIALS.forEach(function(s){
      var a=addLink(s.name+' ↗',s.url);
      a.style.background=s.color;
      if(s.name==='WhatsApp')a.style.color='#06351c';
      a.innerHTML='<span class="chip" style="background:rgba(255,255,255,.92)">'
        +brandSVG(s.name,s.color,'#ffffff')+'</span><span>'+s.name+' ↗</span>';
    });
  }else if(zone.id==='contact'){
    var wa=addLink('WhatsApp · '+WHATSAPP,WHATSAPP_URL);
    wa.style.background='#25d366'; wa.style.color='#06351c';
    wa.innerHTML='<span class="chip" style="background:#ffffff">'+brandSVG('WhatsApp','#25d366','#ffffff')
      +'</span><span>WhatsApp · '+WHATSAPP+'</span>';
    addLink('✉ '+t('emailMe'),'mailto:'+EMAIL);
    var cp=document.createElement('button'); cp.className='plink alt'; cp.textContent=t('copyEmail');
    cp.addEventListener('click',function(){
      function done(ok){cp.textContent=ok?('✓ '+t('copied')):EMAIL;
        setTimeout(function(){cp.textContent=t('copyEmail');},2600);}
      if(navigator.clipboard&&navigator.clipboard.writeText)
        navigator.clipboard.writeText(EMAIL).then(function(){done(true);}).catch(function(){done(false);});
      else done(false);
    });
    wrap.appendChild(cp);
    addLink('GitHub ↗',SOCIALS[0].url,true);
  }else if(zone.id==='home'){
    var waH=addLink('WhatsApp · '+WHATSAPP,WHATSAPP_URL);
    waH.style.background='#25d366'; waH.style.color='#06351c';
    waH.innerHTML='<span class="chip" style="background:#ffffff">'+brandSVG('WhatsApp','#25d366','#ffffff')
      +'</span><span>WhatsApp · '+WHATSAPP+'</span>';
    addLink('✉ '+EMAIL,'mailto:'+EMAIL);
    var rs=document.createElement('button'); rs.className='plink alt'; rs.textContent=t('resumeDl');
    rs.addEventListener('click',openResume); wrap.appendChild(rs);
    var gh=addLink('GitHub ↗',SOCIALS[0].url,true);
    gh.innerHTML='<span class="chip">'+brandSVG('GitHub','#24292f','#ffffff')+'</span><span>GitHub ↗</span>';
    var tp=document.createElement('button'); tp.className='plink'; tp.textContent='🗺 '+t('map');
    tp.addEventListener('click',function(){toggleSheet('mapSheet');}); wrap.appendChild(tp);
    addLink(t('projects')+' →','#',true).addEventListener('click',function(e){e.preventDefault();teleport(ZONES[1]);});
  }else if(zone.id==='skills'){
    addLink('GitHub ↗',SOCIALS[0].url);
  }else if(zone.id==='about'){
    addLink('LinkedIn ↗',SOCIALS[1].url);
    addLink(t('emailMe'),'mailto:'+EMAIL,true);
  }
}
function showZonePanel(zone){
  var d=zone[lang];
  document.getElementById('panelKicker').textContent=zone.icon+'  '+t('zone');
  document.getElementById('panelTitle').textContent=d.title;
  document.getElementById('panelText').textContent=d.text;
  panelLinksFor(zone);
  var oldChat=panel.querySelector('.waChat'); if(oldChat)oldChat.remove();
  if(zone.id==='contact'){
    var chat=document.createElement('a');
    chat.className='waChat waChatPanel'; chat.href=WHATSAPP_URL;
    chat.target='_blank'; chat.rel='noopener';
    chat.setAttribute('aria-label','Chat with Isahak Ali on WhatsApp');
    chat.innerHTML=waChatHTML();
    panel.insertBefore(chat,document.getElementById('panelLinks'));
    runWaChat(chat);
  }
  setExtraCtls(false); /* keep the phone bottom sheet clear of the extra controls */
  panel.classList.add('show');
}
/* Animated WhatsApp conversation mockup — click opens the real chat */
function waChatHTML(){
  return '<div class="waBar"><span class="waDots"><i></i><i></i><i></i></span>'
    +'<span class="waTitle">'+brandSVG('WhatsApp','#25d366','#0b1220')
    +'WhatsApp</span><span class="waOnline">'+t('waOnline')+'</span></div>'
    +'<div class="waBody" aria-live="off"></div>'
    +'<div class="waFoot"><span class="waInput">'+t('waType')+'</span>'
    +'<span class="waSend"><svg viewBox="0 0 24 24" fill="#06351c" aria-hidden="true">'
    +'<path d="M3.4 20.4 21.8 12 3.4 3.6l-.01 6.53L14 12 3.39 13.87z"/></svg></span></div>';
}
function waMsgEl(cls,key,time,ticks){
  var d=document.createElement('div');
  d.className='waMsg '+cls+' waPop';
  d.innerHTML=t(key)+'<span class="waTime">'+time+(ticks?' \u2713\u2713':'')+'</span>';
  return d;
}
function runWaChat(el){
  var body=el.querySelector('.waBody'); if(!body)return;
  (el._waTimers||[]).forEach(clearTimeout); el._waTimers=[];
  body.innerHTML='';
  var seq=[
    ['msg','waIn','waMsg1','10:24',false,700],
    ['typing',null,null,null,null,1900],
    ['msg','waOut','waMsg2','10:25',true,2100],
    ['msg','waIn','waMsg3','10:26',false,1500],
    ['typing',null,null,null,null,1700],
    ['msg','waOut','waMsg4','10:26',true,4600]
  ];
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){
    seq.forEach(function(st){if(st[0]==='msg')body.appendChild(waMsgEl(st[1],st[2],st[3],st[4]));});
    return;
  }
  var at=350;
  seq.forEach(function(st){
    el._waTimers.push(setTimeout(function(){
      var old=body.querySelector('.waTyping'); if(old)old.remove();
      if(st[0]==='typing'){
        var tp=document.createElement('div');
        tp.className='waTyping waPop'; tp.setAttribute('aria-hidden','true');
        tp.innerHTML='<i></i><i></i><i></i>'; body.appendChild(tp);
      }else body.appendChild(waMsgEl(st[1],st[2],st[3],st[4]));
    },at));
    at+=st[5];
  });
  el._waTimers.push(setTimeout(function(){if(el.getClientRects().length)runWaChat(el);},at+600));
}
function fillWaChats(){
  document.querySelectorAll('.waChat').forEach(function(el){
    el.innerHTML=waChatHTML(); runWaChat(el);
  });
}
/* Resume: designed preview sheet + real PDF (assets/Isahak-Ali-Resume.pdf) */
function openResume(){ toggleSheet('resumeSheet'); }
/* Open PDF shows a rendered image of the actual PDF page
   (assets/resume-preview.svg) stacked over the resume preview.
   It never uses the browser PDF plugin or a new tab, so it cannot
   come up blank in the app webview. Download PDF saves the real
   PDF file. Zoom widens the image inside its own scroll area. */
var pdfZoom=1;
function setPdfZoom(z,center){
  pdfZoom=Math.max(1,Math.min(3,Math.round(z*100)/100));
  var img=document.getElementById('pdfImg'),sc=document.getElementById('pdfScroll');
  var rx=center?center.x:0.5, ry=center?center.y:0;
  var px=sc.scrollLeft+sc.clientWidth*rx, py=sc.scrollTop+sc.clientHeight*ry;
  var ow=img.clientWidth||1, oh=img.clientHeight||1;
  img.style.width=(pdfZoom*100)+'%';
  img.style.maxWidth='none';
  img.classList.toggle('zoomed',pdfZoom>1);
  document.getElementById('pdfZoomVal').textContent=Math.round(pdfZoom*100)+'%';
  if(pdfZoom===1){sc.scrollLeft=0;sc.scrollTop=0;return;}
  var nw=img.clientWidth, nh=img.clientHeight;
  sc.scrollLeft=px*(nw/ow)-sc.clientWidth*rx;
  sc.scrollTop=py*(nh/oh)-sc.clientHeight*ry;
}
function openPdf(){
  var pi=document.getElementById('pdfImg');
  if(pi&&!pi.getAttribute('src')&&pi.getAttribute('data-src'))pi.src=pi.getAttribute('data-src');
  setPdfZoom(1);
  document.getElementById('pdfSheet').classList.add('open');
  document.getElementById('pdfScroll').scrollTop=0;
}
function closePdf(){
  document.getElementById('pdfSheet').classList.remove('open');
}
document.getElementById('openPdfBtn').addEventListener('click',openPdf);
document.getElementById('pdfZoomIn').addEventListener('click',function(){setPdfZoom(pdfZoom+0.5);});
document.getElementById('pdfZoomOut').addEventListener('click',function(){setPdfZoom(pdfZoom-0.5);});
document.getElementById('pdfImg').addEventListener('click',function(e){
  var r=this.getBoundingClientRect(),sc=document.getElementById('pdfScroll');
  var c={x:(e.clientX-sc.getBoundingClientRect().left)/sc.clientWidth,
         y:(e.clientY-sc.getBoundingClientRect().top)/sc.clientHeight};
  setPdfZoom(pdfZoom>1?1:2,c);
});
document.querySelector('#pdfSheet .cardClose').addEventListener('click',closePdf);
document.getElementById('pdfSheet').addEventListener('click',function(e){
  if(e.target===this)closePdf();
});
function buildResume(){
  var body=document.getElementById('resumeBody'); if(!body)return;
  var skillNames=SKILLS.map(function(n){return n==='Tailwind'?'Tailwind CSS':n;});
  var html='<div class="rSec">'+t('about')+'</div><p class="rAbout">'+t('resumeAbout')+'</p>'
    +'<div class="rSec">'+t('skills')+'</div><div class="rSkills">'
    +skillNames.map(function(n){return '<span>'+n+'</span>';}).join('')+'</div>'
    +'<div class="rSec">'+t('selectedProjects')+'</div><div class="rGrid">'
    +PROJECTS.map(function(p){
      var inner='<span class="rpTop"><span class="rpIc">'+logoSVG(p.id,'#ffffff',p.color)+'</span>'
        +'<span class="rpName">'+(lang==='bn'?p.bn:p.name)+'</span></span>'
        +'<span class="rpDesc">'+(lang==='bn'?p.bnD:p.en)+'</span>'
        +(p.url?'<span class="rpUrl">'+p.url.replace('https://','')+' ↗</span>'
               :'<span class="rpUrl demo">'+t('demoAsk')+'</span>');
      return p.url
        ? '<a class="rProj" style="--pc:'+p.color+'" href="'+p.url+'" target="_blank" rel="noopener">'+inner+'</a>'
        : '<div class="rProj" style="--pc:'+p.color+'">'+inner+'</div>';
    }).join('')+'</div>'
    +'<div class="rSec">'+t('contactSocials')+'</div><div class="rSocials">'
    +'<a href="'+WHATSAPP_URL+'" target="_blank" rel="noopener"><span class="rsIc" style="background:#25d366">'
      +brandSVG('WhatsApp','#ffffff','#25d366')+'</span><span><span class="rsName">WhatsApp</span><br>'
      +'<span class="rsHandle">'+WHATSAPP+'</span></span></a>'
    +'<a href="mailto:'+EMAIL+'"><span class="rsIc" style="background:#0e7c86">'
      +'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="13" width="34" height="23" rx="4" fill="none" stroke="#fff" stroke-width="3.4"/><path d="M9 16l15 11 15-11" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      +'</span><span><span class="rsName">Email</span><br><span class="rsHandle">'+EMAIL+'</span></span></a>'
    +SOCIALS.filter(function(s2){return s2.name!=='WhatsApp';}).map(function(s2){
      return '<a href="'+s2.url+'" target="_blank" rel="noopener"><span class="rsIc" style="background:'+s2.color+'">'
        +brandSVG(s2.name,'#ffffff',s2.color)+'</span><span><span class="rsName">'+s2.name+'</span><br>'
        +'<span class="rsHandle">'+s2.handle+'</span></span></a>';
    }).join('')+'</div>'
    +'<div class="rFoot">Isahak Ali · '+t('role')+' · '+t('loc')+'</div>';
  body.innerHTML=html;
}
(function initProfileBits(){
  var ls=document.getElementById('loadSocials');
  if(ls)ls.innerHTML=SOCIALS.map(function(s){
    return '<a href="'+s.url+'" target="_blank" rel="noopener" aria-label="'+s.name+' '+s.handle+'" title="'+s.name+' · '+s.handle+'" style="background:'+s.color+'">'
      +brandSVG(s.name,'#ffffff',s.color)+'</a>';
  }).join('');
  fillWaChats();
  var lr=document.getElementById('loadResume');
  if(lr)lr.addEventListener('click',openResume);
  var lsr=document.getElementById('listResume');
  if(lsr)lsr.addEventListener('click',openResume);
})();
function buildList(){
  var body=document.getElementById('listBody'); body.innerHTML='';
  function sec(label){var s=document.createElement('div');s.className='listSec';s.textContent=label;body.appendChild(s);}
  function row(ic,icBg,title,desc,url,logoHtml){
    var a=document.createElement(url?'a':'div');
    a.className='listRow';
    if(url){a.href=url; if(url.indexOf('mailto:')!==0){a.target='_blank';a.rel='noopener';}}
    a.innerHTML='<span class="ic" style="background:'+icBg+'"></span><span><span class="lt"></span><br><span class="ld"></span></span>'+(url?'<span class="arr">↗</span>':'');
    if(logoHtml)a.querySelector('.ic').innerHTML=logoHtml;
    else a.querySelector('.ic').textContent=ic;
    a.querySelector('.lt').textContent=title;
    a.querySelector('.ld').textContent=desc;
    body.appendChild(a);
  }
  sec(t('projects'));
  PROJECTS.forEach(function(p){
    row('', 'linear-gradient(135deg,'+p.color+','+shade(p.color,-38)+')',
      lang==='bn'?p.bn:p.name,lang==='bn'?p.bnD:p.en,p.url,
      logoSVG(p.id,'#ffffff',p.color));
  });
  sec(t('skills'));
  row('','linear-gradient(135deg,#0e9aa8,#0a5f68)',SKILLS.join(' · '),
    lang==='bn'?'প্রতিদিনের বিল্ডিং টুলকিট':'The everyday building toolkit',null,ICON_LAYERS);
  sec(t('socials'));
  SOCIALS.forEach(function(s){
    row('','linear-gradient(135deg,'+s.color+','+shade(s.color,-34)+')',s.name,s.handle,s.url,
      brandSVG(s.name,'#ffffff',s.color));
  });
  sec(t('contact'));
  row('','linear-gradient(135deg,#25d366,#128c7e)','WhatsApp · '+WHATSAPP,
    lang==='bn'?'সরাসরি মেসেজ করুন':'Message me directly',WHATSAPP_URL,brandSVG('WhatsApp','#ffffff','#25d366'));
  row('','linear-gradient(135deg,#14b8c4,#0e7c86)',EMAIL,
    lang==='bn'?'প্রজেক্টের জন্য ইমেইল করুন':'Email me about your project','mailto:'+EMAIL,ICON_MAIL);
}

/* ---- realistic game map ---- */
var MAP_TREES=(function(){
  var seed=1234567;
  function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
  var out=[],guard=0;
  while(out.length<150&&guard++<3000){
    var a=rnd()*Math.PI*2,d=15+rnd()*55,x=Math.cos(a)*d,z=Math.sin(a)*d;
    if(d>RING_R-RING_W/2-2.5&&d<RING_R+RING_W/2+2.5)continue;
    if(Math.hypot(x-40,z-44)<17.5)continue;
    var bad=false;
    for(var i=0;i<ZONES.length;i++){
      var zz=ZONES[i];
      if(Math.hypot(x-zz.x,z-zz.z)<14){bad=true;break;}
      var ang=Math.atan2(zz.x,zz.z);
      var along=x*Math.sin(ang)+z*Math.cos(ang),side=x*Math.cos(ang)-z*Math.sin(ang);
      if(along>9&&Math.abs(side)<SPOKE_W/2+2.2){bad=true;break;}
      var sx=Math.sin(ang)*31+Math.cos(ang)*10.5,sz=Math.cos(ang)*31-Math.sin(ang)*10.5;
      if(Math.hypot(x-sx,z-sz)<7.5){bad=true;break;}
    }
    if(!bad)out.push({x:x,z:z,r:1.1+rnd()*1.5,shade:rnd()});
  }
  return out;
})();
var ZONE_ICON_SVG={
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>',
  projects:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/></svg>',
  skills:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M12 3.5 21 8.5 12 13.5 3 8.5Z"/><path d="m4.5 13 7.5 4.2 7.5-4.2"/><path d="m4.5 17 7.5 4.2 7.5-4.2"/></svg>',
  about:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>',
  socials:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="6" cy="12" r="3"/><circle cx="17.5" cy="5.5" r="3"/><circle cx="17.5" cy="18.5" r="3"/><path d="m8.7 10.6 6-3.6M8.7 13.4l6 3.6"/></svg>',
  contact:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.4"/><path d="m4 7.5 8 6 8-6"/></svg>',
  playground:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4.5h13l-3.2 4L18 12.5H5"/></svg>'
};
function coastPath(ctx,cx,cy,baseR,scale,wobble){
  ctx.beginPath();
  for(var i=0;i<=90;i++){
    var a=i/90*Math.PI*2;
    var r=(baseR+Math.sin(a*3+1.2)*wobble+Math.sin(a*5+4)*wobble*0.55+Math.sin(a*8+2)*wobble*0.3)*scale;
    var x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.closePath();
}
function drawIslandMap(ctx,W,detailed){
  var cx=W/2,cy=W/2,scale=(W/2-(detailed?16:7))/(ISLAND_R+11);
  function X(wx){return cx+wx*scale;} function Y(wz){return cy+wz*scale;}
  ctx.clearRect(0,0,W,W);
  /* water */
  var wg=ctx.createRadialGradient(cx,cy,W*0.08,cx,cy,W*0.52);
  if(isNight){wg.addColorStop(0,'#14506e');wg.addColorStop(0.65,'#0d3a52');wg.addColorStop(1,'#082638');}
  else{wg.addColorStop(0,'#5fd2e4');wg.addColorStop(0.6,'#27a9c4');wg.addColorStop(1,'#12809c');}
  ctx.fillStyle=wg; ctx.beginPath();ctx.arc(cx,cy,W/2-2,0,7);ctx.fill();
  /* depth rings + waves */
  ctx.strokeStyle=isNight?'rgba(140,210,240,0.16)':'rgba(255,255,255,0.34)';
  [ISLAND_R+7.5,ISLAND_R+10].forEach(function(r){
    ctx.lineWidth=detailed?3:1.6; coastPath(ctx,cx,cy,r,scale,1.5); ctx.stroke();
  });
  if(detailed){
    ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=2.6;ctx.lineCap='round';
    var waves=[[-66,-52],[58,-64],[70,26],[-72,34],[18,-76],[-30,72],[64,62]];
    waves.forEach(function(wv,i){
      ctx.beginPath();
      ctx.arc(X(wv[0]),Y(wv[1]),9,Math.PI*1.08,Math.PI*1.62);ctx.stroke();
      ctx.beginPath();
      ctx.arc(X(wv[0])+17,Y(wv[1])+5,7,Math.PI*1.08,Math.PI*1.62);ctx.stroke();
    });
    /* distant mini-islands */
    [[-150,-90,16],[165,-60,12],[120,140,14],[-140,120,10]].forEach(function(m){
      var mx=cx+m[0]*scale*0.52,my=cy+m[1]*scale*0.52,mr=m[2]*scale*0.52;
      if(Math.hypot(mx-cx,my-cy)+mr>W/2-6)return;
      ctx.fillStyle=isNight?'#8a7a52':'#f0dca8';
      ctx.beginPath();ctx.arc(mx,my,mr,0,7);ctx.fill();
      ctx.fillStyle=isNight?'#2e6b46':'#5cab52';
      ctx.beginPath();ctx.arc(mx,my,mr*0.78,0,7);ctx.fill();
    });
  }
  /* beach + grass island */
  ctx.fillStyle=isNight?'#9a865a':'#f2dfae';
  coastPath(ctx,cx,cy,ISLAND_R+3.4,scale,1.7);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.lineWidth=detailed?3.4:1.8;
  coastPath(ctx,cx,cy,ISLAND_R+3.9,scale,1.7);ctx.stroke();
  var gg=ctx.createRadialGradient(cx-W*0.14,cy-W*0.16,10,cx,cy,W*0.48);
  if(isNight){gg.addColorStop(0,'#3d8557');gg.addColorStop(1,'#26573a');}
  else{gg.addColorStop(0,'#8ed473');gg.addColorStop(0.62,'#6fbf5e');gg.addColorStop(1,'#54a84b');}
  ctx.fillStyle=gg; coastPath(ctx,cx,cy,ISLAND_R,scale,1.7);ctx.fill();
  /* meadow texture patches */
  if(detailed){
    var seed=987654;
    function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
    for(var pi=0;pi<46;pi++){
      var pa=rnd()*Math.PI*2,pd=12+rnd()*56;
      ctx.fillStyle=rnd()<0.5?'rgba(255,255,255,0.07)':'rgba(24,90,40,0.10)';
      ctx.beginPath();
      ctx.ellipse(X(Math.cos(pa)*pd),Y(Math.sin(pa)*pd),(3+rnd()*6)*scale,(2+rnd()*4)*scale,rnd()*3,0,7);
      ctx.fill();
    }
  }
  /* roads: casing, asphalt, edge lines, dashes */
  function roadStroke(drawPath,width,color){
    ctx.strokeStyle=color;ctx.lineWidth=width*scale;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();drawPath();ctx.stroke();
  }
  function ringPath(){ctx.arc(cx,cy,RING_R*scale,0,7);}
  function spokePath(z){
    /* same start/end as the 3D spoke: plaza edge -> zone turnaround */
    var a=Math.atan2(z.x,z.z), end=spokeEndDist(z);
    ctx.moveTo(X(Math.sin(a)*SPOKE_FROM),Y(Math.cos(a)*SPOKE_FROM));
    ctx.lineTo(X(Math.sin(a)*end),Y(Math.cos(a)*end));
  }
  roadStroke(ringPath,RING_W+1.4,'#d8d2bd');
  ZONES.forEach(function(z){roadStroke(function(){spokePath(z);},SPOKE_W+1.4,'#d8d2bd');});
  roadStroke(ringPath,RING_W,'#3c4650');
  ZONES.forEach(function(z){roadStroke(function(){spokePath(z);},SPOKE_W,'#3c4650');});
  /* solid edge lines on the big map, dashed centre lines on both */
  if(detailed){
    ctx.strokeStyle='rgba(245,242,228,0.85)';ctx.lineWidth=2;
    [RING_R-RING_W/2+0.45,RING_R+RING_W/2-0.45].forEach(function(er){
      ctx.beginPath();ctx.arc(cx,cy,er*scale,0,7);ctx.stroke();
    });
    ZONES.forEach(function(z){
      var a=Math.atan2(z.x,z.z),end=spokeEndDist(z);
      [-1,1].forEach(function(side){
        var off=side*(SPOKE_W/2-0.45);
        ctx.beginPath();
        ctx.moveTo(X(Math.sin(a)*SPOKE_FROM+Math.cos(a)*off),Y(Math.cos(a)*SPOKE_FROM-Math.sin(a)*off));
        ctx.lineTo(X(Math.sin(a)*end+Math.cos(a)*off),Y(Math.cos(a)*end-Math.sin(a)*off));
        ctx.stroke();
      });
    });
  }
  ctx.strokeStyle='rgba(245,242,228,0.9)';
  ctx.lineWidth=detailed?2.2:1.3;
  ctx.setLineDash(detailed?[16,14]:[6,6]);
  ctx.beginPath();ctx.arc(cx,cy,RING_R*scale,0,7);ctx.stroke();
  ZONES.forEach(function(z){ctx.beginPath();spokePath(z);ctx.stroke();});
  ctx.setLineDash([]);
  if(detailed){
    /* playground circuit */
    ctx.strokeStyle='#46525e';ctx.lineWidth=5*scale;
    ctx.beginPath();ctx.arc(X(40),Y(44),12*scale,0,7);ctx.stroke();
    ctx.strokeStyle='rgba(245,242,228,0.85)';ctx.lineWidth=1.6;ctx.setLineDash([7,7]);
    ctx.beginPath();ctx.arc(X(40),Y(44),12*scale,0,7);ctx.stroke();ctx.setLineDash([]);
  }
  /* centre plaza + fountain + IA diamond */
  ctx.fillStyle=isNight?'#b9b09a':'#ece4cf';
  ctx.beginPath();ctx.arc(cx,cy,13*scale,0,7);ctx.fill();
  ctx.strokeStyle='rgba(120,105,70,0.4)';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#2fb9c9';ctx.beginPath();ctx.arc(cx,cy,5.6*scale,0,7);ctx.fill();
  ctx.fillStyle='#0e7c86';
  ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.PI/4);
  var ds=(detailed?4.6:3.6)*scale;ctx.fillRect(-ds/2,-ds/2,ds,ds);ctx.restore();
  /* trees */
  MAP_TREES.forEach(function(tr){
    if(!detailed&&tr.shade<0.45)return;
    var tx=X(tr.x),ty=Y(tr.z),tr2=tr.r*scale*(detailed?1.25:1.5);
    ctx.fillStyle='rgba(20,70,35,0.28)';
    ctx.beginPath();ctx.arc(tx+tr2*0.28,ty+tr2*0.34,tr2,0,7);ctx.fill();
    ctx.fillStyle=tr.shade<0.33?(isNight?'#2f7d4a':'#3e9e4f'):tr.shade<0.66?(isNight?'#276e5c':'#2f8f6e'):(isNight?'#4a8f42':'#7cc24a');
    ctx.beginPath();ctx.arc(tx,ty,tr2,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.20)';
    ctx.beginPath();ctx.arc(tx-tr2*0.32,ty-tr2*0.36,tr2*0.45,0,7);ctx.fill();
    if(detailed){ctx.fillStyle='#7a4a2b';ctx.beginPath();ctx.arc(tx,ty,Math.max(1.6,tr2*0.16),0,7);ctx.fill();}
  });
  /* buildings & zone landmarks */
  if(detailed){
    function houseIcon(wx,wz,rot,roof){
      ctx.save();ctx.translate(X(wx),Y(wz));ctx.rotate(rot);
      var w=8.5*scale,h=7*scale;
      ctx.fillStyle='rgba(20,50,60,0.25)';ctx.fillRect(-w/2+3,-h/2+4,w,h);
      ctx.fillStyle='#fff6e6';ctx.fillRect(-w/2,-h/2,w,h);
      ctx.fillStyle=roof;
      ctx.beginPath();ctx.moveTo(-w/2-2,0);ctx.lineTo(0,-h/2-3.5*scale);ctx.lineTo(w/2+2,0);ctx.lineTo(w/2,h/2);ctx.lineTo(-w/2,h/2);ctx.closePath();ctx.fill();
      ctx.fillStyle='#8a5a3b';ctx.fillRect(-1.6*scale,h/2-3.4*scale,3.2*scale,3.4*scale);
      ctx.restore();
    }
    houseIcon(-13.5,60,0.5,'#0e7c86');houseIcon(13.5,61,-0.6,'#d96a4a');
    houseIcon(-40,-46,0.85,'#d96a4a');houseIcon(-30,-50,0.35,'#0e7c86');
    /* IA arch */
    ctx.fillStyle='#1b2129';
    ctx.fillRect(X(-7.2),Y(44.9),2.2*scale,2.2*scale);
    ctx.fillRect(X(5),Y(44.9),2.2*scale,2.2*scale);
    ctx.fillStyle='#e8edf1';ctx.font='900 34px Outfit,sans-serif';
    ctx.textAlign='center';ctx.fillText('IA',X(0),Y(43.2));
    /* project billboards */
    PROJECTS.forEach(function(p,i){
      var ang=-0.95+i*0.38,bx=52+Math.cos(ang)*9.5,bz=Math.sin(ang)*17;
      ctx.save();ctx.translate(X(bx),Y(bz));ctx.rotate(Math.atan2(-bx,-bz));
      ctx.fillStyle=p.color;
      roundRect(ctx,-5*scale,-2.9*scale,10*scale,5.8*scale,1.4*scale);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.85)';ctx.lineWidth=2;ctx.stroke();
      drawLogo(ctx,p.id,0,0,5.2*scale,'#ffffff',p.color);
      ctx.restore();
    });
    /* skill towers */
    var skillColsMap=['#14b8c4','#2b2f36','#3178c6','#12b886','#a259ff','#7c4dff','#24292f','#38bdf8'];
    SKILLS.forEach(function(skill,i){
      var ang=Math.PI+(i-(SKILLS.length-1)/2)*0.30;
      var tx=Math.cos(ang)*60,tz=Math.sin(ang)*34;
      ctx.save();ctx.translate(X(tx),Y(tz));
      ctx.fillStyle='rgba(20,50,60,0.28)';
      roundRect(ctx,-3.4*scale+3,-3.4*scale+4,6.8*scale,6.8*scale,1.5*scale);ctx.fill();
      ctx.fillStyle=skillColsMap[i];
      roundRect(ctx,-3.4*scale,-3.4*scale,6.8*scale,6.8*scale,1.5*scale);ctx.fill();
      ctx.fillStyle='#ffffff';
      roundRect(ctx,-2.75*scale,-2.75*scale,5.5*scale,5.5*scale,1.2*scale);ctx.fill();
      drawSkillLogo(ctx,skill,0,0,4.9*scale);
      ctx.restore();
    });
    /* windmill */
    ctx.save();ctx.translate(X(-47),Y(-33));
    ctx.strokeStyle='#f7f5ee';ctx.lineWidth=3.4;ctx.lineCap='round';
    for(var bl=0;bl<4;bl++){
      var ba=bl*Math.PI/2+0.6;
      ctx.beginPath();ctx.moveTo(0,0);
      ctx.lineTo(Math.cos(ba)*4.6*scale,Math.sin(ba)*4.6*scale);ctx.stroke();
    }
    ctx.fillStyle='#d96a4a';ctx.beginPath();ctx.arc(0,0,2.4*scale,0,7);ctx.fill();
    ctx.restore();
    /* social cubes with brand marks */
    SOCIALS.forEach(function(s,i){
      var sx=37+(i-2)*6.9,sz=-47+((i%2)*4.5);
      ctx.save();ctx.translate(X(sx),Y(sz));
      ctx.fillStyle=s.color;
      roundRect(ctx,-3.5*scale,-3.5*scale,7*scale,7*scale,1.7*scale);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.8)';ctx.lineWidth=2;ctx.stroke();
      drawBrand(ctx,s.name,0,0,5.6*scale,'#ffffff',s.color);
      ctx.restore();
    });
    /* contact envelope + mailbox */
    ctx.save();ctx.translate(X(0),Y(-62));
    ctx.fillStyle='#ffffff';roundRect(ctx,-5*scale,-3.4*scale,10*scale,6.8*scale,1.4*scale);ctx.fill();
    ctx.strokeStyle='#0e7c86';ctx.lineWidth=2.6;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-5*scale,-3.4*scale);ctx.lineTo(0,0.6*scale);ctx.lineTo(5*scale,-3.4*scale);ctx.stroke();
    ctx.fillStyle='#f2a541';ctx.beginPath();ctx.arc(0,0.6*scale,1.5*scale,0,7);ctx.fill();
    ctx.restore();
    /* playground ramps/cones */
    [[28,52,'#f2a541'],[52,34,'#14b8c4'],[46,56,'#e05252']].forEach(function(r){
      ctx.fillStyle=r[2];
      ctx.beginPath();ctx.moveTo(X(r[0])-3.4*scale,Y(r[1])+2.4*scale);
      ctx.lineTo(X(r[0])+3.4*scale,Y(r[1])+2.4*scale);
      ctx.lineTo(X(r[0])+3.4*scale,Y(r[1])-2.4*scale);ctx.closePath();ctx.fill();
    });
  }
  /* stars */
  coins.forEach(function(c){
    if(c.got)return;
    var sx=X(c.x),sy=Y(c.z),sr=detailed?6.5:3.2;
    ctx.fillStyle='#ffd166';ctx.strokeStyle='#b96f00';ctx.lineWidth=1.4;
    ctx.beginPath();
    for(var i=0;i<10;i++){
      var r=i%2?sr*0.45:sr,a=-Math.PI/2+i*Math.PI/5;
      var px=sx+Math.cos(a)*r,py=sy+Math.sin(a)*r;
      if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.closePath();ctx.fill();ctx.stroke();
  });
  /* zone markers */
  ZONES.forEach(function(z){
    var zx=X(z.x),zy=Y(z.z),zr=detailed?11:6;
    if(currentZone&&currentZone.id===z.id){
      ctx.fillStyle='rgba(46,230,200,0.35)';
      ctx.beginPath();ctx.arc(zx,zy,zr*1.9,0,7);ctx.fill();
    }
    ctx.fillStyle=currentZone&&currentZone.id===z.id?'#0e9aa8':'#ffffff';
    ctx.strokeStyle='#07333d';ctx.lineWidth=detailed?2.6:1.6;
    ctx.beginPath();ctx.arc(zx,zy,zr,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle=currentZone&&currentZone.id===z.id?'#ffffff':'#0e7c86';
    ctx.beginPath();ctx.arc(zx,zy,zr*0.38,0,7);ctx.fill();
  });
  /* compass */
  if(detailed){
    var compX=W*0.175,compY=W*0.175;
    ctx.fillStyle='rgba(6,47,56,0.72)';
    ctx.beginPath();ctx.arc(compX,compY,34,0,7);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.65)';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#2ee6c8';
    ctx.beginPath();ctx.moveTo(compX,compY-24);ctx.lineTo(compX+7,compY+2);ctx.lineTo(compX,compY-4);ctx.lineTo(compX-7,compY+2);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.75)';
    ctx.beginPath();ctx.moveTo(compX,compY+24);ctx.lineTo(compX+6,compY+2);ctx.lineTo(compX-6,compY+2);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffffff';ctx.font='900 19px Outfit,sans-serif';ctx.textAlign='center';
    ctx.fillText('N',compX,compY-40+16);
    /* scale bar */
    var sbX=W*0.13,sbY=W*0.905,sbW=20*scale;
    ctx.fillStyle='rgba(6,47,56,0.72)';roundRect(ctx,sbX-10,sbY-24,sbW+20,36,10);ctx.fill();
    ctx.fillStyle='#ffffff';ctx.fillRect(sbX,sbY,sbW/2,5);
    ctx.fillStyle='#2ee6c8';ctx.fillRect(sbX+sbW/2,sbY,sbW/2,5);
    ctx.fillStyle='#ffffff';ctx.font='800 13px Outfit,sans-serif';ctx.textAlign='left';
    ctx.fillText('0',sbX,sbY-6);ctx.textAlign='right';ctx.fillText('20 m',sbX+sbW,sbY-6);
  }
  /* car marker (live) */
  var carX=X(P.x),carY=Y(P.z);
  var pulse=detailed?(1+Math.sin(elapsed*4)*0.18):1;
  ctx.fillStyle='rgba(242,118,46,0.32)';
  ctx.beginPath();ctx.arc(carX,carY,(detailed?17:9)*pulse,0,7);ctx.fill();
  ctx.save();
  ctx.translate(carX,carY);
  ctx.rotate(Math.atan2(Math.sin(P.heading),-Math.cos(P.heading)));
  var cs=detailed?1.55:0.95;
  ctx.scale(cs,cs);
  ctx.fillStyle='#f2762e';ctx.strokeStyle='#ffffff';ctx.lineWidth=2.4;ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(7.5,8);ctx.lineTo(0,4.2);ctx.lineTo(-7.5,8);ctx.closePath();
  ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(0,-1,2.5,0,7);ctx.fill();
  ctx.restore();
}
function drawMapCanvas(){
  var cv=document.getElementById('mapCanvas');
  drawIslandMap(cv.getContext('2d'),cv.width,true);
}
function drawMap(){
  drawMapCanvas();
  var cv=document.getElementById('mapCanvas'),W=cv.width;
  var scale=(W/2-16)/(ISLAND_R+11);
  var wrap=document.getElementById('mapWrap');
  wrap.querySelectorAll('.mapPin').forEach(function(el){el.remove();});
  ZONES.forEach(function(z){
    var b=document.createElement('button');
    b.className='mapPin'+(currentZone&&currentZone.id===z.id?' here':'');
    b.innerHTML='<span class="pinIc">'+ZONE_ICON_SVG[z.id]+'</span><span>'+z[lang].name+'</span>';
    b.style.left=((W/2+z.x*scale)/W*100)+'%';
    b.style.top=((W/2+z.z*scale)/W*100)+'%';
    b.setAttribute('aria-label',z[lang].name);
    b.addEventListener('click',function(){teleport(z);});
    wrap.appendChild(b);
  });
  var lg=document.getElementById('mapLegend');
  if(lg)lg.innerHTML=
    '<span><i class="lgCar"></i>'+t('youAreHere')+'</span>'
    +'<span><i class="lgStar">★</i>'+coinsGot+'/'+COIN_TOTAL+' '+t('stars')+'</span>'
    +'<span><i class="lgZone"></i>'+t('zone')+' · '+Object.keys(visited).length+'/'+ZONES.length+'</span>'
    +'<span><i class="lgRoad"></i>'+t('road')+'</span>';
}
function toggleSheet(id){
  if(id!=='pauseSheet')paused=false;
  if(id==='mapSheet')document.getElementById('mapBtn').classList.add('seen');
  var el=document.getElementById(id),was=el.classList.contains('open');
  closeSheets();
  if(!was){clearInputs(); silenceAudio(); el.classList.add('open'); if(id==='mapSheet')drawMap(); if(id==='listSheet'){buildList();fillWaChats();} if(id==='resumeSheet')buildResume();}
}
function closeSheets(){
  document.querySelectorAll('.sheet').forEach(function(s){s.classList.remove('open');});
}
document.getElementById('mapBtn').addEventListener('click',function(){toggleSheet('mapSheet');});
document.getElementById('listBtn').addEventListener('click',function(){toggleSheet('listSheet');});
document.querySelectorAll('[data-close]').forEach(function(b){
  b.addEventListener('click',function(){document.getElementById(b.getAttribute('data-close')).classList.remove('open');});
});
document.querySelectorAll('.sheet').forEach(function(s){
  s.addEventListener('click',function(e){if(e.target===s)s.classList.remove('open');});
});

/* ============================== DAY / NIGHT ============================== */
var dayState={bg:new THREE.Color(0x9fdcf0),fog:120,sun:2.2,hemi:0.95,expo:1.05,lamp:0.25,stars:0,moon:0,beam:0};
var nightState={bg:new THREE.Color(0x0a1e38),fog:95,sun:0.12,hemi:0.32,expo:0.95,lamp:2.4,stars:0.95,moon:0.85,beam:260};
var envMix=0; /* 0 day → 1 night, animated */
function applyEnv(m){
  scene.background.copy(dayState.bg).lerp(nightState.bg,m);
  scene.fog.color.copy(scene.background);
  scene.fog.near=dayState.fog+(nightState.fog-dayState.fog)*m;
  sun.intensity=dayState.sun+(nightState.sun-dayState.sun)*m;
  moonLight.intensity=nightState.moon*m;
  hemi.intensity=dayState.hemi+(nightState.hemi-dayState.hemi)*m;
  renderer.toneMappingExposure=dayState.expo+(nightState.expo-dayState.expo)*m;
  lampMats.forEach(function(lm){lm.emissiveIntensity=dayState.lamp+(nightState.lamp-dayState.lamp)*m;});
  if(animated.stars)animated.stars.material.opacity=nightState.stars*m;
  if(animated.sunDisc)animated.sunDisc.material.color.setHex(0xffe9a8).lerp(new THREE.Color(0x2a3a55),m);
  if(animated.moonDisc)animated.moonDisc.material.opacity=m;
  headBeam.intensity=nightState.beam*m;
}
document.getElementById('dayBtn').addEventListener('click',function(){
  isNight=!isNight;
  document.getElementById('dayLbl').textContent=isNight?t('day'):t('night');
  if(isNight)achieve('night');
});
document.getElementById('soundBtn').addEventListener('click',function(){
  soundOn=!soundOn;
  document.getElementById('soundWaves').style.opacity=soundOn?'1':'0.25';
  if(engineGain&&!soundOn)engineGain.gain.value=0;
});


/* ============================== PAUSE / QUALITY ============================== */
function refreshPauseLabels(){
  document.getElementById('pauseStats').textContent=
    '★ '+coinsGot+'/'+COIN_TOTAL+' '+t('stars')+' · ◆ '+Object.keys(visited).length+'/'+ZONES.length+' '+t('zonesWord')+
    (currentZone?' · '+currentZone[lang].name:'');
  document.getElementById('pauseSoundVal').textContent=soundOn?t('on'):t('off');
  document.getElementById('pauseDayVal').textContent=isNight?t('night'):t('day');
  document.getElementById('pauseLangVal').textContent=lang==='en'?'English':'বাংলা';
  document.querySelectorAll('#qualitySeg button').forEach(function(b){
    b.classList.toggle('on',b.getAttribute('data-q')===quality);
  });
}
function togglePause(force){
  if(!started)return;
  var sheet=document.getElementById('pauseSheet');
  var open=typeof force==='boolean'?force:!sheet.classList.contains('open');
  closeSheets();
  paused=open;
  if(open){clearInputs(); silenceAudio(); sheet.classList.add('open'); refreshPauseLabels();}
}
function applyQuality(q){
  quality=q;
  var pr=q==='low'?1:q==='medium'?Math.min(window.devicePixelRatio||1,isPhone?1.25:1.4):Math.min(window.devicePixelRatio||1,isPhone?1.5:2);
  try{localStorage.setItem('ia-quality',q);}catch(e){}
  renderer.setPixelRatio(pr);
  renderer.setSize(window.innerWidth,window.innerHeight);
  var shadows=q!=='low';
  if(renderer.shadowMap.enabled!==shadows){
    renderer.shadowMap.enabled=shadows;
    scene.traverse(function(o){if(o.material)o.material.needsUpdate=true;});
  }
  sun.castShadow=shadows;
  particleMul=q==='low'?0.35:q==='medium'?0.65:1;
  animated.clouds.forEach(function(c,i){c.visible=q==='low'?i<5:true;});
  animated.birds.forEach(function(b,i){b.visible=q==='low'?i<2:true;});
  animated.drones.forEach(function(d,i){d.visible=q==='low'?i<2:true;});
  animated.holograms.forEach(function(h,i){h.visible=q==='low'?i<3:true;});
  refreshPauseLabels();
}
document.getElementById('pauseBtn').addEventListener('click',function(){togglePause();});
document.getElementById('camBtn').addEventListener('click',function(){if(started)resetCamera();});
document.getElementById('pauseCamBtn').addEventListener('click',function(){togglePause(false);resetCamera();});
document.getElementById('resumeBtn').addEventListener('click',function(){togglePause(false);});
document.getElementById('pauseMapBtn').addEventListener('click',function(){paused=false;toggleSheet('mapSheet');});
document.getElementById('pauseListBtn').addEventListener('click',function(){paused=false;toggleSheet('listSheet');});
document.getElementById('restartBtn').addEventListener('click',function(){
  togglePause(false); currentZone=ZONES[0]; resetCar();
  panelDismissedFor=null; showZonePanel(ZONES[0]);
});
document.querySelectorAll('#qualitySeg button').forEach(function(b){
  b.addEventListener('click',function(){applyQuality(b.getAttribute('data-q'));});
});
document.getElementById('pauseSoundBtn').addEventListener('click',function(){
  document.getElementById('soundBtn').click(); refreshPauseLabels();
});
document.getElementById('pauseDayBtn').addEventListener('click',function(){
  document.getElementById('dayBtn').click(); refreshPauseLabels();
});
document.getElementById('pauseLangBtn').addEventListener('click',function(){
  document.getElementById('langBtn').click(); refreshPauseLabels();
});
document.querySelector('#pauseSheet .cardClose').addEventListener('click',function(){paused=false;});
document.getElementById('pauseSheet').addEventListener('click',function(e){
  if(e.target===this)paused=false;
});
/* auto quality: drop a level if frames stay slow */
var slowFrames=0;
setInterval(function(){
  if(!started||paused||quality==='low')return;
  if(slowFrames>45){applyQuality(quality==='high'?'medium':'low'); slowFrames=0;}
},2000);

/* ============================== LANGUAGE ============================== */
function applyLang(){
  document.body.classList.toggle('bn',lang==='bn');
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var k=el.getAttribute('data-i18n');
    if(STR[lang][k])el.textContent=STR[lang][k];
  });
  document.getElementById('dayLbl').textContent=isNight?t('day'):t('night');
  document.getElementById('langBtn').textContent=lang==='en'?'বাংলা':'English';
  document.getElementById('zoneName').textContent=currentZone?currentZone[lang].name:t('exploring');
  if(currentZone&&panel.classList.contains('show'))showZonePanel(currentZone);
  if(document.getElementById('listSheet').classList.contains('open'))buildList();
  if(document.getElementById('mapSheet').classList.contains('open'))drawMap();
  if(document.getElementById('resumeSheet').classList.contains('open'))buildResume();
  fillWaChats();
  updateObjective(); refreshPauseLabels();
  var ls=document.getElementById('loadStatus');
  if(ls&&!started)ls.textContent=loadReady?t('ready'):t('loading');
}
document.getElementById('langBtn').addEventListener('click',function(){
  lang=lang==='en'?'bn':'en'; try{localStorage.setItem('ia-lang',lang);}catch(e){} applyLang();
});

/* ============================== START ============================== */
var loadReady=false;
(function loadProgress(){
  var pct=82,waited=0;
  var iv=setInterval(function(){
    waited+=70;
    pct=Math.min(100,pct+9);
    document.getElementById('loadBar').style.width=pct+'%';
    if(pct>=100){
      clearInterval(iv); loadReady=true;
      document.getElementById('loadStatus').textContent=t('ready');
      document.getElementById('startBtn').disabled=false;
      document.getElementById('loadMap').disabled=false;
    }
  },70);
})();
function runCountdown(done){
  var wrap=document.getElementById('countdown'),num=document.getElementById('cdNum');
  var seq=['3','2','1','GO!'],i=0;
  countdownT=seq.length*0.46;
  wrap.classList.add('show');
  function tick(){
    if(paused||document.querySelector('.sheet.open')){setTimeout(tick,300);return;}
    if(i>=seq.length){wrap.classList.remove('show');countdownT=0;done();return;}
    num.textContent=seq[i];
    num.className=seq[i]==='GO!'?'go':'';
    num.style.animation='none'; void num.offsetWidth; num.style.animation='';
    beep(seq[i]==='GO!'?1047:523,0.22,'sine',0.16);
    i++; countdownT=Math.max(0,(seq.length-i)*0.46);
    setTimeout(tick,460);
  }
  tick();
}
function startGame(openAfter){
  if(!loadReady||started)return;
  started=true; initAudio();
  if(AC&&AC.state==='suspended')AC.resume();
  document.getElementById('loader').classList.add('gone');
  lastCarX=P.x; lastCarY=P.y; lastCarZ=P.z;
  drawMinimap(); updateCoinHud(false);
  currentZone=ZONES[0]; visited[ZONES[0].id]=true; panelDismissedFor=null;
  document.getElementById('zoneName').textContent=ZONES[0][lang].name;
  showZonePanel(ZONES[0]); /* profile panel immediately — no driving needed */
  if(openAfter==='map'){
    achieve('firstDrive');
    toggleSheet('mapSheet');
    return;
  }
  showZoneBanner(ZONES[0]);
  runCountdown(function(){achieve('firstDrive');});
}
document.getElementById('startBtn').addEventListener('click',function(){startGame();});
document.getElementById('loadMap').addEventListener('click',function(){startGame('map');});
document.getElementById('loadAlt').addEventListener('click',function(){
  toggleSheet('listSheet');
});

/* ============================== GAME LOOP ============================== */
var lastFrameT=performance.now();
var camPos=new THREE.Vector3(0,10.5,17),lookTarget=new THREE.Vector3();
var lastCarX=P.x,lastCarY=P.y,lastCarZ=P.z;
var speedEl=document.getElementById('speedVal'),zoneNameEl=document.getElementById('zoneName');
var elapsed=0,splashCool=0;

function step(dt){
  var canDrive=started&&!paused&&countdownT<=0&&!document.querySelector('.sheet.open');
  /* --- driving physics (velocity model = real drift) --- */
  var fx=Math.sin(P.heading), fz=Math.cos(P.heading);
  var rx=fz, rz=-fx; /* right vector */
  var fSpeed=P.vx*fx+P.vz*fz;
  var rSpeed=P.vx*rx+P.vz*rz;
  var boosting=canDrive&&input.boost&&input.gas&&fSpeed>2&&nitro>0.02;
  if(boosting){nitro=Math.max(0,nitro-dt*0.34); achieve('boost');}
  else nitro=Math.min(1,nitro+dt*(P.drifting?0.16:0.07));
  var VS=VEHICLE_STATS[currentVehicle];
  /* surface: full speed on asphalt, gentler on grass/sand — everywhere
     on the island is drivable, roads are just faster */
  var surfaceTarget=(P.airborne||isOnRoad(P.x,P.z))?1:0.55;
  P.surface+=(surfaceTarget-P.surface)*Math.min(1,dt*2.6);
  var maxSpeed=(boosting?VS.boostMax:VS.max)*P.surface;
  var accel=(boosting?VS.accel*1.65:VS.accel)*(0.72+0.28*P.surface);
  if(canDrive){
    if(input.gas){
      var push=accel*dt*Math.max(0,1-Math.max(0,fSpeed)/(maxSpeed*1.18));
      P.vx+=fx*push; P.vz+=fz*push;
    }
    if(input.brake){
      if(fSpeed>0.8){P.vx-=fx*40*dt; P.vz-=fz*40*dt;}
      else if(fSpeed>-11){P.vx-=fx*14*dt; P.vz-=fz*14*dt;}
    }
  }
  /* steering */
  var steerTarget=canDrive?((input.left?1:0)-(input.right?1:0)):0;
  P.steer+=(steerTarget-P.steer)*Math.min(1,dt*9);
  var wantDrift=canDrive&&input.drift&&Math.abs(fSpeed)>7&&Math.abs(P.steer)>0.25;
  if(Math.abs(fSpeed)>0.15&&!P.airborne){
    var turnRate=(wantDrift?VS.turn*1.45:VS.turn)*Math.min(1,Math.abs(fSpeed)/9)/(1+Math.abs(fSpeed)*0.014);
    P.heading+=P.steer*turnRate*dt*Math.sign(fSpeed);
  }else if(P.airborne&&canDrive){
    P.heading+=P.steer*dt*0.55; /* air control */
  }
  fx=Math.sin(P.heading); fz=Math.cos(P.heading); rx=fz; rz=-fx;
  fSpeed=P.vx*fx+P.vz*fz; rSpeed=P.vx*rx+P.vz*rz;
  /* grip: kill lateral velocity (low grip while drifting) */
  var grip=P.airborne?0:(wantDrift?VS.driftGrip:VS.grip);
  var latKill=rSpeed*Math.min(1,grip*dt);
  P.vx-=rx*latKill; P.vz-=rz*latKill;
  rSpeed-=latKill;
  P.slip=Math.abs(rSpeed);
  P.drifting=!P.airborne&&P.slip>3.4&&Math.abs(fSpeed)>8;
  /* drag (heavier off-road, so grass naturally slows you down) */
  var dragK=(P.drifting?0.26:0.34)+(1-P.surface)*0.65;
  if(!P.airborne&&P.surface<0.8&&Math.abs(fSpeed)>7&&Math.random()<0.55){
    /* grass/sand kicked up behind the wheels */
    spawnParticle(P.x-fx*1.8+(Math.random()-0.5)*1.6,0.35,P.z-fz*1.8+(Math.random()-0.5)*1.6,
      -P.vx*0.14+(Math.random()-0.5)*1.8,1.3+Math.random()*1.1,-P.vz*0.14+(Math.random()-0.5)*1.8,
      0.7,0.85,Math.hypot(P.x,P.z)>ISLAND_R?0xe8d9a8:0x8fce6a,0.5,-3.5,1.8);
  }
  P.vx-=P.vx*dragK*dt; P.vz-=P.vz*dragK*dt;
  if(canDrive&&input.drift&&!input.gas){P.vx-=P.vx*0.9*dt;P.vz-=P.vz*0.9*dt;}
  if(!input.gas&&!input.brake&&Math.hypot(P.vx,P.vz)<0.35){P.vx=0;P.vz=0;}
  var spd=Math.hypot(P.vx,P.vz);
  if(spd>70){P.vx*=70/spd;P.vz*=70/spd;}
  P.x+=P.vx*dt; P.z+=P.vz*dt;
  P.speed=P.vx*fx+P.vz*fz;
  /* island edge: the only boundary — a gentle stop at the water's edge.
     Outward speed is soaked up, sideways speed keeps sliding along the
     shore; no bounce, no invisible wall before the beach. */
  var dc=Math.hypot(P.x,P.z), maxR=ISLAND_R+2.2;
  if(dc>maxR){
    var nx=P.x/dc, nz=P.z/dc;
    P.x=nx*maxR; P.z=nz*maxR;
    var vn=P.vx*nx+P.vz*nz;
    if(vn>0){
      P.vx-=vn*nx; P.vz-=vn*nz;                 /* stop, don't bounce */
      P.vx*=0.94; P.vz*=0.94;
      if(vn>9)spawnBurst(P.x+nx*1.2,0.55,P.z+nz*1.2,0xbfeef5,14,4.2,0.65,0.75);
      if(vn>11&&splashCool<=0){achieve('splash');splashCool=6;}
    }
  }
  splashCool-=dt;
  /* visible obstacles only (trees, houses, posts): slide around them
     gently instead of bouncing off */
  for(var i=0;i<colliders.length;i++){
    var c=colliders[i],dx=P.x-c.x,dz=P.z-c.z,d2=dx*dx+dz*dz,rr=c.r+1.15;
    if(d2<rr*rr&&d2>0.0001&&P.y<2.2){
      var d=Math.sqrt(d2), ux=dx/d, uz=dz/d;
      P.x=c.x+ux*rr; P.z=c.z+uz*rr;
      var cvn=P.vx*ux+P.vz*uz;
      if(cvn<0){
        P.vx-=cvn*ux; P.vz-=cvn*uz;             /* keep the sideways slide */
        P.vx*=0.93; P.vz*=0.93;
        if(cvn<-10){
          shake=Math.min(0.6,shake+Math.min(0.4,-cvn*0.016));
          spawnBurst(P.x-ux*1.4,0.9,P.z-uz*1.4,0xffd166,12,4.2,0.45,0.4);
          beep(92,0.2,'triangle',0.16);
          if(navigator.vibrate)navigator.vibrate(20);
        }
      }
    }
  }
  /* drift smoke + skid marks + score */
  if(P.drifting){
    driftTime+=dt; driftScore+=dt*Math.round(P.slip*3);
    var bx=P.x-fx*1.7, bz=P.z-fz*1.7;
    [-1,1].forEach(function(side){
      var wx=bx+rx*side*0.95, wz=bz+rz*side*0.95;
      spawnParticle(wx,0.42,wz,-P.vx*0.12+(Math.random()-0.5)*1.6,1.1+Math.random(),-P.vz*0.12+(Math.random()-0.5)*1.6,
        0.85,1.05,0xe8f0f2,0.42,1.6,2.4);
    });
    skidTimer-=dt;
    if(skidTimer<=0){
      skidTimer=0.045;
      spawnSkid(bx+rx*0.95,bz+rz*0.95,P.heading);
      spawnSkid(bx-rx*0.95,bz-rz*0.95,P.heading);
    }
    if(driftTime>2.6)achieve('driftKing');
  }else if(driftScore>40){
    showCombo('↷ DRIFT +'+driftScore);
    driftScore=0; driftTime=0;
  }else{driftScore=0;driftTime=Math.max(0,driftTime-dt*2);}
  /* boost trail */
  if(boosting){
    spawnParticle(P.x-fx*2.8,0.45,P.z-fz*2.8,-fx*7+(Math.random()-0.5)*2,0.7,-fz*7+(Math.random()-0.5)*2,
      0.42,0.95,0x35d6e8,0.65,0,1.6);
  }
  /* launch pads */
  animated.pads.forEach(function(pad){
    pad.cool-=dt;
    var pd=Math.hypot(P.x-pad.x,P.z-pad.z);
    if(pd<2.6&&pad.cool<=0&&!P.airborne&&Math.abs(P.speed)>4){
      P.vy=14; P.airborne=true; airTime=0; pad.cool=2.5; achieve('pad'); beep(520,0.28,'sine',0.14);
      spawnBurst(pad.x,0.6,pad.z,0x2ee6c8,20,5.5,0.65,0.6);
      shake=Math.min(0.5,shake+0.16);
    }
    var s=1+Math.sin(elapsed*4)*0.08;
    pad.ring.scale.set(s,s,1);
    pad.ring.material.opacity=pad.cool>0?0.2:0.75;
  });
  /* vertical + landing */
  if(P.airborne||P.y>0){
    airTime+=dt;
    P.vy-=27*dt; P.y+=P.vy*dt;
    if(airTime>1.05)achieve('bigAir');
    if(P.y<=0){
      P.y=0; P.airborne=false; P.tilt=1;
      var impact=Math.min(1,Math.abs(P.vy)/15); P.vy=0;
      spawnBurst(P.x,0.35,P.z,0xd9e8dd,Math.round(8+impact*16),3.6+impact*3,0.6,0.95);
      shake=Math.min(0.7,shake+impact*0.34);
      beep(78,0.2,'triangle',0.16);
      if(navigator.vibrate&&impact>0.45)navigator.vibrate(22);
    }
  }
  /* coins */
  coins.forEach(function(c){
    if(c.got)return;
    c.grp.rotation.y+=dt*2.6;
    c.grp.position.y=c.baseY+Math.sin(elapsed*2.4+c.phase)*0.24;
    var dx=P.x-c.x, dz=P.z-c.z, d=Math.hypot(dx,dz);
    if(started&&d<5.2&&d>0.01&&Math.abs(P.y+1.2-c.grp.position.y)<2.6){
      /* magnet pull */
      c.grp.position.x+=dx/d*dt*(5.4-d)*2.4;
      c.grp.position.z+=dz/d*dt*(5.4-d)*2.4;
      c.x=c.grp.position.x; c.z=c.grp.position.z;
    }
    if(started&&d<2.1&&Math.abs(P.y+1.2-c.grp.position.y)<2.8)collectCoin(c);
  });
  /* apply to mesh */
  car.position.set(P.x,P.y,P.z);
  car.rotation.y=P.heading+Math.PI;
  P.tilt=Math.max(0,P.tilt-dt*3.2);
  var squash=1-Math.sin(P.tilt*Math.PI)*0.14;
  activeBody.scale.set(1+(1-squash)*0.7,squash,1+(1-squash)*0.7);
  activeBody.rotation.z=-P.steer*Math.min(1,Math.abs(P.speed)/26)*(P.drifting?0.11:0.07)*VS.lean;
  activeBody.rotation.x=P.airborne?Math.max(-0.24,Math.min(0.32,-P.vy*0.014)):(input.gas&&canDrive?-0.024:input.brake&&P.speed>2?0.032:0);
  var spin=P.speed*dt/0.52;
  activeWheels.forEach(function(w){w.rotation.x+=spin;});
  activeFront.forEach(function(w){w.rotation.y=P.steer*0.46;});
  if(roverBody.userData.beacon)roverBody.userData.beacon.material.emissiveIntensity=1+Math.sin(elapsed*6)*0.9;
  activeFlames.forEach(function(f){
    f.visible=boosting;
    if(boosting)f.scale.set(1.15,0.85+Math.random()*0.85,1.15);
  });
  headBeam.position.set(P.x+fx*2.4,1.6+P.y,P.z+fz*2.4);
  headBeam.target.position.set(P.x+fx*30,0,P.z+fz*30);
  /* audio: engine pitch + skid noise */
  if(AC&&engineGain){
    var target=soundOn&&started&&!paused?0.016+Math.abs(P.speed)*0.0011+(boosting?0.012:0):0;
    engineGain.gain.value+=(target-engineGain.gain.value)*Math.min(1,dt*6);
    var rpm=52+Math.abs(P.speed)*4.6+(input.gas&&canDrive?18:0)+(boosting?26:0);
    engineOsc.frequency.value=rpm; engineOsc._sub.frequency.value=rpm*0.5;
    engineFilter.frequency.value=380+Math.abs(P.speed)*28+(boosting?500:0);
    if(skidGain){
      var skidT=soundOn&&P.drifting?Math.min(0.09,P.slip*0.011):0;
      skidGain.gain.value+=(skidT-skidGain.gain.value)*Math.min(1,dt*9);
    }
  }
  /* --- zones --- */
  var nearest=null,nd=1e9;
  ZONES.forEach(function(z){
    var d=Math.hypot(P.x-z.x,P.z-z.z);
    if(d<z.r&&d<nd){nd=d;nearest=z;}
  });
  if(nearest!==currentZone){
    currentZone=nearest;
    if(nearest){
      zoneNameEl.textContent=nearest[lang].name;
      if(started)showZoneBanner(nearest);
      if(!visited[nearest.id]){
        visited[nearest.id]=true; updateObjective();
        if(Object.keys(visited).length>=ZONES.length)achieve('explorer');
      }
      if(started&&panelDismissedFor!==nearest.id)showZonePanel(nearest);
    }else{
      zoneNameEl.textContent=t('exploring');
      panel.classList.remove('show');
      panelDismissedFor=null;
    }
  }
  /* HUD: speedo gauge, nitro, drift, fx overlays */
  var kmh=Math.round(Math.abs(P.speed)*3.2);
  speedEl.textContent=kmh;
  var frac=Math.min(1,kmh/155);
  var arc=document.getElementById('speedArc');
  if(arc){arc.style.strokeDashoffset=String(164*(1-frac));
    arc.style.stroke=boosting?'#ffd166':'#2ee6c8';}
  var needle=document.getElementById('needle');
  if(needle)needle.style.transform='rotate('+(-90+frac*180)+'deg)';
  var nb=document.getElementById('nitroBar');
  if(nb)nb.style.width=(nitro*100)+'%';
  var dl=document.getElementById('driftLbl');
  if(dl)dl.classList.toggle('on',P.drifting);
  var speedFrac=Math.min(1,Math.abs(P.speed)/52);
  document.getElementById('vignette').style.opacity=String(boosting?0.85:speedFrac*0.4);
  document.getElementById('speedFx').style.opacity=String(boosting&&!reduced?0.75:0);
  /* minimap ~12fps */
  mmTimer-=dt;
  if(mmTimer<=0){mmTimer=quality==='low'?0.25:(isPhone?0.18:0.085); drawMinimap();
    if(document.getElementById('mapSheet').classList.contains('open'))drawMapCanvas();}
  /* --- environment animation --- */
  envMix+= ((isNight?1:0)-envMix)*Math.min(1,dt*1.25);
  applyEnv(envMix);
  animated.clouds.forEach(function(cl,i){
    cl.position.x+=dt*(1.1+(i%4)*0.35);
    cl.position.y+=Math.sin(elapsed*0.35+i*1.7)*dt*0.35;
    if(cl.position.x>215)cl.position.x=-215;
  });
  if(animated.water){
    animated.water.position.y=-1.6+Math.sin(elapsed*0.7)*0.14;
    animated.water.rotation.z=elapsed*0.006;
  }
  animated.foam.forEach(function(ring){
    var ph=(elapsed*0.14+ring.userData.phase)%1;
    var sc=1+ph*0.055;
    ring.scale.set(sc,sc,1);
    ring.material.opacity=0.38*(1-ph)*(1-envMix*0.55);
  });
  if(!reduced)animated.trees.forEach(function(tr){
    tr.rotation.z=Math.sin(elapsed*1.15+tr.userData.phase)*0.016;
    tr.rotation.x=Math.cos(elapsed*0.9+tr.userData.phase)*0.011;
  });
  animated.birds.forEach(function(flock){
    var u=flock.userData, a=elapsed*u.speed+u.phase;
    flock.position.set(Math.cos(a)*u.r,u.h+Math.sin(elapsed*0.5+u.phase)*2.4,Math.sin(a)*u.r);
    flock.rotation.y=-a+(u.speed<0?Math.PI:0);
    flock.children.forEach(function(bird){
      var flap=Math.sin(elapsed*9+bird.userData.phase)*0.72;
      bird.userData.wl.rotation.z=flap;
      bird.userData.wr.rotation.z=-flap;
    });
  });
  /* sky life: drones, holograms, satellite, planets, balloons, plane */
  animated.drones.forEach(function(d,di){
    var cfg=d.userData.cfg, a=elapsed*cfg.speed+cfg.phase;
    var dir=cfg.speed<0?-1:1;
    d.position.set(cfg.x+Math.cos(a)*cfg.r,
      cfg.h+Math.sin(elapsed*1.7+cfg.phase)*0.85,
      cfg.z+Math.sin(a)*cfg.r);
    d.rotation.y=Math.atan2(-Math.sin(a)*dir,Math.cos(a)*dir);
    d.rotation.x=0.16; d.rotation.z=0.14*dir;
    d.userData.rotors.forEach(function(r,ri){r.rotation.y+=dt*44*(ri%2?1:-1);});
    d.userData.ledMat.emissiveIntensity=1.1+Math.sin(elapsed*5+di*1.6)*0.9;
  });
  animated.holograms.forEach(function(h){
    h.rotation.y+=dt*h.userData.spin;
    h.position.y=h.userData.baseY+Math.sin(elapsed*0.9+h.userData.phase)*0.7;
    h.userData.ring.rotation.y-=dt*0.9;
  });
  if(animated.sky){
    var sky=animated.sky;
    sky.planets.forEach(function(p,i){p.rotation.y+=dt*(0.016+i*0.007);});
    sky.balloons.forEach(function(b){
      var u=b.userData, a=elapsed*u.speed+u.phase;
      b.position.set(Math.cos(a)*u.r,u.h+Math.sin(elapsed*0.45+u.phase)*2.2,Math.sin(a)*u.r);
      b.rotation.y=-a; b.rotation.z=Math.sin(elapsed*0.6+u.phase)*0.045;
    });
    if(sky.satellite){
      var sa=-elapsed*0.042+2.1;
      sky.satellite.position.set(Math.cos(sa)*104,67+Math.sin(elapsed*0.4)*2.5,Math.sin(sa)*104);
      sky.satellite.rotation.y=-sa+Math.PI;
      sky.satellite.rotation.z=0.22;
      sky.satellite.userData.blinkMat.emissiveIntensity=Math.sin(elapsed*4.2)>0.35?2.6:0.12;
    }
    if(sky.plane){
      var pa=elapsed*0.052+1.05;
      sky.plane.position.set(Math.cos(pa)*126,57+Math.sin(elapsed*0.5)*1.8,Math.sin(pa)*126);
      sky.plane.rotation.y=-pa;
      sky.plane.userData.prop.rotation.z+=dt*30;
      var bp=sky.plane.userData.bannerGeo.attributes.position;
      for(var vi2=0;vi2<bp.count;vi2++){
        var bxv=bp.getX(vi2);
        bp.setZ(vi2,Math.sin(elapsed*3.1+bxv*0.5)*0.38*((bxv+15)/30));
      }
      bp.needsUpdate=true;
    }
  }
  if(animated.beacon){
    animated.beacon.rotation.y+=dt*0.9;
    animated.beacon.position.y=7.6+Math.sin(elapsed*1.6)*0.35;
  }
  if(animated.windmill)animated.windmill.rotation.z+=dt*1.15;
  if(animated.iaHero){
    animated.iaHero.rotation.y+=dt*(reduced?0.12:0.5);
    animated.iaHero.position.y=16.6+Math.sin(elapsed*1.25)*0.34;
    if(animated.iaHero.userData.diamond)animated.iaHero.userData.diamond.rotation.y+=dt*2.2;
  }
  if(animated.iaGarden)animated.iaGarden.rotation.y-=dt*(reduced?0.1:0.42);
  if(animated.iaHalo){animated.iaHalo.rotation.z+=dt*0.35;
    animated.iaHalo.position.y=16.6+Math.sin(elapsed*1.25)*0.34;}
  if(animated.iaLight)animated.iaLight.intensity=90+envMix*220;
  if(animated.envelope)animated.envelope.position.y=3.1+Math.sin(elapsed*1.3)*0.28;
  animated.flags.forEach(function(fl){
    var pos=fl.geometry.attributes.position;
    for(var vi=0;vi<pos.count;vi++){
      var fxv=pos.getX(vi);
      pos.setZ(vi,Math.sin(elapsed*6+fxv*1.7)*(fxv+1.7)*0.09);
    }
    pos.needsUpdate=true;
  });
  for(var ci2=0;ci2<SOCIALS.length;ci2++){
    var cube=animated['cube'+ci2];
    if(cube){
      cube.position.y=cube.userData.floatBase+Math.sin(elapsed*1.4+cube.userData.phase)*0.45;
      cube.rotation.y+=dt*0.45;
    }
  }
  updateParticles(dt);
  updateSkids(dt);
  updateConfetti(dt);
  /* --- camera ---
     The user's angle, height and zoom persist until they change them:
     no auto-recentre, no speed zoom. Current values damp smoothly
     toward the targets the drag / pinch / wheel set. */
  var dampK=reduced?1:1-Math.exp(-dt*9);
  camYaw+=(camYawT-camYaw)*dampK;
  camDist+=(camDistT-camDist)*dampK;
  camHeight+=(camHeightT-camHeight)*dampK;
  /* translate with the car 1:1 so follow lag never changes the zoom */
  if(started){
    camPos.x+=P.x-lastCarX;
    camPos.y+=(P.y-lastCarY)*0.55;
    camPos.z+=P.z-lastCarZ;
  }
  lastCarX=P.x; lastCarY=P.y; lastCarZ=P.z;
  var camAng=P.heading+Math.PI+camYaw;
  var introOrbit=started?0:Math.sin(elapsed*0.22)*7;
  var tx,tz,ty;
  if(started){
    tx=P.x+Math.sin(camAng)*camDist;
    tz=P.z+Math.cos(camAng)*camDist;
    ty=camHeight+P.y*0.55;
    /* lift over trees/houses/posts instead of clipping through them */
    for(var cci=0;cci<colliders.length;cci++){
      var cc=colliders[cci],cdx=tx-cc.x,cdz=tz-cc.z,crr=cc.r+1.7;
      if(cdx*cdx+cdz*cdz<crr*crr&&ty<11.5)ty=11.5;
    }
  }else{
    tx=introOrbit; tz=17; ty=10.5;
  }
  var lerpF=reduced?1:1-Math.exp(-dt*(started?5.4:1.7));
  camPos.x+=(tx-camPos.x)*lerpF;
  camPos.y+=(ty-camPos.y)*lerpF;
  camPos.z+=(tz-camPos.z)*lerpF;
  camera.position.copy(camPos);
  if(shake>0.003&&!reduced){
    camera.position.x+=(Math.random()-0.5)*shake;
    camera.position.y+=(Math.random()-0.5)*shake*0.7;
    camera.position.z+=(Math.random()-0.5)*shake;
    shake*=Math.pow(0.0018,dt); /* fast decay */
  }else shake=0;
  if(started){
    var ahead=5*Math.cos(camYaw);
    lookTarget.set(P.x+fx*ahead,1.6+P.y*0.7,P.z+fz*ahead);
  }else{
    lookTarget.set(0,5.6,54);
  }
  camera.lookAt(lookTarget);
}

var frameNo=0,sheetOpen=false,lastRenderT=0;
function animate(){
  requestAnimationFrame(animate);
  if(document.hidden)return;
  var _now=performance.now();
  if(!started&&_now-lastRenderT<50)return; /* ~20fps intro behind loader */
  if((paused||sheetOpen)&&_now-lastRenderT<400)return; /* sheets: near-static */
  lastRenderT=_now;
  if((++frameNo%6)===0)sheetOpen=!!document.querySelector('.sheet.open');
  try{
    var nowT=performance.now();
    var dt=Math.min((nowT-lastFrameT)/1000,0.05);
    lastFrameT=nowT;
    if(dt>0.034)slowFrames++; else slowFrames=Math.max(0,slowFrames-2);
    /* paused or reading a sheet: world holds still, car can't roll away */
    if(paused||sheetOpen){renderer.render(scene,camera);return;}
    elapsed+=dt;
    step(dt);
    renderer.render(scene,camera);
  }catch(e){
    errBox.style.display='block';
    errBox.textContent='Render error: '+e.message;
  }
}
applyLang();
applyEnv(0);
applyQuality(quality);
updateCoinHud(false);
drawMinimap();
animate();
})();
