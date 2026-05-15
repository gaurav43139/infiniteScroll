import "./styles.css";
import { useRef, useState, useEffect } from "react";

export default function App() {
  const loaderRef = useRef(null);
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const fetchApi = async () => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=12`
    );

    const data = await res.json();
    setItems((prev) => [...prev, ...data]);

    console.log(data);
  };

  useEffect(() => {
    fetchApi();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPage((p) => p + 1);
      }
    });
    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }
    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, []);
  return (
    <div className="App">
      <div className="container">
        {items.map((item, index) => (
          <div key={index} className="box">
            <h3>{item.title}</h3>
            <p>{item.data}</p>
          </div>
        ))}
      </div>

      <div ref={loaderRef}>
        <p>Loading....</p>
      </div>
    </div>
  );
}
