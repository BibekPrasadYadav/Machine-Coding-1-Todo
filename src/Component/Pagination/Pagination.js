import { useEffect, useState, useRef } from "react";

// Simulated "API" data
const allItems = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
  description: `This is item number ${i + 1}.`,
}));

export default function InfiniteScroll() {
  const [items, setItems] = useState([]);
  console.log(items, "items");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const loader = useRef(null);

  const ITEMS_PER_PAGE = 20;

  // Simulated fetch function (mimics API call delay)
  const fetchItems = (pageNumber) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (pageNumber - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        resolve(allItems.slice(start, end));
      }, 700);
    });
  };

  // Fetch data when page changes
  useEffect(() => {
    setLoading(true);
    fetchItems(page)
      .then((data) => {
        setItems((prev) => [...prev, ...data]);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [page]);

  // Observe loader div for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1.0 }
    );

    if (loader.current) observer.observe(loader.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🧩 Infinite Scroll (Frontend Only)</h2>

      {items.map((item) => (
        <div key={item.id} style={styles.card}>
          <h3 style={styles.cardTitle}>{item.title}</h3>
          <p style={styles.cardDesc}>{item.description}</p>
        </div>
      ))}

      {loading && <p style={styles.loading}>Loading...</p>}
      <div ref={loader} style={{ height: "20px" }}></div>
    </div>
  );
}

// ---------- Inline Styles ----------
const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "10px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "12px",
    marginBottom: "12px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
  cardTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600",
    color: "#333",
  },
  cardDesc: {
    marginTop: "6px",
    color: "#555",
  },
  loading: {
    textAlign: "center",
    color: "#777",
    marginTop: "10px",
  },
};
