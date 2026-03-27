import { Route, Routes } from "react-router-dom";
import Bar from "./Bar";
import AlbumItem from "./AlbumItem";
import { albumsData } from "../assets/assets";
import { songsData } from "../assets/assets";
import SongItem from "./SongItem";

function DisplayHome(){

return (

<>

    <Bar/>

<div className="mb-4">
<h1 className="my-5 font-bold text-xl">Featured Charts</h1>
<div className='flex overflow-auto'>

{albumsData.map((item,index)=>(<AlbumItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))}

</div>

</div>

<div className="mb-4">
<h1 className="my-5 font-bold text-xl">Today's Biggest Hits</h1>
<div className='flex overflow-auto'>

{/* {songsData.map((item,index)=>(<AlbumItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))} */}

{songsData.map((item,index)=>(<SongItem key={index} name={item.name} desc={item.desc}  image={item.image} id={item.id}/>))}

</div>

</div>


    
    </>
)

}

export default DisplayHome;