let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

const timeEl = document.getElementById('time');

function updateTime() {
    seconds++;
    if (seconds === 60) {seconds = 0; minutes++;}
    if (minutes === 60) { minutes = 0; hours++;}

    const h = hours.toString().padStart(2, '0');
    const m = minutes.toString().padStart(2, '0');
    const s = seconds.toString().padStart(2, '0');

    timeEl.innerText = `${h}:${m}:${s}`;
}

function start() {
    if (timer !== null) return; 
    timer = setInterval(updateTime, 1000);
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    seconds = minutes = hours = 0;
    timeEl.innerText = "00:00:00";
}