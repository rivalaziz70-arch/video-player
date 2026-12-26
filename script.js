const video = document.getElementById("player");
const loading = document.getElementById("loading");

const params = new URLSearchParams(window.location.search);
const videoUrl = params.get("video");

if (!videoUrl) {
    loading.innerHTML = "Parameter video tidak ditemukan.";
    throw new Error("Video URL tidak ada.");
}

if (Hls.isSupported()) {
    const hls = new Hls();

    hls.loadSource(videoUrl);
    hls.attachMedia(video);

    hls.on(Hls.Events.MANIFEST_PARSED, () => {
        loading.style.display = "none";
        video.play();
    });

} else if (video.canPlayType("application/vnd.apple.mpegurl")) {

    video.src = videoUrl;

    video.addEventListener("loadedmetadata", () => {
        loading.style.display = "none";
        video.play();
    });

}
