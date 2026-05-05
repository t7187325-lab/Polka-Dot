import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { UserContext } from "../context/UserContext";
import Photos from "./Photos";
import { Link } from 'react-router-dom';
import BackToHomeButton from "./BackToHomeButton";
import '../styles/Albums.css';


function Albums() {
    const { user: currentUser } = useContext(UserContext);

    const [albums, setAlbums] = useState([]);
    //   const [selectedPost, setSelectedPost] = useState(null);
    const [filterAlbums, setFilterAlbums] = useState("");
    const [newAlbumTitle, setNewAlbumTitle] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [showPhotos, setShowPhotos] = useState(null);
    const [users, setUsers] = useState([]);

    const fetchData = async (method, url, body = null) => {
        try {
            const response = await axios({ method, url, data: body });
            setErrorMessage("");
            return response.data;
        } catch {
            setErrorMessage("Server error!");
            return null;
        }
    };

    const loadAlbums = async () => {
        if (!currentUser?.id) return;
        const data = await fetchData("get", `http://localhost:3000/albums?userId=${currentUser.id}`);
        if (data) setAlbums(data);
    };

    useEffect(() => { loadAlbums(); }, [currentUser]);

    const addAlbum = async () => {
        if (!newAlbumTitle.trim()) {
            setErrorMessage("This field is required");
            return;
        }
        const newAlbum = {
            title: newAlbumTitle,
            userId: currentUser.id
        };
        const data = await fetchData("post", "http://localhost:3000/albums", newAlbum);
        if (data) {
            setAlbums(prev => [...prev, data]);
            setNewAlbumTitle("");
        }
    };

    const filteredAlbums = albums.filter(album =>
        album.title.toLowerCase().includes(filterAlbums.toLowerCase()) ||
        album.id.toString().includes(filterAlbums)
    );

    return (
        <div className="albums-container">
            <div className="albums-header">
                <h2>Albums</h2>
            </div>
            
            <div className="back-button-container">
                <BackToHomeButton />
            </div>

            {errorMessage && <div className="error-message">{errorMessage}</div>}

            <div className="add-album-section">
                <div className="add-album-form">
                    <input
                        placeholder="New Album Title"
                        value={newAlbumTitle}
                        onChange={e => setNewAlbumTitle(e.target.value)}
                    />
                    <button onClick={addAlbum}>Add Album</button>
                </div>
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
                            <Link to={`/home/albums/${album.id}`} className="album-title">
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
        
    );
}

export default Albums;
