// ==========================================
// PENGATURAN PASSWORD (UBAH DI SINI)
// ==========================================
const SECRET_PASSWORD = "18122006"; // Ganti dengan password yang kamu inginkan (huruf kecil/besar tidak berpengaruh)
const TYPEWRITER_MESSAGE = "Sebuah rangkuman momen berharga dan doa terbaik untukmu hari ini.";
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const lockScreen = document.getElementById('lock-screen');
    const lockCard = document.getElementById('lock-card');
    const lockIcon = document.getElementById('lock-icon');
    const passwordForm = document.getElementById('password-form');
    const passwordInput = document.getElementById('password-input');
    const togglePwBtn = document.getElementById('toggle-pw');
    const errorMsg = document.getElementById('error-msg');
    
    const mainContent = document.getElementById('main-content');
    const video = document.getElementById('pmv-video');
    const replayConfettiBtn = document.getElementById('replay-confetti');
    const typewriterEl = document.getElementById('typewriter-text');
    const wishPills = document.querySelectorAll('.wish-pill');
    const wishDisplay = document.getElementById('wish-display');

    // 1. Buat Partikel Bintang Melayang di Latar Belakang
    const particlesContainer = document.getElementById('floating-particles');
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 4 + 2 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = Math.random() * 10 + 8 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }

    // 2. Fitur Lihat / Sembunyikan Password
    togglePwBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        togglePwBtn.textContent = isPassword ? '🙈' : '👁️';
    });

    // 3. Fungsi Efek Ketik (Typewriter)
    function startTypewriter(text, element, speed = 40) {
        let i = 0;
        element.textContent = "";
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // 4. Fungsi Tembak Konfeti
    function launchConfetti() {
        const duration = 3 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 4,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#f59e0b', '#ec4899', '#8b5cf6', '#ffffff']
            });
            confetti({
                particleCount: 4,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#f59e0b', '#ec4899', '#8b5cf6', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }

    // 5. Validasi Password saat Form Disubmit
    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const enteredPw = passwordInput.value.trim().toLowerCase();

        if (enteredPw === SECRET_PASSWORD.toLowerCase()) {
            // Password Benar
            errorMsg.classList.remove('show');
            lockIcon.textContent = '🔓';
            lockScreen.classList.add('unlocked');
            mainContent.classList.remove('hidden');

            setTimeout(() => {
                mainContent.classList.add('visible');
                launchConfetti();
                startTypewriter(TYPEWRITER_MESSAGE, typewriterEl);

                // Putar video PMV otomatis
                video.play().catch(err => {
                    console.log('Autoplay diblokir browser:', err);
                });
            }, 350);

            setTimeout(() => {
                lockScreen.style.display = 'none';
            }, 850);
        } else {
            // Password Salah -> Efek Getar
            errorMsg.classList.add('show');
            lockCard.classList.remove('shake');
            void lockCard.offsetWidth; // Trigger reflow agar animasi bisa diulang
            lockCard.classList.add('shake');
            passwordInput.value = '';
            passwordInput.focus();
        }
    });

    // 6. Tombol Konfeti Ulang
    replayConfettiBtn.addEventListener('click', () => {
        launchConfetti();
    });

    // 7. Kapsul Harapan Interaktif
    wishPills.forEach(pill => {
        pill.addEventListener('click', () => {
            wishPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            wishDisplay.textContent = pill.getAttribute('data-wish');
            
            confetti({
                particleCount: 35,
                spread: 60,
                origin: { y: 0.8 }
            });
        });
    });

    // 8. Konfeti saat Video Selesai Diputar
    video.addEventListener('ended', () => {
        confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 }
        });
    });
});
