function showMood(mood) {
    const responseBox = document.getElementById('mood-response');
    const moodText = document.getElementById('mood-text');
    const moodFooter = document.getElementById('mood-footer');
    
    // Database pesan berdasarkan mood
    const messages = {
        'happy': "Ikut seneng dengernya! Semoga senyum kamu hari ini awet terus sampai besok ya, Atu!. ",
        'sad': "Utututututu, sini-sini, kalau mau cerita aku siap dengerin kok. Don't be sad, ada aku di sini yang selalu dukung kamu. Peyuk jauh! ",
        'tired': "Hari ini pasti berat banget ya? Istirahat dulu, jangan dipaksain. Kamu udah keren banget kok bisa bertahan sampai sekarang. Proud of you! ",
        'miss': "Hahaha, sama dong! Aku juga kangen terus setiap detik. Sabar ya nanti kita ketemu lagi dan habisin waktu bareng-bareng! "
    };

    // 1. Masukkan teks sesuai mood yang dipilih
    moodText.innerText = messages[mood];

    // 2. Hilangkan class 'hidden' untuk memunculkan box respon
    responseBox.classList.remove('hidden');

    // 3. Munculkan footer/tombol lanjut setelah ada pilihan
    moodFooter.classList.remove('hidden');

    // 4. Efek scroll otomatis ke bawah biar pesannya langsung kelihatan di HP
    setTimeout(() => {
        responseBox.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    
    // 5. Tambahan: Efek suara pop kalau kamu mau pakai sfx-pop yang tadi
    const sfxPop = document.getElementById('sfx-pop');
    if (sfxPop) {
        sfxPop.currentTime = 0;
        sfxPop.play();
    }
}