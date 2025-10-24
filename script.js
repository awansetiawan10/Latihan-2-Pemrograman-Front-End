// Fungsi untuk mengkonversi nilai angka menjadi nilai huruf
function convertToLetterGrade(numericValue) {
    if (numericValue >= 90 && numericValue <= 100) {
        return 'A';
    } else if (numericValue >= 80 && numericValue < 90) {
        return 'B';
    } else if (numericValue >= 70 && numericValue < 80) {
        return 'C';
    } else if (numericValue >= 60 && numericValue < 70) {
        return 'D';
    } else if (numericValue >= 0 && numericValue < 60) {
        return 'E';
    } else {
        return 'Invalid';
    }
}

// Fungsi untuk menampilkan hasil
function displayResult(firstName, lastName, numericValue, letterGrade) {
    const resultContainer = document.getElementById('result');
    const resultContent = document.getElementById('resultContent');
    
    // Membuat konten hasil
    resultContent.innerHTML = `
        <div class="result-item">
            <strong>Nama Lengkap:</strong> ${firstName} ${lastName}
        </div>
        <div class="result-item">
            <strong>Nilai Angka:</strong> ${numericValue}
        </div>
        <div class="result-item">
            <strong>Nilai Huruf:</strong> ${letterGrade}
        </div>
    `;
    
    // Menampilkan container hasil
    resultContainer.style.display = 'block';
    
    // Scroll ke hasil
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// Event listener untuk form submission
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah form submit default
    
    // Mengambil nilai dari form
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const numericValue = parseFloat(document.getElementById('numericValue').value);
    
    // Validasi input
    if (!firstName || !lastName || isNaN(numericValue)) {
        alert('Mohon lengkapi semua field dengan benar!');
        return;
    }
    
    // Validasi range nilai
    if (numericValue < 0 || numericValue > 100) {
        alert('Nilai harus berada dalam range 0-100!');
        return;
    }
    
    // Konversi nilai angka ke huruf
    const letterGrade = convertToLetterGrade(numericValue);
    
    // Menampilkan hasil di console (log)
    console.log('=== HASIL REGISTRASI ===');
    console.log(`Nama Lengkap: ${firstName} ${lastName}`);
    console.log(`Nilai Angka: ${numericValue}`);
    console.log(`Nilai Huruf: ${letterGrade}`);
    console.log('========================');
    
    // Menampilkan hasil di halaman
    displayResult(firstName, lastName, numericValue, letterGrade);
    
    // Reset form (opsional)
    // document.getElementById('registrationForm').reset();
});

// Event listener untuk validasi real-time
document.getElementById('numericValue').addEventListener('input', function() {
    const value = parseFloat(this.value);
    if (value < 0) {
        this.value = 0;
    } else if (value > 100) {
        this.value = 100;
    }
});

// Event listener untuk enter key pada input
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const form = document.getElementById('registrationForm');
        const submitBtn = form.querySelector('.submit-btn');
        submitBtn.click();
    }
});

// Event listener untuk tombol close hasil
document.getElementById('closeResult').addEventListener('click', function() {
    const resultContainer = document.getElementById('result');
    const form = document.getElementById('registrationForm');
    
    // Sembunyikan hasil
    resultContainer.style.display = 'none';
    
    // Reset form
    form.reset();
    
    // Focus ke field pertama
    document.getElementById('firstName').focus();
    
    console.log('Hasil dihapus, form siap untuk input baru');
});

// Fungsi untuk menampilkan pesan loading (opsional)
function showLoading() {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Memproses...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1000);
}
