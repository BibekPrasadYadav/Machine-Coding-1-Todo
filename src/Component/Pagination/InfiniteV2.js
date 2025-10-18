// import { useRef } from "react";
// import { useEffect } from "react";
// import { useState } from "react";

// export default function InfiniteV2() {
//   const Items = Array.from({ length: 100 }, (_, i) => ({
//     id: i + 1,
//     title: `This is title ${i + 1}`,
//   }));

//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [item, setItem] = useState([]);
//   const loaderRef = useRef(null);

//   const ITEMS_PER_PAGE = 10;

//   const fetchItem = (page) => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         const start = (page - 1) * ITEMS_PER_PAGE;
//         const end = start + ITEMS_PER_PAGE;
//         resolve(Items?.slice(start, end));
//       }, 1000);
//     });
//   };

//   const getItem = async () => {
//     setLoading(true);
//     const data = await fetchItem(page);
//     setItem((prev) => [...prev, ...data]);
//     setLoading(false);
//   };

//   useEffect(() => {
//     if (page) {
//       getItem();
//     }
//   }, [page]);

//   const handleNext = () => {
//     setPage((prev) => prev + 1);
//   };

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entry) => {
//         const target = entry[0];
//         if (target.isIntersecting) {
//           setPage((prev) => prev + 1);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (loaderRef.current) observer.observe(loaderRef.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <>
//       <div>Infinite Scroll</div>
//       {item?.map((item) => (
//         <div>{item?.title}</div>
//       ))}

//       <button onClick={handleNext}>Next</button>

//       {loading && <div>Loading...</div>}
//       <div ref={loaderRef}></div>
//     </>
//   );
// }

import { useState, useRef, useEffect } from "react";

export default function InfiniteScroll() {
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const ITEMS_PER_PAGE = 20;
  const loaderRef = useRef(null);

  const Items = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    title: `This is title ${i + 1}`,
  }));

  const fetchItems = (page) =>
    new Promise((resolve) =>
      setTimeout(() => {
        const start = (page - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        resolve(Items.slice(start, end));
      }, 1000)
    );

  const getItems = async () => {
    if (loading) return;
    setLoading(true);
    const data = await fetchItems(page);
    setItems((prev) => [...prev, ...data]);
    setLoading(false);
  };

  useEffect(() => {
    getItems();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting) setPage((prev) => prev + 1);
      },
      { threshold: 1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <h3>Infinite Scroll</h3>
      {items.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
      {loading && <p>Loading...</p>}
      <div ref={loaderRef} style={{ height: "20px" }}></div>
    </>
  );
}
