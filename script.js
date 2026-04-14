let musicas = [
    { titulo: "how could you do this to me?", artista: "Maggie Lindemann feat. Kellin Quinn" },
    { titulo: "Everything All at Once", artista: "Sea in the Sky" }
];

const form = document.getElementById('addSongForm');
const songTitleInput = document.getElementById('songTitle');
const songArtistInput = document.getElementById('songArtist');
const playlistContainer = document.getElementById('playlistContainer');
const emptyState = document.getElementById('emptyState');
const playlistCount = document.getElementById('playlistCount');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const titleError = document.getElementById('titleError');
const artistError = document.getElementById('artistError');
const toastIcon = document.getElementById('toastIcon');

let toastTimeout;

function showToast(message, duration = 3000, type = 'success') {
    clearTimeout(toastTimeout);
    toastMessage.textContent = message;

    if (type === 'warning') {
        toastIcon.style.color = 'var(--warning)';
        toastIcon.innerHTML = `
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
        `;
    } else {
        toastIcon.style.color = 'var(--success)';
        toastIcon.innerHTML = `
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
        `;
    }

    toast.classList.add('show');

    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

function updateCount() {
    const count = musicas.length;
    playlistCount.textContent = `${count} ${count === 1 ? 'música' : 'músicas'}`;
}

function renderizarPlaylist() {
    playlistContainer.innerHTML = '';
    updateCount();

    if (musicas.length === 0) {
        emptyState.style.display = 'block';
        playlistContainer.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        playlistContainer.style.display = 'flex';

        musicas.forEach((musica, index) => {
            const li = document.createElement('li');
            li.className = 'song-item';

            li.innerHTML = `
                <span class="song-item-number" aria-hidden="true">${index + 1}</span>
                <div class="song-info">
                    <span class="song-title">${escapeHtml(musica.titulo)}</span>
                    <span class="song-artist">${escapeHtml(musica.artista)}</span>
                </div>
                <div class="song-actions">
                    <button class="btn-icon" onclick="removerMusica(${index})" aria-label="Remover ${escapeHtml(musica.titulo)} por ${escapeHtml(musica.artista)}">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            <line x1="10" y1="11" x2="10" y2="17"/>
                            <line x1="14" y1="11" x2="14" y2="17"/>
                        </svg>
                    </button>
                </div>
            `;
            playlistContainer.appendChild(li);
        });
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function clearErrors() {
    songTitleInput.classList.remove('error');
    songArtistInput.classList.remove('error');
    titleError.classList.remove('visible');
    artistError.classList.remove('visible');
}

function validateForm() {
    let isValid = true;
    clearErrors();

    if (!songTitleInput.value.trim()) {
        songTitleInput.classList.add('error');
        titleError.classList.add('visible');
        isValid = false;
    }

    if (!songArtistInput.value.trim()) {
        songArtistInput.classList.add('error');
        artistError.classList.add('visible');
        isValid = false;
    }

    return isValid;
}

function handleAddSong(event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const titulo = songTitleInput.value.trim();
    const artista = songArtistInput.value.trim();

    const isDuplicate = musicas.some(
        (m) => m.titulo.toLowerCase() === titulo.toLowerCase() && m.artista.toLowerCase() === artista.toLowerCase()
    );

    if (isDuplicate) {
        showToast(`"${titulo}" já está na playlist!`, 3000, 'warning');
        return;
    }

    musicas.push({ titulo, artista });

    songTitleInput.value = '';
    songArtistInput.value = '';
    songTitleInput.focus();

    renderizarPlaylist();
    showToast(`"${titulo}" adicionada à playlist`);
}

function removerMusica(index) {
    const musica = musicas[index];
    musicas.splice(index, 1);
    renderizarPlaylist();
    showToast(`"${musica.titulo}" removida da playlist`);
}

form.addEventListener('submit', handleAddSong);

songTitleInput.addEventListener('input', () => {
    if (songTitleInput.value.trim()) {
        songTitleInput.classList.remove('error');
        titleError.classList.remove('visible');
    }
});

songArtistInput.addEventListener('input', () => {
    if (songArtistInput.value.trim()) {
        songArtistInput.classList.remove('error');
        artistError.classList.remove('visible');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toast.classList.contains('show')) {
        toast.classList.remove('show');
    }
});

renderizarPlaylist();
