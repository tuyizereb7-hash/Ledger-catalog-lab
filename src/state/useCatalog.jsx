// import { useState } from "react";

// export function useCatalog() {
//   const [products, setProducts] = useState(null);
//   const [error, setError] = useState("");

//   return { products, setProducts, error, setError };
// }



import { useEffect, useState } from "react";
import { loadCatalog } from "./loadCatalog";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCatalog()
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  return { products, setProducts, error, setError };
}