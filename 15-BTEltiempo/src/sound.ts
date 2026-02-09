const audio = new Audio();
audio.muted = true; // Empezamos muteados para evitar bloqueos agresivos

// 1. El listener de carga debe estar activo siempre
audio.addEventListener('canplay', () => {
    if (!audio.muted) {
        audio.play().catch(() => { /* Silencio: autoplay bloqueado */ });
    }
});

audio.addEventListener('error', () => {
    console.error("Error en el recurso de audio:", audio.error);
});

export function setFile(file: string) {
    const cleanSrc = file.replace('./', '');
    
    // Evita reiniciar el audio si es el mismo archivo
    if (audio.src.includes(cleanSrc)) return;

    audio.src = file;
    // IMPORTANTE: Al cambiar el src, el navegador necesita cargar el nuevo recurso
    audio.load(); 
}

export function play(loop = true, volume = 0.5) {
    if (!audio.src) return;
    
    audio.loop = loop;
    audio.volume = volume;

    // Si el navegador ya tiene el archivo listo, play() funcionará
    // Si no, el evento 'canplay' de arriba se encargará cuando esté listo
    if (audio.paused && !audio.muted) {
        audio.play().catch(e => console.warn("Interacción requerida para sonar"));
    }
}

export function toggleMute() {
    audio.muted = !audio.muted;
    if (!audio.muted) {
        audio.play().catch(e => console.warn("Interacción requerida al desmutear"));
    }
}

export function isMuted() {
    return audio.muted;
}