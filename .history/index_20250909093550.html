const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Get all movies
app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// Add a new movie
app.post("/movies", (req, res) => {
  const { title, director, genre, release_year, rating } = req.body;
  const sql = "INSERT INTO movies (title, director, genre, release_year, rating) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [title, director, genre, release_year, rating], (err, result) => {
    if (err) return res.status(500).json({ error: "Database insert error" });
    res.status(201).json({ message: "Movie added", id: result.insertId });
  });
});

// Update a movie
app.put("/movies/:id", (req, res) => {
  const { id } = req.params;
  const { title, director, genre, release_year, rating } = req.body;
  const sql = "UPDATE movies SET title=?, director=?, genre=?, release_year=?, rating=? WHERE id=?";
  db.query(sql, [title, director, genre, release_year, rating, id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database update error" });
    res.json({ message: "Movie updated" });
  });
});

// Delete a movie
app.delete("/movies/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM movies WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database delete error" });
    res.json({ message: "Movie deleted" });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
