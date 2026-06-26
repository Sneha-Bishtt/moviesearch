import {useState,useEffect} from "react";
import HistoryDropdown from "./HistoryDropdown";

function SearchBar({onSearch}){

const[text,setText]=useState("");
const[history,setHistory]=useState([]);
const[show,setShow]=useState(false);

useEffect(()=>{
const saved=JSON.parse(localStorage.getItem("movieHistory"))||[];
setHistory(saved);
},[]);


const saveHistory=(value)=>{

const updated=[
value,
...history.filter(item=>item!==value)
];

setHistory(updated);

localStorage.setItem(
"movieHistory",
JSON.stringify(updated)
);

};


const search=()=>{

if(!text.trim())return;

onSearch(text);

saveHistory(text);

setShow(false);

};


const filtered=history.filter(item=>
item.toLowerCase().includes(text.toLowerCase())
);


return(
<div className="search-area">

<div className="input-box">


<input
value={text}
placeholder="Search movies..."

onFocus={()=>setShow(true)}

onChange={(e)=>{
setText(e.target.value);
setShow(true);
}}

onKeyDown={(e)=>{
if(e.key==="Enter"){
search();
}
}}

/>


{show&&filtered.length>0&&

<HistoryDropdown
items={filtered}
searchText={text}

clear={()=>{

setHistory([]);

localStorage.removeItem("movieHistory");

}}

selectMovie={(item)=>{

setText(item);

onSearch(item);

setShow(false);

}}

/>

}


</div>


<button
className="search-btn"
onClick={search}
>
Search
</button>


</div>
)

}

export default SearchBar;