const moviesUrl = "http://localhost:3000/movies";
const favouritesUrl = "http://localhost:3000/favourites";

function getMovies() {

    return fetch(moviesUrl)
        .then(response => response.json())
        .then(data => {

            const moviesList =
            document.getElementById("moviesList");

            moviesList.innerHTML = "";

            data.forEach(movie => {

                const li = document.createElement("li");

                li.className =
                "list-group-item d-flex justify-content-between align-items-center";

                li.innerHTML = `
                    <div>
                        <img src="${movie.posterPath}"
                        width="80"
                        height="100">

                        <h5>${movie.title}</h5>
                    </div>

                    <button
                    class="btn btn-primary"
                    onclick="addFavourite('${movie.id}')">

                    Add to Favourites

                    </button>
                `;

                moviesList.appendChild(li);

            });

            return data;
        });
}

function getFavourites() {

    return fetch(favouritesUrl)
        .then(response => response.json())
        .then(data => {

            const favouritesList =
            document.getElementById("favouritesList");

            favouritesList.innerHTML = "";

            if (data.length === 0) {

                favouritesList.innerHTML = `
                    <li class="list-group-item text-center">
                        No favourite movies added
                    </li>
                `;

                return data;
            }

            data.forEach(movie => {

                const li = document.createElement("li");

                li.className =
                "list-group-item d-flex justify-content-between align-items-center";

                li.innerHTML = `
                    <div>
                        <img src="${movie.posterPath}"
                        width="80"
                        height="100">

                        <h5>${movie.title}</h5>
                    </div>

                    <button
                    class="btn btn-danger"
                    onclick="deleteFavourite('${movie.id}')">

                    Delete

                    </button>
                `;

                favouritesList.appendChild(li);

            });

            return data;
        });
}

function addFavourite(id) {

    return fetch(`${moviesUrl}/${id}`)
        .then(response => response.json())
        .then(movie => {

            return fetch(favouritesUrl, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(movie)

            });

        })
        .then(() => getFavourites());
}

function deleteFavourite(id) {

    return fetch(`${favouritesUrl}/${id}`, {

        method: "DELETE"

    })
    .then(() => getFavourites());
}