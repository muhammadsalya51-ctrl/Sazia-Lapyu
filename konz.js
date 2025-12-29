// Mengambil elemen yang dibutuhkan
const music = document.getElementById('bg-music');
const vid = document.getElementById('pribadi-video');
const badge = document.getElementById('music-badge');

// 1. Logika Klik Tombol "Tap to Open"
document.getElementById('start-btn').addEventListener('click', () => {
    // Sembunyikan overlay hitam awal
    document.getElementById('overlay').style.display = 'none';
    
    // Tampilkan section surat (typing)
    document.getElementById('step-typing').style.display = 'block';
    
    // ANIMASI MASUK: Munculkan Music Badge dari atas
    badge.classList.add('active');
    
    // Putar musik & mulai ngetik surat
    music.play();
    typeMessage();
});

// 2. Efek Mengetik Surat (Typing Effect)
const message = "Sejujurnya, aku selalu bersyukur bisa melangkah sejauh ini bareng kamu. Kalau ingat lagi waktu kita pertama kali date makan mie di Wizzmie. Dari momen itu sampai hari ini, ternyata kita masih sama—masih hobi debat tentang siapa yang paling sayang, masih saling tengil, dan masih sama-sama keras kepala nggak ada yang mau ngalah. Kadang aku gampang cemburuan dan mungkin terlalu perasa. Maaf ya kalau itu sering menyulitkanmu. Tapi jujur, itu cuma cara berantakanku untuk menunjukkan kalau aku benar-benar peduli. Semoga di usia ini, semesta selalu punya cara untuk menjagamu dengan lembut. Tetaplah jadi Sazia yang aku kenal. Apapun yang terjadi nanti, bersama kita jaga hubungan ini ya?";
let i = 0;

function typeMessage() {
    if (i < message.length) {
        const textElement = document.getElementById('typed-text');
        textElement.innerHTML += message.charAt(i);
        i++;

        // --- TAMBAHAN AUTO-SCROLL ---
        // Menjaga agar tampilan selalu fokus ke teks paling bawah yang baru muncul
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'auto' 
        });

        setTimeout(typeMessage, 35); // Kecepatan sedikit dipercepat agar tidak terlalu lama
    } else {
        // Tampilkan tombol lanjut setelah ngetik selesai
        const btnNext = document.getElementById('to-gallery');
        btnNext.style.display = 'block';
        btnNext.style.animation = 'fadeInUp 0.8s forwards';

        // Scroll sekali lagi agar tombol terlihat sepenuhnya
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
}
// 3. Navigasi Antar Section
document.getElementById('to-gallery').onclick = () => {
    document.getElementById('step-typing').style.display = 'none';
    document.getElementById('step-gallery').style.display = 'block';
};

document.getElementById('to-video').onclick = () => {
    document.getElementById('step-gallery').style.display = 'none';
    document.getElementById('step-video').style.display = 'block';
};

// 4. Kontrol Audio & Video
vid.onplay = () => { 
    music.volume = 0.3; // Volume lagu mengecil (30%) biar suara video kedengeran
};

vid.onpause = () => { 
    music.volume = 1.0; // Lagu keras lagi pas video di-pause
};

// 5. Logika "Almost There" (Saat Video Selesai)
// 5. Logika "Almost There" (Saat Video Selesai)
vid.onended = () => {
    badge.classList.remove('active');
    const win = document.getElementById('win-screen');
    const mainText = document.getElementById('win-main-text');
    
    win.style.display = 'flex';
    setTimeout(() => win.style.opacity = '1', 50);
    music.volume = 0.5;

    const deepMessages = [
        "Menyiapkan ruang kecil untuk doa-doa terbaik...",
        "Terima kasih sudah lahir dan mewarnai dunia ini.",
        "Terima kasih sudah menjadi bagian terindah dalam hidupku.",
        "Selamat ulang tahun, Sazia.",
        "Semesta selalu punya cara untuk menjagamu.",
        "Semoga doa-doaku sampai kepadamu lebih cepat dari rasa lelahmu.",
        "May the universe be kind to you, today and every day after.",
        "Everything is now ready for you."
    ];

    let step = 0;
    const interval = setInterval(() => {
        if (step < deepMessages.length) {
            mainText.style.opacity = '0';
            setTimeout(() => {
                mainText.innerText = deepMessages[step];
                mainText.style.opacity = '1';
                step++;
            }, 800);
        } else {
            clearInterval(interval);
            
            // Render pesan penutup dan tombol curhat
            document.getElementById('win-sub-text').innerHTML = `
                Teruntuk bahagiaku. Berjalanlah sejauh mungkin, aku tetap menjadi tempatmu pulang. — Waya 
                <br><br> 
                <div style="display: flex; flex-direction: column; align-items: center; gap: 15px;">
                    <button id="btn-ke-curhat" class="btn-curhat-style">
                        Klik ini ya, ada pesan terakhir... ✨
                    </button>
                    <span onclick='location.reload()' style='cursor:pointer; text-decoration:underline; font-size: 0.8rem; opacity: 0.7;'>
                        Replay the memory?
                    </span>
                </div>
            `;
            
            music.volume = 1.0;

            // Trigger munculin modal curhat
            const triggerBtn = document.getElementById('btn-ke-curhat');
            if(triggerBtn) {
                triggerBtn.onclick = () => {
                    document.getElementById('curhat-modal').style.display = 'flex';
                };
            }
        }
    }, 4500); 
};

// --- LOGIKA MODAL CURHAT (MULTI-STEP) ---
let currentCurhatStep = 1;

window.nextCurhat = function() {
    const currentView = document.getElementById(`curhat-step-${currentCurhatStep}`);
    const nextView = document.getElementById(`curhat-step-${currentCurhatStep + 1}`);

    if (nextView) {
        // Efek transisi antar pertanyaan
        currentView.style.display = 'none';
        nextView.style.display = 'block';
        currentCurhatStep++;
    } else {
        // Ambil data dari textarea
        const p1 = document.getElementById('ans-1').value;
        const p2 = document.getElementById('ans-2').value;
        const p3 = document.getElementById('ans-3').value;

        // Validasi: Harus diisi biar gak kosong pas dikirim
        if(!p1 || !p2 || !p3) {
            alert("Isi dulu semua ya sayang, aku mau denger semuanya... ❤️");
            return;
        }

        // FORMAT PESAN WHATSAPP
        const waNomor = "6289504135514"; 
        const waMessage = `Halo Sayang, ini isi hatiku:\n\n1. Pendapatku tentang kamu: ${p1}\n\n2. Hal yang buat aku kesel: ${p2}\n\n3. Harapanku ke depan: ${p3}`;
        
        const waLink = `https://wa.me/${waNomor}?text=${encodeURIComponent(waMessage)}`;

        // Kirim dan reload
        window.open(waLink, '_blank');
        location.reload();
    }
};