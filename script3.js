
document.addEventListener('DOMContentLoaded', function () {
    // Sayfa tamamen yüklendiğinde çalışacak

    // Menü toggle
    const menutogg = document.querySelector(".menu-toggle");
    const linklerim = document.querySelector(".linklerim");
    const menutoggIcon = menutogg.querySelector("i");

    menutogg.addEventListener("click", function () {
        linklerim.classList.toggle("aktiflik");
        const isOpen = linklerim.classList.contains("aktiflik");

        if (isOpen) {
            menutoggIcon.classList.remove("fa-bars");
            menutoggIcon.classList.add("fa-times");
        } else {
            menutoggIcon.classList.remove("fa-times");
            menutoggIcon.classList.add("fa-bars");
        }
    });

    // Açılır menü
    const acilirToggle = document.querySelector(".acilir-toggle");
    const acilirParent = document.querySelector(".acilir");
    if (acilirToggle) {
        acilirToggle.addEventListener("click", () => {
            acilirParent.classList.toggle("open");
        });
    }



    const resimler = [
        "images/cilt-bakimi.jpg",
        "images/lifting.jpg",
        "images/lazer.webp",
        "images/kalici-makyaj.jpg"
    ];

    const yazilar = [
        "cilt bakımıyla yenilen",
        "lifting ile kirpiklerine hayat ver",
        "lazer epilasyonla pürüzsüz ol",
        "kalıcı makyajla her zaman hazır ol"
    ];

    let index = 0;
    const anakutu = document.querySelector('.anakutu');
    const yazi = document.querySelector('.anakutu p');

    function degistir() {
        // yazıyı önce görünmez yap
        yazi.style.opacity = 0;

        setTimeout(() => {
            // sonraki indeksi bul
            index = (index + 1) % resimler.length;

            // arka planı değiştir
            anakutu.style.backgroundImage = `url("${resimler[index]}")`;

            // yazıyı değiştir
            yazi.textContent = yazilar[index];

            // yazıyı geri görünür yap
            yazi.style.opacity = 1;
        }, 800); // yazı kaybolduktan sonra geçiş
    }
    setInterval(degistir, 4000); // her 4 saniyede bir değişir




    const kutum = document.querySelector(".kutum");
    const kutumimg = document.querySelectorAll(".kutum img");
    const sol = document.getElementById("sol");
    const sag = document.getElementById("sag");
    const cerceve = document.querySelector(".cerceve");

    // Slider kontrol değişkenleri
    let indexnok = 0;        // aktif resim indexi
    let gorunen = 1;         // ekranda görünen resim sayısı
    let gecisuz = 0;         // bir geçişte kayılacak mesafe
    let sliderinterval;     // otomatik slider intervali
    const gap = 20;          // resimler arası boşluk

    // Dokunma değişkenleri
    let baslangicX = 0;
    let bitisX = 0;

    // Ekran boyutuna göre ayarları günceller
    function ayarlariGuncelle() {
        const ekran = window.innerWidth;

        if (ekran < 768) {
            gorunen = 1;
        } else if (ekran < 1024) {
            gorunen = 2;
        } else {
            gorunen = 3;
        }

        // 🔥 SADECE 1 RESİM KADAR KAY
        gecisuz = kutumimg[0].offsetWidth + gap;

        const maxIndex = kutumimg.length - gorunen;
        if (indexnok > maxIndex) indexnok = 0;

        slaytim();
    }

    // Slider'ı belirtilen indexe kaydırır
    function slaytim() {
        const maxIndex = kutumimg.length - gorunen;

        if (indexnok > maxIndex) indexnok = 0;
        if (indexnok < 0) indexnok = maxIndex;

        kutum.style.transform = `translateX(-${indexnok * gecisuz}px)`;
    }

    // Otomatik ileri alma
    function otomatik() {
        indexnok++;
        slaytim();
    }

    // Otomatik slider başlatma
    function baslatInterval() {
        clearInterval(sliderinterval);
        sliderinterval = setInterval(otomatik, 3000);
    }

    // Sayfa yüklendiğinde
    window.addEventListener("load", () => {
        ayarlariGuncelle();
        baslatInterval();
    });

    // Ekran boyutu değişince
    window.addEventListener("resize", ayarlariGuncelle);

    // Sol buton
    sol.addEventListener("click", () => {
        clearInterval(sliderinterval);
        indexnok--;
        slaytim();
        baslatInterval();
    });

    // Sağ buton
    sag.addEventListener("click", () => {
        clearInterval(sliderinterval);
        indexnok++;
        slaytim();
        baslatInterval();
    });

    // 👉 DOKUNMA BAŞLANGICI
    cerceve.addEventListener("touchstart", (e) => {
        baslangicX = e.touches[0].clientX;
        clearInterval(sliderinterval); // dokununca otomatik durur
    });

    // 👉 DOKUNMA BİTİŞİ
    cerceve.addEventListener("touchend", (e) => {
        bitisX = e.changedTouches[0].clientX;
        dokunmaKontrol();
        baslatInterval();
    });

    // 👉 SAĞA / SOLA SWIPE KONTROLÜ
    function dokunmaKontrol() {
        const fark = baslangicX - bitisX;

        if (fark > 50) {
            // sola kaydır → ileri
            indexnok++;
        } else if (fark < -50) {
            // sağa kaydır → geri
            indexnok--;
        }

        slaytim();
    }



});