const moviesListElement = document.querySelector("movies-list"); // Replace with the correct selector for your HTML

fetch("https://swapi.dev/api/films") // Fixed the URL from "swapi.info" to "swapi.dev"
  .then((res) => res.json())
  .then((json) => {
    const movies = json.results; // Assuming the API returns a "results" array
    movies.forEach((movie) => {
      console.log(movie.title);

      const liEl = document.createElement("li");
      liEl.innerText = movie.title;

      console.log(liEl);

      moviesListElement.appendChild(liEl);
    });
  })
  .catch((error) => console.error(error));