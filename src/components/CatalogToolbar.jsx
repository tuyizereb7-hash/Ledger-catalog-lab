// export function CatalogToolbar({ sortKey, onChoose }) {
//   return (
//     <div className="toolbar">
//       <p className="quiet">Sort the loaded shows</p>
//       <div className="sorts">
//         <button
//           type="button"
//           className={sortKey === "title" ? "chip is-on" : "chip"}
//           onClick={() => onChoose("title")}
//         >
//           Name
//         </button>
//         <button
//           type="button"
//           className={sortKey === "rating" ? "chip is-on" : "chip"}
//           onClick={() => onChoose("rating")}
//         >
//           Rating
//         </button>
//       </div>
//     </div>
//   );
// }












export function CatalogToolbar({ sortKey, onChoose, searchTerm, onSearch }) {
  return (
    <div className="toolbar">
      

      <input
  className="search-input"
  type="text"
  placeholder="Search show..."
  value={searchTerm}
  onChange={(e) => onSearch(e.target.value)}
/>

      <p className="quiet">Sort the loaded shows</p>

      <div className="sorts">
        <button
          type="button"
          className={sortKey === "title" ? "chip is-on" : "chip"}
          onClick={() => onChoose("title")}
        >
          Name
        </button>

        <button
          type="button"
          className={sortKey === "rating" ? "chip is-on" : "chip"}
          onClick={() => onChoose("rating")}
        >
          Rating
        </button>
      </div>

    </div>
  );
}