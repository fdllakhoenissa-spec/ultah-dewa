/* ====== ISI BAGIAN INI ====== */
var CFG={tgl:[2024,5,20],tglIn:"20052024",kode:"ciboer",ultah:"20072007",lahir:[2006,12,14]};
var CAL_MSG="14 Desember 2006: hari dunia kedatangan orang paling spesial buat aku 🥹💙 (edit tulisan ini)";
var QUIZ=[ /* q=pertanyaan, o=pilihan, a=index jawaban benar (mulai dari 0) */
{q:"Makanan kesukaan Lala apa?",o:["Dimsum","Seblak","Mie"],a:0},
{q:"Lala lebih suka pedes atau manis?",o:["Pedes","Manis"],a:0},
{q:"Lala suka kopi atau boba?",o:["Boba","Kopi"],a:0},
{q:"Lala pengen punya anak apa ngga?",o:["Iya","Ngga"],a:1},
{q:"Kalo Lala ngambek, biasanya ngapain?",o:["Diem","Ngomong mulu"],a:0}];
var PLACES=["Bandung - Ciwidey","Bandung - Braga","Bandung - Fila Bobocabin","Cirebon - Bioskop Ramayana","Cirebon - Bioskop CSB","Pantai Pangandaran","Fila Puncak Ciremai","Fila Ciboer","Main ke cafe terdekat saja","Ga kemana-mana"];
var SECRET=[
"Selamat ulang tahun, sayang 💙 Di ruangan rahasia ini aku mau jujur: aku sayang banget sama kamu, lebih dari yang bisa aku tulis di web ini.",
"Sejak 20 Mei 2024 di Ciboer, hidup aku rasanya punya tempat pulang. Ternyata tempat pulang itu bukan cuma tempat, tapi seseorang, dan itu kamu.",
"Makasih ya udah sabar sama aku, udah mau dengerin, udah mau tetap di sini waktu aku lagi nggak jadi versi terbaik aku. Kamu itu alasan aku pengen jadi orang yang lebih baik.",
"Jauh dari kamu itu bikin aku sadar, hal-hal kecil kayak dengerin cerita kamu atau lihat kamu senyum itu ternyata hal yang paling aku kangenin.",
"Semoga di umur yang baru ini kamu selalu sehat, bahagia, dan dikelilingi orang-orang yang sayang sama kamu. Semoga semua doa yang kamu tiup di lilin tadi satu-satu jadi nyata.",
"Dan kalau boleh aku nitip satu doa: semoga aku masih boleh jadi bagian dari cerita kamu, hari ini, besok, dan seterusnya. 🫶",
"Sampai ketemu pas kamu pulang nanti ya. Aku udah siap jalan-jalan, makan dimsum, minum boba, dan meluk kamu lama banget. Aku sayang kamu. 💙"];
/* ====== LAGU: tiap halaman beda (sintesis, tanpa file). Untuk mp3 sendiri, isi src di sini saat web di-hosting sendiri ====== */
var MUS=[{src:"",base:60,tempo:520,n:[0,4,7,12,7,4,0,-3,0,4,7,9,7,4,2,0]},
{src:"",base:64,tempo:330,n:[0,0,7,7,9,9,7,5,5,4,4,2,2,0,7,12]},
{src:"",base:65,tempo:420,n:[0,4,7,4,9,7,12,9,7,4,5,2,4,0,2,-1]},
{src:"",base:62,tempo:450,n:[0,2,4,7,4,2,0,-5,0,4,7,11,7,4,2,0]},
{src:"",base:57,tempo:640,n:[0,7,12,7,3,10,15,10,5,12,17,12,7,3,2,0]}];
/* =========================== */

// stiker biru
var SK=["☁️","🐳","✨","🫧","🦋","💙","🌙","🐬","🫐","❄️","⭐","🪼"],st=document.getElementById("st");
for(var i=0;i<18;i++){var s=document.createElement("span");s.textContent=SK[i%SK.length];s.style.left=(Math.random()*94)+"%";s.style.top=(Math.random()*90)+"%";s.style.fontSize=(20+Math.random()*22)+"px";s.style.animationDelay=(Math.random()*5)+"s";st.appendChild(s)}

// navigasi
var cur=0,ctx,on=false,tmr,au;
function go(n){cur=n;document.querySelectorAll(".pg").forEach(function(e,i){e.classList.toggle("on",i==n)});document.querySelectorAll("#dots span").forEach(function(e,i){e.classList.toggle("on",i==n)});window.scrollTo(0,0);if(on)play()}

// musik
function tm(){on=!on;document.getElementById("mu").textContent=on?"🎵 Musik: nyala":"🎵 Musik: mati";if(on)play();else stop()}
function stop(){clearTimeout(tmr);if(au){au.pause();au=null}}
function play(){stop();var m=MUS[cur];
if(m.src){au=new Audio(m.src);au.loop=true;au.play().catch(function(){});return}
try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch(e){return}
var k=0;(function step(){var f=440*Math.pow(2,(m.base+m.n[k%m.n.length]-69)/12),o=ctx.createOscillator(),g=ctx.createGain();
o.type="triangle";o.frequency.value=f;o.connect(g);g.connect(ctx.destination);var t=ctx.currentTime;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+m.tempo/1000*1.6);
o.start(t);o.stop(t+m.tempo/1000*1.7);k++;tmr=setTimeout(step,m.tempo)})()}

// halaman 1
function dg(s){return s.replace(/\D/g,"")}
function ug(){var a=dg(document.getElementById("g1").value)==CFG.tglIn,b=document.getElementById("g2").value.trim().toLowerCase()==CFG.kode,m=document.getElementById("gm");
if(a&&b){document.getElementById("gate").style.display="none";document.getElementById("open").style.display="block";if(!on)tm();tick();setInterval(tick,1000)}
else{m.textContent=!a&&!b?"Dua-duanya masih salah 🙈":!a?"Tanggalnya belum pas, coba ingat lagi 🫧":"Tempatnya belum bener nih 🙈";var c=document.getElementById("gate");c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake")}}
function tick(){var s=new Date(CFG.tgl[0],CFG.tgl[1]-1,CFG.tgl[2]),n=new Date(),y=n.getFullYear()-s.getFullYear(),mo=n.getMonth()-s.getMonth(),d=n.getDate()-s.getDate();
if(d<0){mo--;d+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(mo<0){y--;mo+=12}
var h=n.getHours(),mi=n.getMinutes(),se=n.getSeconds(),tot=Math.floor((n-s)/864e5);
var v=[[y,"tahun"],[mo,"bulan"],[d,"hari"],[h,"jam"],[mi,"menit"],[se,"detik"]];
document.getElementById("tm").innerHTML=v.map(function(x){return"<div><b>"+x[0]+"</b><small>"+x[1]+"</small></div>"}).join("")+"<div style='grid-column:1/-1'><small>total "+tot+" hari 💙</small></div>"}
function sk(t){document.getElementById("sm").textContent=t}

// halaman 2: kuis
var qi=0,sc=0,qd=false,sd=false;
function ck1(){if(qd&&sd){document.getElementById("n1").style.display="";document.getElementById("h1").style.display="none"}}
function rq(){var b=document.getElementById("qz");if(qi>=QUIZ.length){qd=true;ck1();b.innerHTML="<p style='font-size:18px'>Skor kamu: <b>"+sc+"/"+QUIZ.length+"</b> "+(sc>=4?"🥹 kamu kenal aku banget!":"😆 masih perlu belajar lagi nih!")+"</p><button onclick='qi=0;sc=0;rq()'>Ulangi</button>";return}
var q=QUIZ[qi];b.innerHTML="<p><b>"+(qi+1)+"/"+QUIZ.length+".</b> "+q.q+"</p>"+q.o.map(function(o,i){return"<button class='opt' onclick='ans(this,"+i+")'>"+o+"</button>"}).join("")}
function ans(el,i){var q=QUIZ[qi],bs=el.parentNode.querySelectorAll(".opt");bs.forEach(function(b,j){b.disabled=true;if(j==q.a)b.classList.add("ok")});if(i==q.a)sc++;else el.classList.add("no");setTimeout(function(){qi++;rq()},900)}
rq();
// spin wheel (jatah 3 kali)
var wh=document.getElementById("wh"),rot=0,hasil=[],JATAH=3;
PLACES.forEach(function(p,i){var c=i*36+18,e=document.createElement("i");e.textContent=i+1;e.style.transform="rotate("+c+"deg) translateY(-94px) rotate("+(-c)+"deg) translate(-50%,-50%)";if(i%4==3)e.className="d";wh.appendChild(e)});
function sp(){if(hasil.length>=JATAH)return;var b=document.getElementById("sb");b.disabled=true;
var sisa=[];PLACES.forEach(function(p,i){if(hasil.indexOf(i)<0)sisa.push(i)});var idx=sisa[Math.floor(Math.random()*sisa.length)];
var tg=((342-idx*36)%360+360)%360,cu=rot%360,d=((tg-cu)%360+360)%360;rot+=1440+d+(Math.random()*20-10);
wh.style.transform="rotate("+rot+"deg)";document.getElementById("sr").textContent="Berputar... 🌀";
setTimeout(function(){hasil.push(idx);
document.getElementById("sr").textContent="Putaran ke-"+hasil.length+": "+PLACES[idx]+" 🎉";
var s=JATAH-hasil.length;document.getElementById("rem").textContent=s>0?"Sisa putaran: "+s:"Putaran habis 💙";
if(s>0){b.disabled=false}else{b.textContent="Putaran habis 🔒";
document.getElementById("fin").style.display="block";
document.getElementById("fin").innerHTML="<b>📸 Hasil spin kamu</b>"+hasil.map(function(x,k){return"<p>"+(k+1)+". "+PLACES[x]+"</p>"}).join("")+"<p>Screenshot layar ini terus kirim ke Lala ya! 💙</p>";
sd=true;ck1()}},4100)}

// halaman 3
var blown=false,iv,tt;
function bw(){if(blown)return;blown=true;document.getElementById("ck").classList.add("out");document.getElementById("tp").style.display="none";document.getElementById("bm").textContent="Make a wish... 💫";setTimeout(duar,700)}
function boom(x,y,n){var E=["✨","💙","🫧","⭐","❄️"];for(var i=0;i<n;i++){var e=document.createElement("span"),a=Math.random()*6.28,d=80+Math.random()*140;e.textContent=E[i%E.length];e.style.cssText="position:fixed;z-index:30;pointer-events:none;font-size:"+(16+Math.random()*16)+"px;left:"+x+"px;top:"+y+"px;transition:transform 1.4s ease-out,opacity 1.4s";document.body.appendChild(e);(function(e,a,d){setTimeout(function(){e.style.transform="translate("+Math.cos(a)*d+"px,"+Math.sin(a)*d+"px) rotate(200deg)";e.style.opacity=0},30);setTimeout(function(){e.remove()},1500)})(e,a,d)}}
function snd(){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type="sawtooth";o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(30,t+.5);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.7)}catch(e){}}
function duar(){document.getElementById("dr").style.display="flex";var k=0;iv=setInterval(function(){boom(innerWidth*(.15+Math.random()*.7),innerHeight*(.12+Math.random()*.5),22);if(k%2==0)snd();if(++k>=9)clearInterval(iv)},650);tt=setTimeout(nx,7000)}
function nx(){clearInterval(iv);clearTimeout(tt);document.getElementById("dr").style.display="none";go(3)}
document.querySelectorAll(".bl").forEach(function(b){b.onclick=function(){b.classList.add("p");setTimeout(function(){b.classList.remove("p")},1800)}});

// halaman 4 (kalender)
function mkcal(){var L=CFG.lahir,f=new Date(L[0],L[1]-1,1).getDay(),n=new Date(L[0],L[1],0).getDate(),H=["Min","Sen","Sel","Rab","Kam","Jum","Sab"],B=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
document.getElementById("cm").textContent=B[L[1]-1]+" "+L[0];
var s=H.map(function(x){return"<b class='dn'>"+x+"</b>"}).join("");for(var i=0;i<f;i++)s+="<span></span>";
for(var d=1;d<=n;d++)s+=d==L[2]?"<button class='bd' onclick='bday(this)'>"+d+"<small>🎂</small></button>":"<span class='dy'>"+d+"</span>";
document.getElementById("cal").innerHTML=s}
mkcal();
function bday(el){var r=el.getBoundingClientRect();boom(r.left+r.width/2,r.top+r.height/2,26);document.getElementById("cmsg").textContent=CAL_MSG;document.getElementById("n3").style.display=""}

// halaman 5 (secret room)
function us(){if(dg(document.getElementById("s1").value)==CFG.ultah){document.getElementById("li").textContent="🔓";setTimeout(function(){document.getElementById("sl").style.display="none";var c=document.getElementById("sc");c.style.display="block";c.innerHTML="<div class='card'><h2>💌 Untukmu</h2>"+SECRET.map(function(t,i){return"<div class='q' style='animation-delay:"+i*.4+"s'>"+t+"</div>"}).join("")+"</div>"},700)}
else{document.getElementById("sm2").textContent="Belum pas, coba lagi ya 🙈";var c=document.getElementById("sl");c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake")}}