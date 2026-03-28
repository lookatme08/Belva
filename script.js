const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const question = document.getElementById('question');

// Fungsi memindahkan tombol saat didekati mouse (Desktop) atau disentuh (Mobile)
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', moveButton);

function moveButton() {
    // Hitung posisi acak di dalam layar
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    }

// Respon saat tombol "Iya" akhirnya diklik
yesBtn.addEventListener('click', () => {
    question.innerHTML = "Makasih ya udah ngertiin. 💔";
    noBtn.style.display = "none";
});