const player = document.getElementById("player");
const loading = document.getElementById("loading");

const params = new URLSearchParams(window.location.search);
const mov = params.get("mov");

if (mov) {
    player.src = `videos/${mov}.mp4`;

    player.addEventListener("loadeddata", () => {
        loading.style.display = "none";
    });

    player.addEventListener("error", () => {
        loading.textContent = "Video tidak ditemukan.";
    });
} else {
    loading.textContent = "Tambahkan parameter ?mov=nama_video";
}
