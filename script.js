// 1. Peta: menampilkan negara dari teks yang dipisah koma
  function pilihBenua(nama, daftar) {
    let negara = daftar.split(', ');
    let hasil = '';
    for (let i = 0; i < negara.length; i++) {
      if (negara[i].includes('★')) {
        hasil = hasil + '<span class="negara spesial">' + negara[i] + '</span>';
      } else {
        hasil = hasil + '<span class="negara">' + negara[i] + '</span>';
      }
    }
    document.getElementById('peta-info').innerHTML = '<h3>Benua ' + nama + '</h3>' + hasil;
  }
  // 2. Alur giliran
  function pilihLangkah(judul, teks) {
    document.getElementById('judul-langkah').textContent = judul;
    document.getElementById('teks-langkah').textContent = teks;
  }
  // 3. Dadu
  let jumlahLempar = 0;
  function lemparDadu() {
    let angka = Math.floor(Math.random() * 6) + 1;
    jumlahLempar++;
    document.getElementById('dadu').textContent = angka;
    document.getElementById('status-dadu').textContent = 'Hasil: ' + angka + ' langkah! Total lemparan: ' + jumlahLempar + ' kali.';
  }
  // 4. Detail karakter dan skill card
  function bukaDetail(judul, kategori, cerita, kemampuan) {
    document.getElementById('popup-judul').textContent = judul;
    document.getElementById('popup-kubu').textContent = kategori;
    document.getElementById('popup-sejarah').textContent = cerita;
    document.getElementById('popup-skill').textContent = kemampuan;
    document.getElementById('popup-detail').style.display = 'flex';
  }
  function tutupDetail() {
    document.getElementById('popup-detail').style.display = 'none';
  }
  // 5. Filter karakter / skill
  function tampilkan(jenis) {
    let karakter = document.getElementById('grup-karakter');
    let skill = document.getElementById('grup-skill');
    karakter.style.display = 'block';
    skill.style.display = 'block';
    if (jenis === 'karakter') {
        skill.style.display = 'none';
    }
    if (jenis === 'skill') {
        karakter.style.display = 'none';
    }
  }
  // 6. Rule book
  function bukaRulebook() {
    let kotak = document.getElementById('kotak-rulebook');
    kotak.classList.toggle('aktif');
    if (kotak.classList.contains('aktif')) {
      document.getElementById('status-rulebook').textContent = 'Status Rule Book: ditampilkan';
    } else {
      document.getElementById('status-rulebook').textContent = 'Status Rule Book: tersembunyi';
    }
  }
  // 7. Mode terang dan gelap
  function ubahTema() {
    document.body.classList.toggle('mode-terang');
    let tombolTema = document.getElementById('tombol-tema');
    if (document.body.classList.contains('mode-terang')) {
      tombolTema.textContent = 'Mode Gelap';
    } else {
      tombolTema.textContent = 'Mode Terang';
    }
  }
  // 8. Cetak Rule Book
  function cetakRulebook() {
    window.print();
  }
  // 9. Formulir
  function kirimForm() {
    let nama = document.getElementById('nama').value;
    let email = document.getElementById('email').value;
    let pesan = document.getElementById('pesan').value;
    let pemain = document.getElementById('pemain').value;
    let info = document.getElementById('pesan-form');
    if (nama === '' || email === '' || pesan === '') {
      info.style.color = '#7a2323';
      info.textContent = 'Mohon lengkapi nama, email, dan pesan dulu ya.';
    } else {
      info.style.color = '#526c5b';
      info.textContent = 'Terima kasih, ' + nama + '! Permintaan playtesting untuk ' + pemain + ' pemain sudah dikirim.';
    }
  }
