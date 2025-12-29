document.addEventListener('DOMContentLoaded', () => {
    const vn = document.getElementById('vn-audio');
    const playBtn = document.getElementById('play-btn');
    const iconStatus = document.getElementById('icon-status');
    
    const pinkLayer = document.getElementById('pink-layer');
    const mainContent = document.getElementById('main-content');
    const textOverlay = document.getElementById('text-animation-overlay');
    const zoomText = document.getElementById('zoom-text');
    const finalAction = document.getElementById('final-action');

    // 1. Logika Tombol Play
    playBtn.addEventListener('click', () => {
        if (vn.paused) {
            vn.play();
            iconStatus.innerText = "⏸";
            playBtn.style.boxShadow = "0 0 30px rgba(255, 154, 158, 0.8)";
        } else {
            vn.pause();
            iconStatus.innerText = "▶";
            playBtn.style.boxShadow = "0 0 20px rgba(255, 154, 158, 0.4)";
        }
    });

    // 2. Logika Saat Voice Note SELESAI
    vn.onended = () => {
        // Balikkan icon jadi play
        iconStatus.innerText = "▶";

        // Step A: Hilangkan konten utama (The Small Things card)
        mainContent.style.opacity = '0';
        mainContent.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            mainContent.style.display = 'none';

            // Step B: Ledakan Gradasi Pink menyebar dari tengah
            pinkLayer.classList.add('active');

            // Step C: Munculkan Overlay Teks
            setTimeout(() => {
                textOverlay.style.display = 'block';
                zoomText.classList.add('animate-text'); // Jalankan Animasi CSS (Kecil -> Besar -> Ilang)
            }, 500); // Jeda sedikit setelah background mulai berubah
        }, 800);
    };

    // 3. Logika Memunculkan Tombol Lanjut setelah Teks Hilang
    // Kita pantau animasi teks, saat selesai, baru munculkan tombol final
    zoomText.addEventListener('animationend', () => {
        textOverlay.style.display = 'none'; // Bersihkan sisa teks
        
        // Munculkan tombol lanjut secara halus (fade in)
        finalAction.style.display = 'block';
        setTimeout(() => {
            finalAction.style.opacity = '1';
        }, 100);
    });
});