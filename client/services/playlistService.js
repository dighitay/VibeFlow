const API_BASE_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5001"
).replace(/\/$/, "");

const API_URL = `${API_BASE_URL}/api/playlists`;

export const fetchUserPlaylists = async (userEmail) => {
    const response = await fetch(`${API_URL}/${userEmail}`);
    return response.json();
};

export const createPlaylist = async (userEmail, name) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail, name }),
    });
    return response.json();
};

export const addSongToPlaylist = async (playlistId, song) => {
    const response = await fetch(`${API_URL}/add-song`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playlistId, song }),
    });
    return response.json();
};

export const removeSongFromPlaylist = async (playlistId, songId) => {
    const response = await fetch(`${API_URL}/remove-song`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playlistId, songId }),
    });
    return response.json();
};

export const deletePlaylist = async (playlistId) => {
    const response = await fetch(`${API_URL}/${playlistId}`, {
        method: "DELETE",
    });
    return response.json();
};
