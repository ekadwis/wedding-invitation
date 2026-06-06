// ============================================================
//  APP LOGIC — Undangan Pernikahan (Fase 1: lokal)
//  Bagian Supabase ditandai dengan  // [SUPABASE]  untuk Fase 2
// ============================================================
const C = window.WEDDING_CONFIG;

/* ---------- 1. PERSONALISASI NAMA TAMU (dari ?to=) ---------- */
function getGuestName(){
  const p = new URLSearchParams(location.search);
  const raw = p.get("to") || p.get("kepada") || "";
  if(!raw) return "Tamu Undangan";
  // dukung "+" dan "%20" sebagai spasi
  return decodeURIComponent(raw.replace(/\+/g," ")).trim();
}
const GUEST = getGuestName();
document.getElementById("guest-name").textContent = GUEST;

/* ---------- 2. ISI KONTEN DARI CONFIG ---------- */
function fmtNamesShort(){ return `${C.bride.short} & ${C.groom.short}`; }
document.getElementById("cover-names").textContent = fmtNamesShort();
document.getElementById("closing-names").textContent = fmtNamesShort();
document.getElementById("h-bride").textContent = C.bride.short;
document.getElementById("h-groom").textContent = C.groom.short;
document.getElementById("hero-photo").src = C.gallery[0];
document.title = `${fmtNamesShort()} — Undangan Pernikahan`;

// tanggal hero & cover
const wd = new Date(C.weddingDate);
const longDate = wd.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
document.getElementById("h-date").textContent = longDate;
const dd=String(wd.getDate()).padStart(2,"0"), mm=String(wd.getMonth()+1).padStart(2,"0");
document.getElementById("cover-date").textContent = `${dd} . ${mm} . ${wd.getFullYear()}`;

// quote
if(C.quote){ document.getElementById("h-quote").textContent = C.quote; }

// mempelai
function personHTML(p){
  return `<img class="ph" src="${p.photo}" alt="${p.name}">
    <h3>${p.name}</h3>
    <div class="ig">${p.ig||""}</div>
    <p>${p.parents||""}</p>`;
}
document.getElementById("p-bride").innerHTML = personHTML(C.bride);
document.getElementById("p-groom").innerHTML = personHTML(C.groom);

// timeline
document.getElementById("timeline").innerHTML = C.story.map(s=>`
  <div class="tl-item">
    <div class="tl-year">${s.year}</div>
    <div class="tl-body"><h3>${s.title}</h3><p>${s.text}</p></div>
  </div>`).join("");

// events
document.getElementById("events").innerHTML = C.events.map(e=>`
  <div class="event-card">
    <h3>${e.title}</h3>
    <div class="when">${e.date}</div>
    <div class="when">${e.time}</div>
    <div class="place">${e.place}</div>
    <div class="addr">${e.address}</div>
    <a class="maps-btn" href="${e.maps}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
      Buka di Google Maps
    </a>
  </div>`).join("");

// gallery
document.getElementById("gallery").innerHTML = C.gallery.map(src=>`
  <div><img src="${src}" alt="" loading="lazy"></div>`).join("");

// banks
document.getElementById("banks").innerHTML = C.banks.map((b,i)=>`
  <div class="bank-card">
    <div class="bname">${b.bank}</div>
    <div class="bnum" id="bn-${i}">${b.number}</div>
    <div class="bholder">a.n. ${b.holder}</div>
    <button class="copy-btn" data-num="${b.number}" data-i="${i}">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
      Salin Nomor
    </button>
  </div>`).join("");
if(C.giftAddress){
  document.getElementById("gift-addr").innerHTML = `📦 Kirim kado: <strong>${C.giftAddress}</strong>`;
}
// copy handler
document.getElementById("banks").addEventListener("click",e=>{
  const btn = e.target.closest(".copy-btn"); if(!btn) return;
  navigator.clipboard.writeText(btn.dataset.num).then(()=>{
    btn.classList.add("done"); btn.innerHTML = "✓ Tersalin";
    setTimeout(()=>{btn.classList.remove("done");
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Salin Nomor`;
    },1800);
  });
});

/* ---------- 3. COVER: BUKA UNDANGAN ---------- */
const cover = document.getElementById("cover");
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");
if(C.music){ music.src = C.music; }

document.getElementById("open-btn").addEventListener("click",()=>{
  cover.classList.add("hide");
  document.body.classList.remove("locked");
  window.scrollTo(0,0);
  if(C.music){
    music.play().then(()=>{
      musicBtn.classList.add("show","playing");
    }).catch(()=>{ musicBtn.classList.add("show"); });
  }
});
musicBtn.addEventListener("click",()=>{
  if(music.paused){ music.play(); musicBtn.classList.add("playing"); }
  else{ music.pause(); musicBtn.classList.remove("playing"); }
});

/* ---------- 4. COUNTDOWN ---------- */
function tick(){
  const diff = wd.getTime() - Date.now();
  const set=(id,v)=>document.getElementById(id).textContent = v<0?0:v;
  if(diff<=0){ set("cd-d",0);set("cd-h",0);set("cd-m",0);set("cd-s",0); return; }
  const s=Math.floor(diff/1000);
  set("cd-d",Math.floor(s/86400));
  set("cd-h",Math.floor((s%86400)/3600));
  set("cd-m",Math.floor((s%3600)/60));
  set("cd-s",s%60);
}
tick(); setInterval(tick,1000);

/* ---------- 5. SHARE WHATSAPP ---------- */
document.getElementById("share-wa").href =
  `https://wa.me/?text=${encodeURIComponent(
    `Undangan Pernikahan ${fmtNamesShort()} - ${longDate}. Lihat undangan: ${location.origin+location.pathname}`
  )}`;

/* ---------- 6. REVEAL ON SCROLL ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}
}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* ============================================================
   7. BUKU TAMU / RSVP  — FASE 2: Supabase + realtime
   --------------------------------------------------------------
   Jika C.supabase.url & anonKey terisi  -> pakai Supabase (tersimpan + realtime)
   Jika kosong                            -> fallback mode lokal (Fase 1)
   ============================================================ */

let WISHES = [];
let sb = null;                 // client supabase
const USE_SB = !!(C.supabase && C.supabase.url && C.supabase.anonKey);
if(USE_SB){
  sb = supabase.createClient(C.supabase.url, C.supabase.anonKey);
}

function timeAgo(ts){
  const diff=(Date.now()-ts)/1000;
  if(diff<60) return "baru saja";
  if(diff<3600) return Math.floor(diff/60)+" menit lalu";
  if(diff<86400) return Math.floor(diff/3600)+" jam lalu";
  return Math.floor(diff/86400)+" hari lalu";
}
function statusLabel(a){return a==="hadir"?["Hadir","yes"]:a==="tidak"?["Tidak Hadir","no"]:["Mungkin",""];}

function renderWishes(){
  const box=document.getElementById("wishes-list");
  if(!WISHES.length){ box.innerHTML=`<div class="wishes-empty">Belum ada ucapan. Jadilah yang pertama 💌</div>`; return; }
  box.innerHTML = WISHES.map(w=>{
    const [lbl,cls]=statusLabel(w.attend);
    return `<div class="wish">
      <div class="wtop"><span class="wname">${escapeHtml(w.name)}</span>
        <span class="wstatus ${cls}">${lbl}</span></div>
      <div class="wmsg">${escapeHtml(w.message)}</div>
      <div class="wtime">${timeAgo(w.ts)}</div>
    </div>`;
  }).join("");
}
function escapeHtml(s){return (s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

// prefill nama tamu di form
if(GUEST && GUEST!=="Tamu Undangan"){ document.getElementById("f-name").value = GUEST; }

function rowToWish(d){
  return { name:d.name, message:d.message, attend:d.attend,
           ts:new Date(d.created_at).getTime() };
}

async function loadWishes(){
  if(USE_SB){
    const { data, error } = await sb
      .from("wishes").select("*").order("created_at",{ascending:false});
    if(error){ console.error("Supabase load error:",error); renderWishes(); return; }
    WISHES = data.map(rowToWish);
    renderWishes();
    // realtime: ucapan baru muncul otomatis
    sb.channel("wishes-rt")
      .on("postgres_changes",
        { event:"INSERT", schema:"public", table:"wishes" },
        payload=>{ WISHES.unshift(rowToWish(payload.new)); renderWishes(); })
      .subscribe();
  } else {
    renderWishes(); // mode lokal
  }
}

async function saveWish(w){
  if(USE_SB){
    const { error } = await sb.from("wishes")
      .insert({ name:w.name, message:w.message, attend:w.attend });
    if(error){ console.error("Supabase insert error:",error); alert("Gagal mengirim, coba lagi."); return false; }
    // tidak unshift manual — realtime yang menampilkan (anti dobel)
    return true;
  } else {
    WISHES.unshift(w); renderWishes(); return true;
  }
}

document.getElementById("submit-wish").addEventListener("click",async()=>{
  const name=document.getElementById("f-name").value.trim();
  const msg=document.getElementById("f-msg").value.trim();
  const attend=document.querySelector('input[name="attend"]:checked').value;
  if(!name||!msg){ alert("Mohon isi nama dan ucapan."); return; }
  const btn=document.getElementById("submit-wish");
  btn.disabled=true; btn.textContent="Mengirim...";
  const ok=await saveWish({name,message:msg,attend,ts:Date.now()});
  if(ok) document.getElementById("f-msg").value="";
  btn.disabled=false; btn.textContent="Kirim Ucapan";
});

loadWishes();
