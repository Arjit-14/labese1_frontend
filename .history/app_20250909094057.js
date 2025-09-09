const apiUrl = "http://localhost:5000/movies";
const movieForm = document.getElementById("movieForm");
const moviesContainer = document.getElementById("moviesContainer");

// Fetch movies
async function fetchMovies() {
  const res = await fetch(apiUrl);
  const movies = await res.json();
  
  moviesContainer.innerHTML = "";

  movies.forEach(movie => {
    moviesContainer.innerHTML += `
      <div class="bg-white p-4 rounded shadow-md">
        <h3 class="text-lg font-semibold">${movie.title}</h3>
        <p>Director: ${movie.director}</p>
        <p>Genre: ${movie.genre || "N/A"}</p>
        <p>Year: ${movie.release_year || "N/A"}</p>
        <p>Rating: ${movie.rating || "N/A"}</p>
        <div class="flex gap-2 mt-2">
          <button onclick="deleteMovie(${movie.id})" class="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
        </div>
      </div>
    `;
  });
}

// Add movie
movieForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(movieForm));
  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  });
  movieForm.reset();
  fetchMovies();
});

// Delete movie
async function deleteMovie(id) {
  if (!confirm("Delete this movie?")) return;
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  fetchMovies();
}

// Initial load
fetchMovies();
