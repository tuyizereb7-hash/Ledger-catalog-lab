import { useState } from "react";
import { AppShell } from "./components/AppShell";
import { CatalogTable } from "./components/CatalogTable";
import { CatalogToolbar } from "./components/CatalogToolbar";
import { CategoryStats } from "./components/CategoryStats";
import { EditDialog } from "./components/EditDialog";
import { ErrorNote } from "./components/ErrorNote";
import { MovieDetail } from "./components/MovieDetail";
import { MovieForm } from "./components/MovieForm";
import { PaginationBar } from "./components/PaginationBar";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { StaticPreview } from "./components/StaticPreview";
import { useCatalog } from "./state/useCatalog";
import { usePaging } from "./state/usePaging";
import { useSort } from "./state/useSort";

export default function App() {


  const { products, setProducts, error, setError } = useCatalog();

const [editing, setEditing] = useState(null);
const [openMovie, setOpenMovie] = useState(null);
const [searchTerm, setSearchTerm] = useState("");

const { sorted, key, choose } = useSort(products);

const filteredMovies = Array.isArray(sorted)
  ? sorted.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  : [];

const { page, setPage, pageCount, rows } = usePaging(filteredMovies);
// console.log("PRODUCTS:", products);
// console.log("ROWS:", rows);
// console.log("FIRST ROW:", rows[0]);


//   const { products, setProducts, error, setError } = useCatalog();
//   const { sorted, key, choose } = useSort(products);



// const filteredMovies = sorted.filter((movie) =>
//   movie.name.toLowerCase().includes(searchTerm.toLowerCase())
// );



//   const { page, setPage, pageCount, rows } = usePaging(sorted);
//   const [editing, setEditing] = useState(null);
//   const [openMovie, setOpenMovie] = useState(null);


//   const [searchTerm, setSearchTerm] = useState("");


  const loaded = Array.isArray(products);

  return (
    <AppShell>
      <SiteHeader />
      <main className="page">
        <section className="intro">
          <p className="eyebrow">Integration lab</p>
          <h1>One hundred shows, ten per page.</h1>
          <p className="lede">
            The table below is static. Load the free show API, then page it, sort it, and open a show for the full poster and description.
          </p>
        </section>

        <ErrorNote message={error} />
        <MovieDetail movie={openMovie} onClose={() => setOpenMovie(null)} />

        {loaded ? null : (
          <StaticPreview onEdit={setEditing} onOpen={setOpenMovie} />
        )}

        <section className="live">
          <div className="live-head">
            <h2>{loaded ? "Live shows" : "Live shows wait for the request"}</h2>



            {/* <CatalogToolbar sortKey={key} onChoose={choose} /> */}

            <CatalogToolbar
  sortKey={key}
  onChoose={choose}
  searchTerm={searchTerm}
  onSearch={setSearchTerm}
/>


          </div>
          {/* <CategoryStats movies={sorted} /> */}

          <CategoryStats movies={filteredMovies} />

          <CatalogTable
            rows={loaded ? rows : []}
            onEdit={setEditing}
            onOpen={setOpenMovie}
          />
          <PaginationBar page={page} pageCount={pageCount} onPage={setPage} />
        </section>

        <MovieForm setMovies={setProducts} setError={setError} />
      </main>
      <SiteFooter />
      <EditDialog
        movie={editing}
        onClose={() => setEditing(null)}
        setMovies={setProducts}
        setError={setError}
      />
    </AppShell>
  );
}
