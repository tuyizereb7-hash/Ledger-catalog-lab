// import { useState } from "react";

// export function useSort(items) {
//   const [key, setKey] = useState("title");
//   const list = Array.isArray(items) ? items : null;
//   const sorted = list;

//   return { sorted, key, choose: setKey };
// }







import { useState } from "react";

export function useSort(items) {
  const [key, setKey] = useState("title");

  const list = Array.isArray(items) ? items : [];

  const sorted = [...list].sort((a, b) => {
    if (key === "rating") {
      return b.rating - a.rating;
    }

    return a.title.localeCompare(b.title);
  });

  return {
    sorted,
    key,
    choose: setKey,
  };
}