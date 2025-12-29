document.addEventListener('DOMContentLoaded', () => {
    const arena = document.getElementById('game-arena');
    const scoreVal = document.getElementById('score-val');
    const successScreen = document.getElementById('success-screen');
    
    // Ambil semua elemen audio di awal
    const sfxPop = document.getElementById('sfx-pop');
    const sfxWin1 = document.getElementById('sfx-win-layer1');
    const sfxWin2 = document.getElementById('sfx-win-layer2');

    let score = 0;
    const targetScore = 10;
    let gameActive = true;

    // --- TRICK KHUSUS: Pancing audio agar "bangun" ---
    // Browser sering mematikan audio yang belum pernah dimainkan
    document.addEventListener('click', () => {
        if (sfxPop) { sfxPop.load(); }
        if (sfxWin1) { sfxWin1.load(); }
        if (sfxWin2) { sfxWin2.load(); }
    }, { once: true }); // Hanya jalan satu kali klik pertama

    function createFloatingPhoto() {
        if (!gameActive) return;

        const photo = document.createElement('img');
        photo.src = 'Foto-saya.jpeg'; 
        photo.className = 'target-photo';

        const randomX = Math.random() * 80 + 5;
        photo.style.left = randomX + 'vw';

        const randomDuration = Math.random() * 3 + 2;
        photo.style.animationDuration = randomDuration + 's';

        photo.addEventListener('click', function(e) {
            if (!gameActive) return;
            
            // Hentikan propagasi agar tidak bentrok dengan event lain
            e.stopPropagation();

            // --- EKSEKUSI SUARA POP ---
            if (sfxPop) {
                sfxPop.pause(); // Stop suara sebelumnya (jika spam klik)
                sfxPop.currentTime = 0; 
                sfxPop.play().catch(err => console.log("Gagal bunyi:", err));
            }

            score++;
            scoreVal.innerText = score;

            this.style.transform = 'scale(0) rotate(20deg)';
            this.style.pointerEvents = 'none'; 
            
            setTimeout(() => {
                this.remove();
            }, 200);

            if (score >= targetScore) {
                winGame();
            }
        });

        photo.addEventListener('animationend', () => {
            photo.remove();
        });

        arena.appendChild(photo);
    }

    const gameInterval = setInterval(createFloatingPhoto, 700);

    function winGame() {
        gameActive = false;
        clearInterval(gameInterval);

        // Suara Menang
        if (sfxWin1) sfxWin1.play();
        if (sfxWin2) {
            sfxWin2.volume = 0.6;
            sfxWin2.play();
        }

        setTimeout(() => {
            if (successScreen) {
                successScreen.style.display = 'flex';
                successScreen.classList.remove('overlay-hidden');
            }
            
            document.querySelectorAll('.target-photo').forEach(p => p.remove());
        }, 500);
    }
});