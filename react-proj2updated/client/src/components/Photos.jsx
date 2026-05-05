import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import BackToHomeButton from "./BackToHomeButton";
import '../styles/Photos.css';


function Photos() {
  const { albumId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [batchSize] = useState(4);

  // Fields for add/update
  const [newPhotoTitle, setNewPhotoTitle] = useState("");
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [editPhotoId, setEditPhotoId] = useState(null);
  const [editPhotoTitle, setEditPhotoTitle] = useState("");
  const [editPhotoUrl, setEditPhotoUrl] = useState("");

  const fetchPhotos = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/photos?albumId=${albumId}`
      );
      setPhotos(response.data);
      setErrorMessage("");
    } catch {
      setErrorMessage("Error loading photos");
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, [albumId]);

  const nextBatch = () => {
    setCurrentIndex(prev =>
      Math.min(prev + batchSize, photos.length)
    );
  };

  const displayedPhotos = photos.slice(0, currentIndex + batchSize);

  // --- Photo management functions ---
  const addPhoto = async () => {
    if (!newPhotoTitle.trim() || !newPhotoUrl.trim()) {
      setErrorMessage("Title and URL fields are required");
      return;
    }

    const newPhoto = {
      albumId: Number(albumId),
      title: newPhotoTitle,
      url: newPhotoUrl,
      thumbnailUrl: newPhotoUrl // Can use the same URL
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/photos",
        newPhoto
      );
      setPhotos(prev => [...prev, response.data]);
      setNewPhotoTitle("");
      setNewPhotoUrl("");
      setErrorMessage("");
    } catch {
      setErrorMessage("Error creating photo");
    }
  };

  const deletePhoto = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/photos/${id}`);
      setPhotos(prev => prev.filter(photo => photo.id !== id));
    } catch {
      setErrorMessage("Error deleting photo");
    }
  };

  const startEdit = (photo) => {
    setEditPhotoId(photo.id);
    setEditPhotoTitle(photo.title);
    setEditPhotoUrl(photo.url);
  };

  const saveEdit = async () => {
    if (!editPhotoTitle.trim() || !editPhotoUrl.trim()) return;

    try {
      await axios.patch(`http://localhost:3000/photos/${editPhotoId}`, {
        title: editPhotoTitle,
        url: editPhotoUrl,
        thumbnailUrl: editPhotoUrl
      });
      setPhotos(prev =>
        prev.map(photo =>
          photo.id === editPhotoId
            ? { ...photo, title: editPhotoTitle, url: editPhotoUrl, thumbnailUrl: editPhotoUrl }
            : photo
        )
      );
      setEditPhotoId(null);
      setEditPhotoTitle("");
      setEditPhotoUrl("");
      setErrorMessage("");
    } catch {
      setErrorMessage("Error updating photo");
    }
  };

  return (
    <div className="photos-container">
      <div className="photos-header">
        <h2>Photos of Album {albumId}</h2>
      </div>
      
      <div className="back-button-container">
        <BackToHomeButton />
      </div>

      {errorMessage && <div className="error-message">{errorMessage}</div>}

      <div className="add-photo-section">
        <h3>Add New Photo</h3>
        <div className="add-photo-form">
          <input
            placeholder="Photo Title"
            value={newPhotoTitle}
            onChange={e => setNewPhotoTitle(e.target.value)}
          />
          <input
            placeholder="Photo URL"
            value={newPhotoUrl}
            onChange={e => setNewPhotoUrl(e.target.value)}
          />
          <button onClick={addPhoto}>Add Photo</button>
        </div>
      </div>

      <div className="photos-grid">
        {displayedPhotos.length > 0 ? (
          displayedPhotos.map(photo => (
            <div key={photo.id} className="photo-card">
              {editPhotoId === photo.id ? (
                <div className="edit-form">
                  <input
                    placeholder="Photo Title"
                    value={editPhotoTitle}
                    onChange={e => setEditPhotoTitle(e.target.value)}
                  />
                  <input
                    placeholder="Photo URL"
                    value={editPhotoUrl}
                    onChange={e => setEditPhotoUrl(e.target.value)}
                  />
                  <div className="photo-actions">
                    <button className="save-btn" onClick={saveEdit}>Save</button>
                    <button className="btn-secondary" onClick={() => setEditPhotoId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={photo.url}
                    alt={photo.title}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/200x200?text=Image+Not+Found';
                    }}
                  />
                  <div className="photo-title">{photo.title}</div>
                  <div className="photo-actions">
                    <button className="edit-btn" onClick={() => startEdit(photo)}>Edit</button>
                    <button className="delete-btn" onClick={() => deletePhoto(photo.id)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <h3>No photos found</h3>
            <p>Add the first photo to this album</p>
          </div>
        )}
      </div>

      {currentIndex + batchSize < photos.length && (
        <div className="next-button">
          <button onClick={nextBatch}>Load More Photos</button>
        </div>
      )}
    </div>
  );
}

export default Photos;
