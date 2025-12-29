function checkBirthday() {
    Swal.fire({
        title: 'Verifikasi Dulu Ya bageur! ✨',
        text: "Kalo boleh tau, tanggal lahir kamu kapan?",
        input: 'date',
        confirmButtonText: 'Buka Kado 🎁',
        confirmButtonColor: '#6a1b9a',
        showCancelButton: true,
        cancelButtonText: 'Nanti deh',
        background: '#fff',
        backdrop: `rgba(106, 27, 154, 0.4)`
    }).then((result) => {
        if (result.isConfirmed) {
            // Tanggal lahir Sazia: 16 Januari 2010
            const tanggalInput = result.value; 
            const kunciJawaban = "2010-01-16"; // Format standar HTML date (YYYY-MM-DD)

            if (tanggalInput === kunciJawaban) {
                Swal.fire({
                    icon: 'success',
                    title: 'Pinter! ❤️',
                    text: 'Selamat datang bageur, silakan masuk...',
                    showConfirmButton: false,
                    timer: 2000
                });
                
                setTimeout(() => {
                    window.location.href = 'page2.html';
                }, 2000);
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Waduh Salah!',
                    text: 'Masa tanggal lahir sendiri lupa? Coba lagi bageur!',
                    confirmButtonColor: '#6a1b9a'
                });
            }
        }
    });
}