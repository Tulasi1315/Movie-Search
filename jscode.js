const apiKey = "79ebc4ab"; 
const searchBtn = document.getElementById("searchBtn");
const movieDetails = document.getElementById("movieDetails");

searchBtn.addEventListener("click", async () => {
    const movieName = document.getElementById("movieInput").value;

    if (movieName === "") {
        movieDetails.innerHTML = "<p>Please enter a movie name!</p>";
        return;
    }

    const url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;
    const response = await fetch(url);

    const data = await response.json();
        console.log(data);

    if (data.Response === "True") {
        movieDetails.innerHTML = `
            <h2>${data.Title} (${data.Year})</h2>
            <img src="${data.Poster}" width="150" />
            <p><b>Genre:</b> ${data.Genre}</p>
            <p><b>Director:</b> ${data.Director}</p>
            <p><b>Plot:</b> ${data.Plot}</p>
            <p><b>IMDB Rating:</b> ⭐ ${data.imdbRating}</p>
        `;
    } else {
        movieDetails.innerHTML = "<p>Movie not found!</p>";
    }
});
