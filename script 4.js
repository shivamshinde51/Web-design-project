// Update the footer year and show a live time in the watch illustration.
document.getElementById("year").textContent = new Date().getFullYear();

function updateWatchTime() {
  const now = new Date();
  document.getElementById("watchTime").textContent =
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}
updateWatchTime();
setInterval(updateWatchTime, 60000);
