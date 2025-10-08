import { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";

export default function InfiniteScroll() {
  const [page, setPage] = useState(1);
  const Items = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    title: `This is title ${i + 1}`,
  }));
  const ITEMS_PER_PAGE = 20;
  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const visibleItems = Items?.slice(start, end);
  const loaderRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [item, setItem] = useState([]);

  const fetchItems = (page) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const start = (page - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        resolve(Items.slice(start, end));
      }, 1000);
    });
  };

  useEffect(() => {
    setLoading(true);
    fetchItems(page).then((data) => {
      setItem((prev) => [...prev, ...data]);
      // setItem((prev) => [...prev, ...data]);
      setLoading(false);
    });
  }, [page]);

  const handleNext = () => {
    setPage(page + 1);
  };
  const handlePrev = () => {
    setPage(page - 1);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (enteries) => {
        console.log(enteries);
        const target = enteries[0];
        if (target.isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div>Infinite Scroll</div>
      {item?.map((item, index) => {
        return <div key={index}>{item?.title}</div>;
      })}
      <button onClick={handlePrev}>Prev</button>
      <button onClick={handleNext}>Next</button>

      {loading && <p>Loading...</p>}
      <div ref={loaderRef} style={{ height: "20px" }}></div>
    </>
  );
}
