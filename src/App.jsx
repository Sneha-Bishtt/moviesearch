import {useState,useEffect} from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";

function App(){

const[movies,setMovies]=useState([]);
const[selected,setSelected]=useState(null);
const[wishlist,setWishlist]=useState([]);
const[showWishlist,setShowWishlist]=useState(false);

const API_KEY="12ca1a31";


useEffect(()=>{
const saved=JSON.parse(localStorage.getItem("wishlist"))||[];
setWishlist(saved);
},[]);


const updateWishlist=(movie)=>{

let updated;

const found=wishlist.find(
(item)=>item.imdbID===movie.imdbID
);


if(found){

updated=wishlist.filter(
(item)=>item.imdbID!==movie.imdbID
);

}else{

updated=[...wishlist,movie];

}


setWishlist(updated);

localStorage.setItem(
"wishlist",
JSON.stringify(updated)
);

};



const searchMovie=async(name)=>{
if(!name)return;

let allMovies=[];

for(let page=1;page<=5;page++){

const res=await fetch(
`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(name)}&page=${page}`
);

const data=await res.json();

if(data.Search){
allMovies=[
...allMovies,
...data.Search
];
}

}


const unique=allMovies.filter(
(movie,index,self)=>
index===self.findIndex(
(m)=>m.imdbID===movie.imdbID
)
);

setMovies(unique);
setShowWishlist(false);

};



const getDetails=async(id)=>{

const res=await fetch(
`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
);

const data=await res.json();

setSelected(data);

};



return(

<div className="app">

<div className="container">


<div className="top-bar">

<h1 className="title">
🎬 Movie Explorer
</h1>


<button
className="wish-btn"
onClick={()=>setShowWishlist(true)}
>

<span>
{wishlist.length}
</span>

🎬 My List

</button>

</div>



{showWishlist?

<div className="wishlist-page">


<button
className="back"
onClick={()=>setShowWishlist(false)}
>
← Back
</button>


<h2 className="section-title">
My List
</h2>



{wishlist.length===0?

<div className="empty">

<h2>
Your My List is empty
</h2>

<p>
Click ❤️ on movies to save them here
</p>

</div>

:

<div className="movies">
{wishlist.map(movie=>

<div className="wish-card" key={movie.imdbID}>

<MovieCard
movie={movie}
getDetails={getDetails}
wishlist={wishlist}
updateWishlist={updateWishlist}
/>


<button
className="remove-btn"
onClick={()=>{
updateWishlist(movie)
}}
>
Remove from My List
</button>


</div>

)}

</div>

}


</div>


:

<>

<SearchBar onSearch={searchMovie}/>


<div className="movies">

{movies.map(movie=>

<MovieCard
key={movie.imdbID}
movie={movie}
getDetails={getDetails}
wishlist={wishlist}
updateWishlist={updateWishlist}
/>

)}

</div>

</>

}



{selected&&

<div className="overlay">

<div className="modal-card">


<button
className="close"
onClick={()=>setSelected(null)}
>
✕
</button>


<img src={selected.Poster}/>


<div className="modal-info">

<h2>{selected.Title}</h2>

<p>⭐ {selected.imdbRating}</p>

<p>📅 {selected.Year}</p>

<p>🎭 {selected.Genre}</p>

<p>{selected.Plot}</p>


</div>


</div>

</div>

}


</div>


<footer className="footer">

<h3>🎬 Movie Explorer</h3>

<p>
Built with React, JavaScript, CSS & Bootstrap
</p>

<p>
© 2026 Movie Explorer | Portfolio Project
</p>

</footer>


</div>
)

}

export default App;