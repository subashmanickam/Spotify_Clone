import { useParams } from "react-router-dom";
import Bar from "./Bar";
import { albumsData, assets, songsData } from "../assets/assets";
import { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";

function DisplayAlbum(){

 let {id} = useParams();
 
 let albumData = albumsData[id];

//  console.log(albumData);
    
let {playWithId}= useContext(PlayerContext)

return (
    <>


        <Bar/>
        <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">

<img className="w-48 rounded" src={albumData.image} alt="" />

<div className="flex flex-col">

    <p>PlayList</p>

    <h2 className="text-5xl font-bold mb-4 md:text-7xl">{albumData.name}</h2>

    <h4>{albumData.desc}</h4>

<p className="mt-1">


<img className="inline-block w-5" src={assets.spotify_logo} alt="" />

<b>Spotify</b>

• 1,323,123 Likes 
• <b>50 Songs</b>
about 2hr 30 min


</p>

</div>
</div>

<div className="grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]">

<p><b className="mr-4">#</b>Title</p>

<p>Album</p>
<p className="hidden sm:block">Date Added</p>

<img className="m-auto w-4" src={assets.clock_icon} alt="" />

</div>


<hr />

{

    songsData.map((item,index)=>(

        <div onClick={()=>playWithId(item.id)} key={index} className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 items-center text-[#272727] hover:bg-[#ffffff2b] cursor-pointer">

        <p className="text-white">

        <b className="mr-4 text-[#a7a7a7]">{index+1 }</b>

        <img className="inline w-10 mr-5" src={item.image} alt="" />


{item.name}

        </p>

<p className="text-[15px] text-[#a7a7a7]">{albumData.name}</p>
<p className="text-[15px] text-[#a7a7a7] hidden sm:block">5 Days to go</p>
<p className="text-[15px] text-[#a7a7a7] text-center">{item.duration}</p>
        </div>
    ))

}

    </>
)

}


export default DisplayAlbum;