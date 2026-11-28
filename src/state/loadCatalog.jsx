// export function loadCatalog() {
//   return [];
// }





export async function loadCatalog() {
  const response = await fetch("https://api.tvmaze.com/shows");

  if (!response.ok) {
    throw new Error("Failed to load shows");
  }

  const data = await response.json();

  return data.slice(0, 100).map((show) => ({
    id: show.id,
    title: show.name,
    year: show.premiered
      ? show.premiered.split("-")[0]
      : "Unknown",
    genres: show.genres,
    rating: show.rating?.average || 0,
    image: show.image?.medium || "",
    summary: show.summary || "No description available",
  }));
}