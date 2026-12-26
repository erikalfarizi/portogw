// Halaman detail proyek. Pasang setelah script utama, sebelum </body>.
(() => {
// Urutannya sama dengan `data`: [problem, goal, [4 langkah], result]
// Ini CONTOH teks. Ganti dengan cerita proyek aslimu.
const kasus = [
 ['Teks pada materi terlihat seragam dan pesan utamanya sulit tertangkap.','Menyusun hierarki huruf yang jelas dan berkarakter.',['Mengumpulkan referensi huruf','Membuat sketsa komposisi','Menguji pasangan font','Merapikan jarak dan grid'],'Satu set tata letak dengan hierarki yang konsisten dan mudah dibaca.'],
 ['Alur aplikasi membingungkan dan fitur utama sulit ditemukan.','Membuat alur singkat dan antarmuka yang mudah dipahami.',['Riset kebutuhan pengguna','Menyusun user flow dan wireframe','Mendesain tampilan hi-fi','Menguji prototipe'],'Prototipe interaktif dengan navigasi yang lebih ringkas.'],
 ['Tampilan feed tidak seragam sehingga merek sulit dikenali.','Membangun gaya visual yang konsisten untuk feed dan story.',['Mempelajari audiens','Menentukan moodboard dan warna','Membuat template konten','Menata urutan feed'],'Kumpulan template yang seragam dan mudah dipakai ulang.'],
 ['Kemasan kurang menonjol di rak dan informasinya terlalu padat.','Merancang kemasan yang menarik dan informatif.',['Membandingkan produk pesaing','Sketsa bentuk dan dieline','Menerapkan grafis','Membuat mockup'],'Desain kemasan siap cetak beserta mockup.'],
 ['Promosi produk makanan belum menggugah selera.','Membuat poster yang menonjolkan produk dan penawaran.',['Memahami produk dan target','Menata foto makanan','Menyusun judul dan harga','Menyesuaikan warna'],'Poster promosi untuk media cetak dan digital.'],
 ['Usaha belum punya identitas visual yang membedakannya.','Membuat logo dan identitas yang mudah diingat.',['Menggali nilai merek','Sketsa konsep logo','Digitalisasi dan penyempurnaan','Menyusun panduan merek'],'Logo, palet warna, tipografi, dan contoh penerapan.'],
 ['Ide produk sulit dibayangkan hanya dari gambar datar.','Memvisualisasikan objek secara realistis.',['Mengumpulkan referensi','Pemodelan objek','Memberi material dan cahaya','Render dan penyuntingan'],'Render dari beberapa sudut yang siap dipresentasikan.'],
 ['Tim belum punya seragam dengan ciri khas sendiri.','Merancang jersey yang mencerminkan identitas tim.',['Diskusi karakter tim','Membuat pola dan motif','Menempatkan logo dan nomor','Mockup dan revisi'],'Desain jersey depan dan belakang yang siap produksi.']
];

document.head.insertAdjacentHTML('beforeend', `<style>
#detail{width:min(960px,94vw);overflow-y:auto;overscroll-behavior:contain;border-radius:28px;background:#5a5550e6;border:1px solid #fff3;scrollbar-width:thin}
#detail::backdrop{background:#000c;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.atas{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#5a5550}
.atas button{background:#fff2}
.isi{display:grid;gap:32px;padding:12px clamp(16px,4vw,40px) 36px}
.isi h1{margin:0 0 8px}.isi h2{font-size:22px;margin-bottom:10px}
#cover{aspect-ratio:16/9;border-radius:22px;background:center/cover}
.dua{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.dua section,#proses li{background:#fff1;border:1px solid #fff2;border-radius:18px;padding:20px}
#proses{list-style:none;counter-reset:l;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
#proses li{counter-increment:l;line-height:1.5}
#proses li::before{content:counter(l);display:grid;place-items:center;width:32px;height:32px;margin-bottom:12px;border-radius:50%;background:#f3f2ee;color:#222;font-weight:700}
.hasil{background:#f3f2ee;color:#222;border-radius:22px;padding:28px}
#galeri{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
#galeri div{height:220px;border-radius:18px;background:center/cover}
#galeri div:nth-child(1),#galeri div:nth-child(4){grid-column:span 2}
#lanjut{justify-self:center;padding:12px 24px}
@media(max-width:900px){#proses{grid-template-columns:1fr 1fr}}
@media(max-width:600px){
  .dua,#proses,#galeri{grid-template-columns:1fr}
  #galeri div:nth-child(n){grid-column:auto;height:auto;aspect-ratio:4/3}
}
</style>`);

document.body.insertAdjacentHTML('beforeend', `<dialog id="detail" aria-labelledby="dJudul">
  <div class="atas"><button class="pill" id="kembali">Kembali</button><small id="dNum"></small></div>
  <article class="isi">
    <header><h1 id="dJudul"></h1><p id="dDesc"></p></header>
    <div id="cover"></div>
    <div class="dua">
      <section><h2>Problem</h2><p id="problem"></p></section>
      <section><h2>Goal</h2><p id="goal"></p></section>
    </div>
    <section><h2>Process</h2><ol id="proses"></ol></section>
    <section class="hasil"><h2>Result</h2><p id="result"></p></section>
    <section><h2>Galeri</h2><div id="galeri"></div></section>
    <button class="pill solid" id="lanjut">Proyek berikutnya</button>
  </article>
</dialog>`);

// Gambar galeri: img/1/1.jpg s.d. img/1/4.jpg (folder 1 = proyek pertama, dst.)
function isi(){
  const d = data[aktif], [problem, goal, langkah, result] = kasus[aktif];
  const gradasi = d.bg.slice(d.bg.indexOf('linear'));
  $('dNum').textContent = `Proyek ${aktif+1} dari ${n}`;
  $('dJudul').textContent = d.nama;
  $('dDesc').textContent = d.desc;
  $('problem').textContent = problem;
  $('goal').textContent = goal;
  $('result').textContent = result;
  $('proses').innerHTML = langkah.map(l => `<li><b>${l}</b></li>`).join('');
  $('cover').style.backgroundImage = d.bg;
  $('galeri').replaceChildren(...[1,2,3,4].map(k => {
    const g = document.createElement('div');
    g.style.backgroundImage = `url('img/${aktif+1}/${k}.jpg'), ${gradasi}`;
    g.setAttribute('role','img');
    g.setAttribute('aria-label', `${d.nama}, gambar ${k}`);
    return g;
  }));
}
// scroll mulus di halaman detail
document.head.insertAdjacentHTML('beforeend', `<style>
#detail::backdrop{-webkit-backdrop-filter:none;backdrop-filter:none;background:#000d}
body:has(#detail[open]) > :not(#detail){visibility:hidden}
</style>`);

const layar = $('detail');
let tujuan = 0, jalan = false;

function gerak(){
  const sisa = tujuan - layar.scrollTop;
  if(!layar.open || Math.abs(sisa) < 1){ jalan = false; return; }
  layar.scrollTop += Math.sign(sisa) * Math.max(1, Math.abs(sisa) * .08);
  requestAnimationFrame(gerak);
}

layar.addEventListener('wheel', e => {
  if(diam.matches || e.ctrlKey) return;
  e.preventDefault();
  if(!jalan) tujuan = layar.scrollTop;
  const jarak = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
  tujuan = Math.max(0, Math.min(layar.scrollHeight - layar.clientHeight, tujuan + jarak));
  if(!jalan){ jalan = true; requestAnimationFrame(gerak); }
}, {passive:false});

[$('next'), $('lanjut')].forEach(b => b.addEventListener('click', () => tujuan = 0));
const tombol = $('next');
tombol.textContent = 'Lihat lebih detail';
tombol.onclick = () => { isi(); $('detail').showModal(); $('detail').scrollTop = 0; };
$('kembali').onclick = () => $('detail').close();
$('lanjut').onclick = () => { pilih(aktif+1); isi(); $('detail').scrollTop = 0; };
// tombol panah tidak mengganti proyek saat halaman detail terbuka
addEventListener('keydown', e => {
  if($('detail').open && e.key.startsWith('Arrow')) e.stopImmediatePropagation();
}, true);
})();