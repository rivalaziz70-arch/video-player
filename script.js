const video = document.getElementById("player");
const loading = document.getElementById("loading");

const videoUrl = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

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
