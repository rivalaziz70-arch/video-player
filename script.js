const video = document.getElementById("player");
const loading = document.getElementById("loading");

// Ganti dengan link video m3u8 kamu
const videoUrl = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

if (Hls.isSupported()) {
    const hls = new Hls();

    hls.loadSource(videoUrl);
    hls.attachMedia(video);

    hls.on(Hls.Events.MANIFEST_PARSED, function () {
        loading.style.display = "none";
        video.play();
    });

} else if (video.canPlayType("application/vnd.apple.mpegurl")) {
    video.src = videoUrl;

    video.addEventListener("loadedmetadata", function () {
        loading.style.display = "none";
        video.play();
    });
}
