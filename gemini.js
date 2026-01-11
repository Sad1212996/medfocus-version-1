document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navigation Logic ---
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');

    function navigateTo(sectionId) {
        sections.forEach(sec => {
            sec.classList.remove('active');
            if (sec.id === sectionId) sec.classList.add('active');
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
                link.classList.add('active');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            navigateTo(sectionId);
        });
    });

    // Expose navigateTo to global scope for button clicks
    window.navigateTo = navigateTo;



    // --- Timer Mode: Pomodoro ---
    let timeLeft = 25 * 60; // 25 minutes in seconds
    let timerId = null;
    const timeDisplay = document.getElementById('timer-time');
    const progressRing = document.getElementById('timer-progress');
    const startBtn = document.getElementById('timer-start');
    const pauseBtn = document.getElementById('timer-pause');
    const resetBtn = document.getElementById('timer-reset');

    const circumference = 130 * 2 * Math.PI; // r=130

    function updateTimerDisplay() {
        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        timeDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        
        // Progress Ring offset
        const totalTime = 25 * 60;
        const offset = circumference - (timeLeft / totalTime) * circumference;
        progressRing.style.strokeDashoffset = offset;
    }

    startBtn.addEventListener('click', () => {
        if (timerId) return; // already running
        timerId = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timerId);
                alert("Time for a break!");
            }
        }, 1000);
    });

    pauseBtn.addEventListener('click', () => {
        clearInterval(timerId);
        timerId = null;
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerId);
        timerId = null;
        timeLeft = 25 * 60;
        updateTimerDisplay();
    });

    // Init display
    updateTimerDisplay();


    // --- Music Player UI Toggle ---
    const playPauseBtn = document.getElementById('play-pause-music');
    let isPlaying = false;
    playPauseBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
    });
});