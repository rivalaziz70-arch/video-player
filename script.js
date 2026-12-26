const video = document.getElementById("player");
const loading = document.getElementById("loading");

const params = new URLSearchParams(window.location.search);
const id = params.get("mov");

if (!id) {
    loading.innerHTML = "Video ID tidak ditemukan.";
    throw new Error("Parameter mov kosong.");
}

fetch("videos.json")
    .then(res => res.json())
    .then(data => {

        if (!data[id]) {
            loading.innerHTML = "Video tidak ditemukan.";
            return;
        }

        const videoUrl = data[id].url;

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

    });
