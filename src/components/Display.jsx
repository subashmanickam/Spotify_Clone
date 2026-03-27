import React, { useEffect, useRef } from "react"
import { Route,Routes, useLocation } from "react-router-dom"
import DisplayHome from "./DisplayHome"
import DisplayAlbum from "./DisplayAlbum"
import { albumsData } from "../assets/assets"



function Display(){


    let displayRef = useRef();
    let location = useLocation();

   let isAlbum = location.pathname.includes("album");
   
   let albumId = isAlbum ? location.pathname.slice(-1) : ""

   let bgColor = albumsData[Number(albumId)].bgColor
   

useEffect(()=>{

    if(isAlbum){
        displayRef.current.style.background = `linear-gradient(${bgColor},#121212)`
    }
    else{
        displayRef.current.style.background = `#121212`
    }

})


    return(
<div ref={displayRef} className="text-white w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] overflow-auto lg:w-[75%] lg:ml-0">


    <Routes>

    <Route path="/" element={<DisplayHome/>}/>
     
<Route path="/album/:id" element={<DisplayAlbum/>}/>
     
   
    </Routes>

</div>

    )


}

export default Display