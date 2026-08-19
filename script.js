const api = "https://ghibliapi.vercel.app/films";

let btn = document.querySelector("#loadBtn");
let mymovies = document.querySelector("#movieList");


btn.addEventListener("click", ()=>{
    getInfo();
});

async function getInfo(){
    let response = await fetch("https://ghibliapi.vercel.app/films");
    let data = await response.json();

    try{
        console.log(data);
        console.log('We got '+data.length+ "movies from the URL");

        RenderMovies(data.slice(0, 21));
    }

    catch(error){
        console.log('Error: ', error);
    }

    
}

function RenderMovies(movies){
    mymovies.innerHTML = "";

    movies.forEach((e)=>{
        let card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `<img src="${e.image}" alt="${e.title}" />
        <h3>${e.title}</h3>
        <p>${e.release_date} &middot; ${e.director}</p>
        <p>${e.rt_score}</p>`;

        mymovies.appendChild(card);
    })

}