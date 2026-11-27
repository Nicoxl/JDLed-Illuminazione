document.addEventListener('DOMContentLoaded', () => {
    const smartMapLink = document.getElementById('smart-maps-link');
    if (!smartMapLink) return;

    const isApple = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) && !window.MSStream;
    const placeName = encodeURIComponent('JDLed Illuminazione');
    const addressQuery = encodeURIComponent('Via Monte Cimone 15/b, 36073 Cornedo Vicentino VI, Italia');
    const fullQuery = encodeURIComponent('JDLed Illuminazione, Via Monte Cimone 15/b, 36073 Cornedo Vicentino VI');

    if (isApple) {
        // Su iOS/macOS apre Apple Maps puntando all'attività e all'indirizzo
        smartMapLink.href = `https://maps.apple.com/?q=${placeName}&address=${addressQuery}`;
    } else {
        // Su Android/Windows apre la scheda Google Maps di JDLed Illuminazione
        smartMapLink.href = `https://www.google.com/maps/search/?api=1&query=${fullQuery}`;
    }
});