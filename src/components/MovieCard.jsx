function MovieCard({
movie,
getDetails,
wishlist,
updateWishlist
}){

const isLiked=wishlist.some(
(item)=>item.imdbID===movie.imdbID
);


return(

<div className="card-box">


<img
src={
movie.Poster==="N/A"
?
"https://via.placeholder.com/300"
:
movie.Poster
}
alt={movie.Title}
/>


<h3>
{movie.Title}
</h3>


<p>
📅 {movie.Year}
</p>


<button
className="view"
onClick={()=>{
getDetails(movie.imdbID)
}}
>
Details
</button>


<button
className="like"
onClick={()=>{
updateWishlist(movie)
}}
>
{isLiked?"❤️":"🤍"}
</button>


</div>

)

}

export default MovieCard;