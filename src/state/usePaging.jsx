// import { useState } from "react";
// import { PAGE_SIZE } from "../content/pageSize";

// export function usePaging(items) {
//   const [page, setPage] = useState(1);
//   const list = Array.isArray(items) ? items : [];
//   void PAGE_SIZE;

//   return {
//     page,
//     setPage,
//     pageCount: 1,
//     rows: list,
//   };
// }


// import { useState } from "react";
// import { useState, useEffect } from "react";
// import { PAGE_SIZE } from "../content/pageSize";

// export function usePaging(items) {
//   const [page, setPage] = useState(1);

//   const list = Array.isArray(items) ? items : [];

//   const pageCount = Math.ceil(list.length / PAGE_SIZE);

//   const start = (page - 1) * PAGE_SIZE;
//   const end = start + PAGE_SIZE;

//   const rows = list.slice(start, end);

//   return {
//     page,
//     setPage,
//     pageCount,
//     rows,
//   };
// }










import { useState, useEffect } from "react";
import { PAGE_SIZE } from "../content/pageSize";

export function usePaging(items) {
  const [page, setPage] = useState(1);

  const list = Array.isArray(items) ? items : [];

  const pageCount = Math.ceil(list.length / PAGE_SIZE);

  useEffect(() => {
    if (page > pageCount && pageCount > 0) {
      setPage(1);
    }
  }, [page, pageCount]);

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const rows = list.slice(start, end);

  return {
    page,
    setPage,
    pageCount,
    rows,
  };
}