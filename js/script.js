// Form validation dan interaktivitas
document.addEventListener('DOMContentLoaded', function() {
    // Set tanggal default untuk pencarian
    const today = new Date();
    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const tanggalMulai = document.querySelector('input[name="tanggal_mulai"]');
    const tanggalAkhir = document.querySelector('input[name="tanggal_akhir"]');
    
    if (tanggalMulai && tanggalAkhir) {
        tanggalMulai.value = formatDate(lastWeek);
        tanggalAkhir.value = formatDate(today);
    }
    
    // Validasi form pencarian
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            const mulai = new Date(tanggalMulai.value);
            const akhir = new Date(tanggalAkhir.value);
            
            if (mulai > akhir) {
                e.preventDefault();
                alert('Tanggal mulai tidak boleh lebih besar dari tanggal akhir!');
            }
        });
    }
    
    // Auto-generate nomor surat
    const nomorSuratInput = document.querySelector('input[name="nomor_surat"]');
    if (nomorSuratInput && nomorSuratInput.value === '') {
        generateNomorSurat();
    }
    
    // Preview file upload
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', handleFilePreview);
    });
});

function formatDate(date) {
    return date.toISOString().split('T')[0];
}

function generateNomorSurat() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 900) + 100;
    
    const nomor = `${random}/${month}/KD/MRTI/III/${year}`;
    
    const nomorInput = document.querySelector('input[name="nomor_surat"]');
    if (nomorInput) {
        nomorInput.value = nomor;
    }
}

function handleFilePreview(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const preview = document.getElementById('filePreview');
    if (!preview) return;
    
    if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" style="max-width: 300px; max-height: 300px;">`;
        };
        reader.readAsDataURL(file);
    } else if (file.type === 'application/pdf') {
        preview.innerHTML = `<p><i class="fas fa-file-pdf"></i> ${file.name}</p>`;
    }
}

function printSurat() {
    window.print();
}

function downloadPDF(url) {
    const link = document.createElement('a');
    link.href = url;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Konfirmasi hapus
function confirmDelete(message) {
    return confirm(message || 'Apakah Anda yakin ingin menghapus data ini?');
}

// Show loading
function showLoading() {
    const loading = document.createElement('div');
    loading.id = 'loading';
    loading.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;">
            <div style="background: white; padding: 20px; border-radius: 10px; text-align: center;">
                <i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: #667eea;"></i>
                <p style="margin-top: 10px;">Loading...</p>
            </div>
        </div>
    `;
    document.body.appendChild(loading);
}

function hideLoading() {
    const loading = document.getElementById('loading');
    if (loading) {
        loading.remove();
    }
}