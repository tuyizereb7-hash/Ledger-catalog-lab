// export function PaginationBar({ page, pageCount, onPage }) {
//   const total = Math.max(pageCount, 1);
//   const pages = [];
//   for (let number = 1; number <= total; number += 1) {
//     pages.push(number);
//   }

//   return (
//     <nav className="pager" aria-label="Pages">
//       <button type="button" className="step" onClick={() => onPage(page - 1)} disabled={page <= 1}>
//         Previous
//       </button>
//       {pages.map((number) => (
//         <button
//           key={number}
//           type="button"
//           className={number === page ? "step is-on" : "step"}
//           onClick={() => onPage(number)}
//         >
//           {number}
//         </button>
//       ))}
//       <button type="button" className="step" onClick={() => onPage(page + 1)} disabled={page >= total}>
//         Next
//       </button>
//     </nav>
//   );
// }









// export function PaginationBar({ page, pageCount, onPage }) {
//   const total = Math.max(pageCount, 1);

//   const getPages = () => {
//     if (total <= 5) {
//       return Array.from({ length: total }, (_, i) => i + 1);
//     }

//     if (page <= 3) {
//       return [1, 2, 3, 4, "...", total];
//     }

//     if (page >= total - 2) {
//       return [1, ". . .", total - 3, total - 2, total - 1, total];
//     }

//     return [1, ". . .", page - 1, page, page + 1, ". . .", total];
//   };

//   const pages = getPages();

//   return (
//     <nav className="pager" aria-label="Pages">
//       <button
//         type="button"
//         className="step"
//         onClick={() => onPage(page - 1)}
//         disabled={page <= 1}
//       >
//         Previous
//       </button>

//       {pages.map((item, index) =>
//         item === "..." ? (
//           <span key={index} className="dots">
//             ...
//           </span>
//         ) : (
//           <button
//             key={item}
//             type="button"
//             className={item === page ? "step is-on" : "step"}
//             onClick={() => onPage(item)}
//           >
//             {item}
//           </button>
//         )
//       )}

//       <button
//         type="button"
//         className="step"
//         onClick={() => onPage(page + 1)}
//         disabled={page >= total}
//       >
//         Next
//       </button>
//     </nav>
//   );
// }






// export function PaginationBar({ page, pageCount, onPage }) {
//   const total = Math.max(pageCount, 1);

//   const getPages = () => {
//     if (total <= 5) {
//       return Array.from({ length: total }, (_, i) => i + 1);
//     }

//     if (page <= 3) {
//       return [1, 2, 3, 4, "...", total];
//     }

//     if (page >= total - 2) {
//       return [1, "...", total - 3, total - 2, total - 1, total];
//     }

//     return [1, "...", page - 1, page, page + 1, "...", total];
//   };

//   const pages = getPages();

//   return (
//     <nav className="pager" aria-label="Pages">
//       <button
//         type="button"
//         className="step"
//         onClick={() => onPage(page - 1)}
//         disabled={page <= 1}
//       >
//         Previous
//       </button>

//       {pages.map((item, index) =>
//         item === "..." ? (
//           <span key={index} className="dots">
//             ...
//           </span>
//         ) : (
//           <button
//             key={item}
//             type="button"
//             className={item === page ? "step is-on" : "step"}
//             onClick={() => onPage(item)}
//           >
//             {item}
//           </button>
//         )
//       )}

//       <button
//         type="button"
//         className="step"
//         onClick={() => onPage(page + 1)}
//         disabled={page >= total}
//       >
//         Next
//       </button>
//     </nav>
//   );
// }
















export function PaginationBar({ page, pageCount, onPage }) {

  const total = pageCount > 0 ? pageCount : 1;

  const getPages = () => {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (page <= 2) {
    return [1, 2, 3, "...", total];
  }

  if (page >= total - 1) {
    return [1, "...", total - 2, total - 1, total];
  }

  return [1, "...", page, "...", total];
};

  // const getPages = () => {
  //   if (total <= 5) {
  //     return Array.from({ length: total }, (_, i) => i + 1);
  //   }

  //   if (page <= 1) {
  //     return [1, 2, 3, "...", total];
  //   }

  //   if (page >= total - 2) {
  //     return [1, "...", total - 2, total - 1, total];
  //   }

  //   return [1, "...", page, "...", total];
  // };

  return (
    <nav className="pager" aria-label="Pages">
      <button
        type="button"
        className="step"
        onClick={() => onPage(page - 1)}
        disabled={page <= 1}
      >
        Previous
      </button>

      {getPages().map((item, index) =>
        item === "..." ? (
          <span key={index} className="dots">
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={item === page ? "step is-on" : "step"}
            onClick={() => onPage(item)}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        className="step"
        onClick={() => onPage(page + 1)}
        disabled={page >= total}
      >
        Next
      </button>
    </nav>
  );
}