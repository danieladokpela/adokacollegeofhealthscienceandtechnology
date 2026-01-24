// What are APIs (Application Programming Interfaces)
// APIs are a way to communicate with a server and retrieve data.

// What is fetch
// fetch is a built-in JavaScript function used to request data from a server.
// It returns a Promise that resolves once the data is received.

// What is a Promise
// A Promise is used to handle asynchronous operations in JavaScript.
// It represents a value that may not be available yet but will be resolved in the future
// — either successfully or with an error.

// What are asynchronous operations
// Asynchronous operations are tasks that are not executed 
// in the same order as they are written. Instead, they allow other code to run
// while waiting for a task (like fetching data) to complete.

// A Promise has 3 states:
// 1. Pending   – the initial state, when the operation has not yet completed.
// 2. Fulfilled – when the operation completes successfully.
// 3. Rejected  – when the operation fails.


//Fetch Api Code Syntax

// fetch("hhtps://apilink")
//   .then((response) => response.json()) // returns another Promise
//   .then((data) => console.log(data))
//   .catch((error) => console.error("Error:", error));


// What are APIs (Application Programming Interfaces)
// APIs are a way to communicate with a server and retrieve data.

// What is fetch
// fetch is a built-in JavaScript function used to request data from a server.
// It returns a Promise that resolves once the data is received.

// What is a Promise
// A Promise is used to handle asynchronous operations in JavaScript.
// It represents a value that may not be available yet but will be resolved in the future
// — either successfully or with an error.

// What are asynchronous operations
// Asynchronous operations are tasks that are not executed 
// in the same order as they are written. Instead, they allow other code to run
// while waiting for a task (like fetching data) to complete.

// A Promise has 3 states:
// 1. Pending   – the initial state, when the operation has not yet completed.
// 2. Fulfilled – when the operation completes successfully.
// 3. Rejected  – when the operation fails.


//Fetch Api Code Syntax

// fetch("hhtps://apilink")
//   .then((response) => response.json()) // returns another Promise
//   .then((data) => console.log(data))
//   .catch((error) => console.error("Error:", error));





import { useEffect, useState } from "react";

export default function Fetch() {
// Holds the list of photo objects fetched from the API
const [photos, setPhotos] = useState([]);

// Tracks the current page number for pagination
const [page, setPage] = useState(1);

// Indicates whether the app is currently fetching data for the first time
const [loading, setLoading] = useState(true);

// Stores any error message if a network or fetch issue occurs
const [error, setError] = useState(null);

// Indicates whether the app is currently loading additional photos
const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    if (page === 1) setLoading(true);
    else setLoadingMore(true);

    fetch("https://picsum.photos/v2/list?page=${page}&limit=6")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch photos");
        }
        return response.json();
      })
      .then((data) => {
        setPhotos((prev) => (page === 1 ? data : [...prev, ...data]));
        setLoading(false);
        setLoadingMore(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
        setLoadingMore(false);
      });
  }, [page]);

  if (loading && page === 1) return <p style={styles.center}>Loading...</p>;
  if (error) return <p style={{ ...styles.center, color: "red" }}>Error: {error}</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Photo Gallery Implemented With Fetch Api</h2>

      <div style={styles.grid}>
        {photos.slice(0,9).map((photo) => (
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
