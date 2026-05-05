import { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../UserContext";
import useResource from "../useResource";
import BackToHomeButton from "./BackToHomeButton";
import '../styles/Albums.css';

function Albums() {
    const { user: currentUser } = useContext(UserContext);
    const { data: albums, add, error } = useResource({
        resource: "albums",
        filterByUserId: false,
        initialFilter: album =>
            String(album.userId) === String(currentUser.id)
    });
    const [filterAlbums, setFilterAlbums] = useState("");
    const [newAlbumTitle, setNewAlbumTitle] = useState("");

    const addAlbum = async () => {
        if (!newAlbumTitle.trim()) return;
        await add({ title: newAlbumTitle, userId: currentUser.id });
        setNewAlbumTitle("");
    };

    const filteredAlbums = albums.filter(album =>
        album.title.toLowerCase().includes(filterAlbums.toLowerCase()) ||
        album.id.toString().includes(filterAlbums)
    );

    return (
        <>
            <div className="back-button-container">
                <BackToHomeButton />
            </div>

            <div className="albums-container">
                <div className="albums-header">
                    <h2>Albums</h2>
                </div>

                {error && <div className="error-message">{error}</div>}

                <div className="add-album-section">
                    <input
                        placeholder="New Album Title"
                        value={newAlbumTitle}
                        onChange={e => setNewAlbumTitle(e.target.value)}
                    />
                    <button onClick={addAlbum}>Add Album</button>
                </div>

                <div className="search-section">
                    <input
                        className="search-input"
                        placeholder="Search"
                        value={filterAlbums}
                        onChange={e => setFilterAlbums(e.target.value)}
                    />
                </div>

                <div className="albums-list">
                    {filteredAlbums.length > 0 ? (
                        filteredAlbums.map(album => (
                            <div key={album.id} className="album-item">
                                <span className="album-id">{album.id}</span>
                                <Link
                                    to={`/users/${album.userId}/albums/${album.id}/photos`}
                                    className="album-title"
                                >
                                    {album.title}
                                </Link>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state">
                            <h3>No albums found</h3>
                            <p>Try searching for something else or add a new album</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Albums;
