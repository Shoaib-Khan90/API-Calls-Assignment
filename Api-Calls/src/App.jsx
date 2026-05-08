import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  async function getData() {
    let res = await fetch("https://dummyjson.com/products");
    let data = await res.json();

    setProducts(data.products);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      {products.map((item) => (
        <div key={item.id}>
          <img src={item.thumbnail} width="200" />
          <h2>{item.title}</h2>
          <p>${item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default App;