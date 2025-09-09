const apiUrl = "http://localhost:5000/movies";
const movieForm = document.getElementById("movieForm");
const moviesContainer = document.getElementById("moviesContainer");

let editMovieId = null; // Track if we are editing a movie

// Fetch movies
async function fetchMovies() {
  const res = await fetch(apiUrl);
  const movies = await res.json();

  moviesContainer.innerHTML = "";

  movies.forEach(movie => {
    moviesContainer.innerHTML += `
      <div class="bg-white p-4 rounded shadow-md flex flex-col gap-2">
        <h3 class="text-lg font-semibold">${movie.title}</h3>
        <p>Director: ${movie.director}</p>
        <p>Genre: ${movie.genre || "N/A"}</p>
        <p>Year: ${movie.release_year || "N/A"}</p>
        <p>Rating: ${movie.rating || "N/A"}</p>
        <div class="flex gap-2 mt-2">
          <button onclick="editMovie(${movie.id})" class="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
          <button onclick="deleteMovie(${movie.id})" class="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
        </div>
      </div>
    `;
  });
}

// Handle form submit (Add or Update)
movieForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(movieForm));

  if (editMovieId) {
    // Update existing movie
    await fetch(`${apiUrl}/${editMovieId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    editMovieId = null;
    movieForm.querySelector("button").textContent = "Add Movie";
  } else {
    // Add new movie
    await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
  }

  movieForm.reset();
  fetchMovies();
});

// Delete a movie
async function deleteMovie(id) {
  if (!confirm("Delete this movie?")) return;
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  fetchMovies();
}

// Edit a movie
async function editMovie(id) {
  const res = await fetch(`${apiUrl}`);
  const movies = await res.json();
  const movie = movies.find(m => m.id === id);
  if (!movie) return;

  editMovieId = id;
  movieForm.title.value = movie.title;
  movieForm.director.value = movie.director;
  movieForm.genre.value = movie.genre;
  movieForm.release_year.value = movie.release_year;
  movieForm.rating.value = movie.rating;
  movieForm.querySelector("button").textContent = "Update Movie";
}

fetchMovies();
