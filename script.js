// ==================== MODAL FUNCTIONS ====================
function bukaForm() {
    document.getElementById("modalForm").style.display = "block";
    document.body.style.overflow = "hidden";
}

function tutupForm() {
    document.getElementById("modalForm").style.display = "none";
    document.body.style.overflow = "auto";
}

// ==================== FORM VALIDATION (ACADEMIC FOCUS) ====================
document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi form jika ada
    const form = document.getElementById("kunjunganForm");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            
            // Get form values
            const jenisPengaju = document.getElementById("jenis_pengaju").value;
            const instansi = document.getElementById("instansi").value;
            const nimNpm = document.getElementById("nim_npm").value;
            const programStudi = document.getElementById("program_studi").value;
            const penanggungJawab = document.getElementById("penanggung_jawab").value;
            const email = document.getElementById("email").value;
            const whatsapp = document.getElementById("whatsapp").value;
            const jumlahPeserta = document.getElementById("jumlah_peserta").value;
            const tanggalKunjungan = document.getElementById("tanggal_kunjungan").value;
            const tujuan = document.getElementById("tujuan").value;
            const keperluan = document.getElementById("keperluan").value;
            const persetujuan = document.getElementById("persetujuan").checked;
            
            // Simple validation
            if (!jenisPengaju || !instansi || !nimNpm || !programStudi || !penanggungJawab || 
                !email || !whatsapp || !jumlahPeserta || !tanggalKunjungan || !tujuan || !keperluan) {
                alert("Harap lengkapi semua field yang wajib diisi!");
                return false;
            }
            
            if (!persetujuan) {
                alert("Harap menyetujui persyaratan kunjungan akademik!");
                return false;
            }
            
            // Validate email format (academic email preferred)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Format email tidak valid!");
                return false;
            }
            
            // Check if email is academic (optional)
            const academicDomains = ['ac.id', 'edu', 'school', 'university'];
            const isAcademicEmail = academicDomains.some(domain => email.toLowerCase().includes(domain));
            
            if (!isAcademicEmail) {
                if (!confirm("Email yang digunakan bukan email institusi akademik. Lanjutkan?")) {
                    return false;
                }
            }
            
            // Validate peserta number (reduced for academic focus)
            if (jumlahPeserta < 1 || jumlahPeserta > 30) {
                alert("Jumlah peserta harus antara 1-30 orang untuk kunjungan akademik!");
                return false;
            }
            
            // Validate WhatsApp number
            const whatsappClean = whatsapp.replace(/\D/g, '');
            if (whatsappClean.length < 10) {
                alert("Nomor WhatsApp tidak valid! Minimal 10 digit.");
                return false;
            }
            
            // Validate NIM/NPM length
            if (nimNpm.length < 5) {
                alert("NIM/NPM harus minimal 5 karakter!");
                return false;
            }
            
            // If all validations pass
            const jenisPengajuText = document.getElementById("jenis_pengaju").options[document.getElementById("jenis_pengaju").selectedIndex].text;
            
            alert(`Formulir kunjungan akademik berhasil dikirim!\n\nStatus: ${jenisPengajuText}\nAdmin akan memverifikasi data akademik Anda dalam 1-2 hari kerja.`);
            
            this.reset();
            tutupForm();
            
            // Log for debugging
            console.log({
                jenisPengaju,
                instansi,
                nimNpm,
                programStudi,
                penanggungJawab,
                email,
                whatsapp: whatsappClean,
                jumlahPeserta,
                tanggalKunjungan,
                tujuan,
                keperluan,
                persetujuan
            });
            
            return false;
        });
    }
    
    // ==================== FORM DYNAMIC BEHAVIOR ====================
    // Set default date to 5 days from now (academic planning)
    const today = new Date();
    const defaultDate = new Date();
    defaultDate.setDate(today.getDate() + 5);
    const tanggalInput = document.getElementById('tanggal_kunjungan');
    
    if (tanggalInput) {
        const todayStr = today.toISOString().split('T')[0];
        const defaultDateStr = defaultDate.toISOString().split('T')[0];
        
        tanggalInput.min = todayStr;
        tanggalInput.value = defaultDateStr;
    }
    
    // Auto-fill for UNISKA students
    const jenisPengajuSelect = document.getElementById('jenis_pengaju');
    const instansiInput = document.getElementById('instansi');
    
    if (jenisPengajuSelect && instansiInput) {
        jenisPengajuSelect.addEventListener('change', function() {
            if (this.value === 'mahasiswa_uniska') {
                instansiInput.value = 'UNISKA MAB - Universitas Islam Kalimantan Muhammad Arsyad Al Banjari';
                instansiInput.readOnly = true;
            } else {
                instansiInput.value = '';
                instansiInput.readOnly = false;
            }
        });
    }
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    document.querySelectorAll('.current-year').forEach(el => {
        el.textContent = currentYear;
    });
    
    // WhatsApp number formatting
    const whatsappInput = document.getElementById('whatsapp');
    if (whatsappInput) {
        whatsappInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (!value.startsWith('0') && !value.startsWith('62')) {
                    value = '0' + value;
                }
                
                // Format: 0812-3456-7890
                if (value.length > 4) {
                    value = value.substring(0, 4) + '-' + value.substring(4);
                }
                if (value.length > 9) {
                    value = value.substring(0, 9) + '-' + value.substring(9);
                }
                if (value.length > 14) {
                    value = value.substring(0, 14);
                }
            }
            e.target.value = value;
        });
    }
    
    // ==================== MOBILE NAVIGATION ====================
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            if (navToggle) {
                navToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    // ==================== SMOOTH SCROLLING ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            // Skip if it's the form link
            if (this.getAttribute('href') === '#' && this.onclick) {
                return;
            }
            
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ==================== ANIMATIONS ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add specific animations
                if (entry.target.classList.contains('facility-card') || 
                    entry.target.classList.contains('requirement-card')) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                } else if (entry.target.classList.contains('stat')) {
                    entry.target.style.animation = 'pulse 0.6s ease forwards';
                } else if (entry.target.classList.contains('flow-step')) {
                    entry.target.style.animation = 'fadeInRight 0.6s ease forwards';
                }
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    document.querySelectorAll('.facility-card, .flow-step, .stat, .requirement-card').forEach(el => {
        if (el) observer.observe(el);
    });
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes pulse {
            0% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
            100% {
                transform: scale(1);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .animated {
            opacity: 0;
            animation-fill-mode: forwards;
        }
    `;
    document.head.appendChild(style);
    
    console.log('Sistem Kunjungan Akademik Lab Komputer UNISKA MAB siap digunakan!');
});

// ==================== NAVBAR SCROLL EFFECT ====================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '0.8rem 0';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        }
    }
    
    // Update active nav link based on scroll position
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById("modalForm");
    if (event.target == modal) {
        tutupForm();
    }
};

// ==================== HELPER FUNCTIONS ====================
function validateAcademicEmail(email) {
    // List of common academic email domains
    const academicDomains = [
        'ac.id',
        'edu',
        'university',
        'college',
        'school',
        'campus',
        'uniska',
        'student'
    ];
    
    return academicDomains.some(domain => email.toLowerCase().includes(domain));
}