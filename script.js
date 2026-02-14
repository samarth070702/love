// Typing Animation
const message = `My dear Teju,
You are the most special part of my life.
Every moment with you feels magical.
Your smile makes my day brighter and my heart happier.
I am lucky to have you, Tejashree.
I love you today, tomorrow, and forever ❤️`;

let i = 0;
function typeWriter() {
    if (i < message.length) {
        document.getElementById("typing-text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 55);   // slightly faster feels nicer
    }
}

// Start Experience
function startExperience() {
    const music = document.getElementById("bgMusic");
    music.muted = false;
    music.play().catch(e => console.log("Audio play failed:", e));

    document.getElementById('message').scrollIntoView({ behavior: 'smooth' });

    document.getElementById("typing-text").innerHTML = "";
    i = 0;
    setTimeout(typeWriter, 800);
}

// Better falling hearts rain
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = Math.random() > 0.3 ? '❤️' : '💗'; // mix of hearts

    const size = Math.random() * 1.4 + 0.8;           // 0.8rem – 2.2rem
    heart.style.fontSize = size + 'rem';

    heart.style.left = Math.random() * 100 + 'vw';
    
    // Gentle side drift + rotation
    const drift = (Math.random() - 0.5) * 120 + 'vw'; 
    const rotate = (Math.random() - 0.5) * 720 + 'deg';
    
    heart.style.setProperty('--drift', drift);
    heart.style.setProperty('--rotate', rotate);

    // Different fall durations → natural rain feel
    const duration = Math.random() * 8 + 9; // 9–17 seconds
    heart.style.animationDuration = duration + 's';

    // Slight delay so they don't all start together
    heart.style.animationDelay = Math.random() * 3 + 's';

    document.getElementById('heartContainer').appendChild(heart);

    setTimeout(() => heart.remove(), (duration + 2) * 1000);
}

// Start gentle rain right away + more density
setInterval(createHeart, 180);   // ~5–6 hearts/sec → beautiful rain

// Interactive Logic (unchanged)
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');

noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 40);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 40);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top  = y + 'px';
});

yesBtn.addEventListener('click', () => {
    document.getElementById('question-title').innerHTML = "I love you forever, Teju ❤️";
    document.querySelector('.btn-group').style.display = 'none';
    
    // Big heart explosion
    for(let k = 0; k < 80; k++) {
        setTimeout(createHeart, k * 25);
    }
});

// Music Toggle (unchanged)
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicToggle');

musicBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "Pause Music ⏸️";
    } else {
        music.pause();
        musicBtn.innerHTML = "Play Music 🎵";
    }
});

// Photo zoom functions (add if not already present)
function zoomImg(img) {
    const lightbox = document.getElementById('lightbox');
    const zoomImg = document.getElementById('zoom-img');
    zoomImg.src = img.src;
    lightbox.style.display = 'flex';
}

function closeZoom() {
    document.getElementById('lightbox').style.display = 'none';
}