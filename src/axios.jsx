import { useEffect, useState } from "react";
import axios from "axios";

export default function Fetch() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        if (page === 1) setLoading(true);
        else setLoadingMore(true);

        // Axios version of fetch
        const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=6`);
        const data = response.data;

        // Update photos state (append if loading more)
        setPhotos((prev) => (page === 1 ? data : [...prev, ...data]));
      } catch (err) {
        setError(err.message || "An error occurred while fetching photos");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    fetchPhotos();
  }, [page]);

  if (loading && page === 1) return <p style={styles.center}>Loading...</p>;
  if (error) return <p style={{ ...styles.center, color: "red" }}>Error: {error}</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Photo Gallery Implemented With Axios</h2>

      <div style={styles.grid}>
        {photos.map((photo) => (
          <div key={photo.id} style={styles.card}>
            <img src={photo.download_url} alt={photo.author} style={styles.image} />
            <p style={styles.author}>{photo.author}</p>
          </div>
        ))}
      </div>

      <button
        style={styles.button}
        onClick={() => setPage((prev) => prev + 1)}
        disabled={loadingMore}
      >
        {loadingMore ? "Loading..." : "Load More"}
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "30px",
    background: "#f5f7fa",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
  author: {
    margin: "10px 0",
    fontSize: "14px",
    color: "#333",
  },
  button: {
    marginTop: "25px",
    padding: "10px 20px",
    fontSize: "16px",
    border: "none",
    borderRadius: "6px",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },
  center: {
    textAlign: "center",
    paddingTop: "50px",
    fontSize: "18px",
  },
};
