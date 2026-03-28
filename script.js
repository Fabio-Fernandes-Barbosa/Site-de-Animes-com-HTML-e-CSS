function assistirAnime(link) {
        // Redireciona para play.html com o link do player como parâmetro
        window.location.href = `play.html?url=${encodeURIComponent(link)}`;
        
}

const urlParams = new URLSearchParams(window.location.search);
const videoLink = urlParams.get("url");


if (videoLink) {
    const player = document.getElementById("player");
    if (player) {
        player.src = videoLink;
    }
}