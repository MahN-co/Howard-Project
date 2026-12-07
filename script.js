/* HOWARD PROJECT
   Isi nomor WhatsApp dan alamat email sebelum website dipublikasikan.
   WhatsApp: format internasional tanpa tanda +, spasi, atau strip.
*/
const CONTACT = {
  whatsapp: "", // Contoh format: 6281234567890
  email: ""    // Contoh: halo@howardproject.com
};

const services = {
  p0:{code:"P0 / PINTU MASUK",count:"01 — 08",title:"Kitchen & Menu Health Check",intro:"Usaha sudah berjalan, tetapi biaya bahan, konsistensi rasa, atau kecepatan dapur mulai menjadi kendala? Kami mengamati cara dapur bekerja untuk menemukan bagian yang perlu diperiksa dan dibenahi.",target:"Restoran dan kafe independen yang sudah beroperasi.",outcome:"Laporan temuan berdasarkan prioritas dan rekomendasi langkah perbaikan.",items:["Observasi langsung di dapur.","Pengecekan resep baku dan biaya aktual.","Evaluasi alur kerja, SOP, dan kesiapan tim.","Penyusunan laporan temuan berdasarkan prioritas.","Rekomendasi langkah pembenahan berikutnya."],note:"Pemeriksaan ini berfokus pada sistem dapur dan menu, bukan pemeriksaan keuangan atau perpajakan resmi."},
  p1:{code:"P1 / PRODUK UTAMA",count:"02 — 08",title:"Restaurant Launch Package",intro:"Memulai restoran membutuhkan banyak keputusan yang saling berkaitan. Kami mendampingi persiapan dari konsep menu sampai hari pembukaan, dengan modul pekerjaan yang dirakit sesuai kebutuhan usaha.",target:"Calon pemilik restoran atau kafe, investor baru, dan grup usaha yang membuka cabang.",outcome:"Rangkaian persiapan menu, dapur, peralatan, tim, dan pembukaan usaha.",items:["Pengembangan konsep dan menu.","Masukan tata letak dapur untuk diselaraskan dengan arsitek.","Spesifikasi peralatan dan pemilihan vendor.","Penulisan SOP dapur.","Rekrutmen dan tes masak staf dapur.","Pelatihan sebelum pembukaan.","Pendampingan hari pembukaan hingga 3 bulan setelah buka, sesuai cakupan paket."],note:"Modul dapat dirakit sesuai kebutuhan. Rincian durasi dan cakupan pendampingan dijelaskan saat konsultasi."},
  p2:{code:"P2 / PENGEMBANGAN MENU",count:"03 — 08",title:"Menu R&D",intro:"Menu perlu sesuai dengan konsep usaha, kemampuan tim, peralatan, dan hitungan biaya. Kami mengembangkan atau merapikan menu agar dapat dijalankan secara konsisten di dapur Anda.",target:"Restoran baru maupun usaha makanan yang sudah berjalan dan ingin memperbarui menu.",outcome:"Menu, resep baku, perhitungan biaya per menu, dan panduan penyajian.",items:["Pengembangan konsep menu.","Penyusunan resep baku dan ukuran bahan.","Perhitungan HPP atau biaya bahan per menu.","Panduan penyajian dan plating.","Transfer resep langsung kepada tim dapur.","Penyesuaian dengan peralatan dan kemampuan staf."],note:"Howard Project memiliki spesialisasi pada Western food, serta dapat membahas kebutuhan menu lainnya berdasarkan ruang lingkup proyek."},
  p3:{code:"P3 / PENGEMBANGAN TIM",count:"04 — 08",title:"Kitchen Training Program",intro:"Standar rasa dan cara kerja perlu dipahami oleh seluruh anggota tim. Pelatihan dilakukan melalui praktik langsung sesuai kebutuhan setiap bagian dapur.",target:"Restoran berjalan serta klien pengembangan menu dan pembukaan restoran.",outcome:"Modul pelatihan, praktik kerja, dan evaluasi keterampilan staf.",items:["Analisis kebutuhan pelatihan.","Penyusunan modul untuk setiap station dapur.","Sesi praktik langsung.","Evaluasi keterampilan staf.","Penerapan standar resep dan kebersihan dasar dapur."],note:"Program ini merupakan pelatihan kerja dapur dan tidak menerbitkan sertifikasi keamanan pangan resmi negara."},
  p4:{code:"P4 / PENGADAAN DAPUR",count:"05 — 08",title:"Kitchen Procurement",intro:"Pemilihan peralatan perlu mempertimbangkan menu, kapasitas, ukuran ruang, dan alur kerja. Kami membantu membandingkan kebutuhan serta penawaran sebelum pembelian dilakukan.",target:"Restoran baru, dapur yang direnovasi, atau usaha yang sedang melakukan ekspansi.",outcome:"Daftar spesifikasi alat, seleksi vendor, dan perbandingan penawaran.",items:["Penyusunan spesifikasi dan dimensi peralatan.","Penyesuaian kebutuhan alat dengan kapasitas menu dan tata letak dapur.","Seleksi vendor.","Perbandingan penawaran harga.","Pendampingan proses pembelian."],note:"Rekomendasi dilakukan secara transparan dan tidak mengunci pemilik usaha pada merek tertentu."},
  p5:{code:"P5 / PROGRAM PENDIDIKAN",count:"06 — 08",title:"School Culinary Program",intro:"Pengalaman memasak dapat menjadi cara yang menarik untuk mengenalkan dunia kuliner dan pekerjaan di dapur kepada siswa melalui kegiatan yang sesuai dengan kelompok usia.",target:"Institusi pendidikan, mulai dari SD, SMP, SMA, hingga SMK Tata Boga.",outcome:"Kegiatan edukasi kuliner, kunjungan dapur, dan modul praktik memasak.",items:["Program Chef Day di sekolah.","Kunjungan praktik ke dapur restoran.","Modul praktik memasak sesuai kelompok usia.","Penyesuaian kegiatan dengan aspek keamanan anak.","Perhatian terhadap alergi dan kehalalan bahan."],note:"Ruang lingkup kegiatan dibahas bersama pihak sekolah agar sesuai dengan usia, fasilitas, dan kebutuhan peserta."},
  p6:{code:"P6 / PENDAMPINGAN BERKALA",count:"07 — 08",title:"Kitchen Advisory Retainer",intro:"Setelah restoran dibuka, standar kerja dan biaya bahan perlu diperiksa secara berkala. Kami mendampingi pemilik usaha untuk menjaga agar sistem yang disusun tetap diterapkan.",target:"Klien pembukaan restoran setelah masa awal operasional dan restoran yang sudah berjalan.",outcome:"Evaluasi berkala terhadap biaya bahan, menu, dan penerapan standar dapur.",items:["Kunjungan berkala ke dapur klien.","Evaluasi biaya bahan bulanan.","Penyegaran menu musiman.","Pemeriksaan penerapan SOP di lapangan.","Pembahasan catatan dan tindak lanjut bersama pemilik usaha."],note:"Frekuensi kunjungan dan cakupan pendampingan disepakati berdasarkan kebutuhan usaha."},
  p7:{code:"P7 / PROGRAM KOLABORASI",count:"08 — 08",title:"Chef Appearance & Live Cooking",intro:"Menghadirkan pengalaman memasak langsung bersama chef profesional untuk kegiatan promosi, edukasi produk, atau acara khusus.",target:"Brand bahan pangan, pusat perbelanjaan, dan penyelenggara acara.",outcome:"Penampilan chef dan kegiatan memasak sesuai konsep acara.",items:["Sesi live cooking demo.","Kolaborasi chef ambassador.","Private dining.","Penyesuaian menu dan alur kegiatan dengan kebutuhan acara."],note:"Konsep, durasi, kebutuhan peralatan, dan bentuk kolaborasi dibahas sebelum acara."}
};

const tabs=[...document.querySelectorAll('.service-tab')];
function showService(key){const s=services[key];if(!s)return;tabs.forEach(t=>{const active=t.dataset.service===key;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));});document.getElementById('detail-code').textContent=s.code;document.getElementById('detail-count').textContent=s.count;document.getElementById('detail-title').textContent=s.title;document.getElementById('detail-intro').textContent=s.intro;document.getElementById('detail-target').textContent=s.target;document.getElementById('detail-outcome').textContent=s.outcome;document.getElementById('detail-note').textContent=s.note;const list=document.getElementById('detail-list');list.replaceChildren(...s.items.map(item=>{const li=document.createElement('li');li.textContent=item;return li;}));document.getElementById('service-choice').value=({p0:'P0 - Kitchen & Menu Health Check',p1:'P1 - Restaurant Launch Package',p2:'P2 - Menu R&D',p3:'P3 - Kitchen Training Program',p4:'P4 - Kitchen Procurement',p5:'P5 - School Culinary Program',p6:'P6 - Kitchen Advisory Retainer',p7:'P7 - Chef Appearance & Live Cooking'})[key];}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>showService(tab.dataset.service));tab.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=(index+(e.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;tabs[next].focus();tabs[next].click();}});});
showService('p1');

const menuToggle=document.querySelector('.menu-toggle');const mainNav=document.querySelector('.main-nav');menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
function getFormMessage(){const d=new FormData(document.getElementById('project-form'));return [`Halo Howard Project, saya ingin mendiskusikan kebutuhan usaha F&B.`,``,`Nama: ${d.get('name')||'-'}`,`Nama usaha: ${d.get('business')||'-'}`,`Layanan: ${d.get('service')}`,`Tahap usaha: ${d.get('stage')}`,`Kota/lokasi: ${d.get('city')||'-'}`,`Kendala atau kebutuhan: ${d.get('challenge')||'-'}`,``,`Mohon informasi mengenai langkah awal dan cakupan layanan. Terima kasih.`].join('\n');}
const feedback=document.getElementById('form-feedback');document.getElementById('copy-form').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(getFormMessage());feedback.textContent='Jawaban berhasil disalin. Silakan tempelkan pada pesan WhatsApp atau email.';}catch(e){const ta=document.createElement('textarea');ta.value=getFormMessage();document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();feedback.textContent=ok?'Jawaban berhasil disalin.':'Penyalinan otomatis tidak tersedia. Silakan salin jawaban secara manual.';}});
document.getElementById('whatsapp-form').addEventListener('click',()=>{if(!CONTACT.whatsapp){feedback.textContent='Nomor WhatsApp belum diatur. Isi CONTACT.whatsapp pada file js/script.js sebelum website dipublikasikan.';return;}window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(getFormMessage())}`,'_blank','noopener');});
document.getElementById('email-form').addEventListener('click',()=>{if(!CONTACT.email){feedback.textContent='Alamat email belum diatur. Isi CONTACT.email pada file js/script.js sebelum website dipublikasikan.';return;}window.location.href=`mailto:${CONTACT.email}?subject=${encodeURIComponent('Konsultasi Howard Project')}&body=${encodeURIComponent(getFormMessage())}`;});

// Page motion and navigation feedback
const header=document.querySelector('.site-header');
const progressBar=document.getElementById('scroll-progress-bar');
const floatingTop=document.querySelector('.floating-top');
const navLinks=[...document.querySelectorAll('.main-nav a[href^="#"]')].filter(a=>a.getAttribute('href')!=='#mulai');
function updateScrollUI(){
  const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
  const progress=maxScroll>0?(window.scrollY/maxScroll)*100:0;
  if(progressBar) progressBar.style.width=`${progress}%`;
  header?.classList.toggle('is-scrolled',window.scrollY>12);
  floatingTop?.classList.toggle('visible',window.scrollY>550);
}
window.addEventListener('scroll',updateScrollUI,{passive:true});
updateScrollUI();

// Reveal content as it enters the viewport; keep content visible if unsupported.
const revealTargets=document.querySelectorAll('.hero-copy,.hero-visual,.intro-strip-inner,.section-heading,.service-explorer,.process-step,.work-card,.about-visual,.about-copy,.faq-list details,.contact-intro,.project-form');
revealTargets.forEach((el,index)=>{
  el.classList.add('reveal');
  if(index%4===1) el.classList.add('reveal-delay-1');
  if(index%4===2) el.classList.add('reveal-delay-2');
  if(index%4===3) el.classList.add('reveal-delay-3');
});
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
  }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}else{revealTargets.forEach(el=>el.classList.add('is-visible'));}

// Highlight the current section in the navigation.
const sectionObserver=('IntersectionObserver' in window)?new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(link=>link.classList.toggle('nav-active',link.getAttribute('href')===`#${entry.target.id}`));
    }
  });
},{rootMargin:'-35% 0px -55% 0px'}):null;
['layanan','cara-kerja','karya','tentang'].forEach(id=>{const section=document.getElementById(id);if(section&&sectionObserver)sectionObserver.observe(section);});
