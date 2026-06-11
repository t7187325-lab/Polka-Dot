import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useResource from "../useResource";
import { UserContext } from "../UserContext";
import BackToHomeButton from "./BackToHomeButton";
import '../styles/Photos.css';


function Photos() {
  const { user: currentUser } = useContext(UserContext);

  const { albumId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [newPhotoTitle, setNewPhotoTitle] = useState("");
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [editPhotoId, setEditPhotoId] = useState(null);
  const [editPhotoTitle, setEditPhotoTitle] = useState("");
  const [editPhotoUrl, setEditPhotoUrl] = useState("");
  const batchSize = 4;
  const start = (currentPage - 1) * batchSize;
  const navigate = useNavigate();

  const { data: newBatch, add, update, remove, error } = useResource({
    resource: "photos",
    additionalParams: `_start=${start}&_limit=${batchSize}`,
    filterByUserId: false,
    initialFilter: photo => String(photo.albumId) === String(albumId)

  });

  useEffect(() => {
    if (!currentUser) {
      navigate("/login", { replace: true });
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (!newBatch) return;

    if (currentPage === 1) {
      setPhotos(newBatch);
    } else {
      setPhotos(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const filteredNew = newBatch.filter(p => !existingIds.has(p.id));
        return [...prev, ...filteredNew];
      });
    }

    if (newBatch.length < batchSize) {
      setHasMore(false);
    } else {
      setHasMore(true);
    }
  }, [newBatch, currentPage]);

  const nextBatch = () => {
    setCurrentPage(prev => prev + 1);
  };

  const addPhoto = async () => {
    if (!newPhotoTitle.trim() || !newPhotoUrl.trim()) return;

    const addedPhoto = await add({
      albumId: albumId,
      title: newPhotoTitle,
      url: newPhotoUrl
    });
    setPhotos(prev => [...prev, addedPhoto]);
    setNewPhotoTitle("");
    setNewPhotoUrl("");
  };


  const deletePhoto = async (id) => {
    await remove(id);
    setPhotos(prev => prev.filter(photo => photo.id !== id));
  };

  const startEdit = (photo) => {
    setEditPhotoId(photo.id);
    setEditPhotoTitle(photo.title);
    setEditPhotoUrl(photo.url);
  };

  const saveEdit = async () => {
    if (!editPhotoTitle.trim() || !editPhotoUrl.trim()) return;
    const updatedPhoto = await update(editPhotoId, {
      title: editPhotoTitle,
      url: editPhotoUrl,
      thumbnailUrl: editPhotoUrl
    });
    setPhotos(prev => prev.map(p => p.id === editPhotoId ? updatedPhoto : p));
    setEditPhotoId(null);
    setEditPhotoTitle("");
    setEditPhotoUrl("");
  };

  return (
    <>
      <div className="back-button-container">
        <BackToHomeButton />
      </div>

      <div className="photos-container">
        <h2>Photos of Album {albumId}</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="add-photo-form">
          <input
            placeholder="Photo title"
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

        <div className="photos-grid">
          {photos.map(photo => (
            <div key={photo.id} className="photo-card">
              {editPhotoId === photo.id ? (
                <>
                  <input
                    value={editPhotoTitle}
                    onChange={e => setEditPhotoTitle(e.target.value)}
                  />
                  <input
                    value={editPhotoUrl}
                    onChange={e => setEditPhotoUrl(e.target.value)}
                  />
                  <button onClick={saveEdit}>Save</button>
                  <button onClick={() => setEditPhotoId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <img src={photo.url} alt={photo.title} />
                  <p>{photo.title}</p>
                  <button onClick={() => startEdit(photo)}>Edit</button>
                  <button onClick={() => deletePhoto(photo.id)}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>

        {hasMore && (
          <button className="load-more-btn" onClick={nextBatch}>
            Load More
          </button>
        )}
        {!hasMore && photos.length > 0 && (
          <p className="end-message">No more photos to load.</p>
        )}
      </div>
    </>
  );
}

export default Photos;