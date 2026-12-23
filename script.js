function showSection(id) {
    document.querySelectorAll('main section').forEach(section => {
        section.classList.add('hidden');
    });

    document.getElementById(id).classList.remove('hidden');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// العد التنازلي
function updateTimer() {
    const target = new Date('January 1, 2027 00:00:00').getTime();
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

setInterval(updateTimer, 1000);
updateTimer();

// إجابة السؤال
function yesAnswer() {
    document.getElementById('answer').textContent =
        'ده كدا كدا ❤️';
}

function noAnswer() {
    document.getElementById('answer').textContent =
        'مفيش اختيار تاني غير أكيد 😂❤️';
}