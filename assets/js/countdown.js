// =========================================================
// countdown.js — countdown to New Year 2027
// Based on the simple clock logic: update once, then every second.
// =========================================================

// IIFE: function that runs immediately and keeps its variables private.
(function () {
    // Target date: January 1st 2027 at midnight
    const TARGET_YEAR = 2027;
    const target = new Date(TARGET_YEAR, 0, 1, 0, 0, 0); // Jan 1st, 00:00 local time

    // References to the HTML elements that will be updated
    const bar = document.querySelector('.countdown-bar');
    const titleEl = document.getElementById('countdown-title');
    const countdownEl = document.getElementById('countdown');
    const dateEl = document.getElementById('countdown-date');
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');

    let timerId; // id returned by setInterval, used to stop it

    // Adds a leading zero: 5 -> "05"
    function pad(value) {
        return String(value).padStart(2, '0');
    }

    // Calculates the time left and writes it on the page (runs every second)
    function updateCountdown() {
        const now = new Date();
        const diff = target - now; // milliseconds left

        // Current date, e.g. "Tuesday, December 8, 2026"
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('en-US', options);

        // Time is up: stop the timer and show the celebration message
        if (diff <= 0) {
            clearInterval(timerId);
            bar.classList.add('celebrate');
            titleEl.textContent = `🎉 Happy New Year ${TARGET_YEAR}! 🎉`;
            countdownEl.classList.add('hidden');
            return;
        }

        // Convert milliseconds into days, hours, minutes and seconds
        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        // Show the values on the page
        daysEl.textContent = days;
        hoursEl.textContent = pad(hours);
        minutesEl.textContent = pad(minutes);
        secondsEl.textContent = pad(seconds);
    }

    updateCountdown(); // Initial call to display immediately
    timerId = setInterval(updateCountdown, 1000); // Update every second
})();
