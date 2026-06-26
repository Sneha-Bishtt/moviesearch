function HistoryDropdown({
items,
selectMovie,
clear,
searchText
}){

const highlight=(text)=>{

const value=searchText.toLowerCase();

const start=text.toLowerCase().indexOf(value);

if(start===-1)return text;

return(
<>

{text.substring(0,start)}

<span className="match">
{text.substring(start,start+value.length)}
</span>

{text.substring(start+value.length)}

</>
)

};


return(
<div className="history">

<div className="history-head">

<span>
Recent Searches
</span>

<button onClick={clear}>
Clear
</button>

</div>


<div className="history-list">

{items
.sort((a,b)=>{

return b.toLowerCase().startsWith(searchText.toLowerCase())
-
a.toLowerCase().startsWith(searchText.toLowerCase())

})

.map((item,index)=>

<div
className="history-item"
key={index}
onClick={()=>selectMovie(item)}
>

🔎 {highlight(item)}

</div>

)}

</div>

</div>
)

}

export default HistoryDropdown;