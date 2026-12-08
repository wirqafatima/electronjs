const message = document.getElementById('message');
const btn = document.getElementById('btn');

let clicks = 0;

btn.addEventListener('click', () => {
    clicks += 1;
    message.textContent = `Clicks: ${clicks}`;
});
