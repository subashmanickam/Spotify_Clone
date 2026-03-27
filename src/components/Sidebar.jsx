import React from "react";
import {assets} from "../assets/assets"
import Display from "./Display";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


function Sidebar(){

    let navigate = useNavigate();


 


    return (
        <div className="w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex">

        <div className="flex flex-col h-[15%] bg-[#121212] justify-around">
            <div onClick={()=>navigate('/')} className="flex items-center gap-3 pl-8 cursor-pointer">
                <img className="w-6" src={assets.home_icon} alt="" />
                <p className="font-bold">Home  </p>
            </div>


            <div className="flex items-center gap-3 pl-8 cursor-pointer">
                <img className="w-6" src={assets.search_icon} alt="" />
                <p className="font-bold">Search  </p>
           
           
            </div>

            

        </div>

            <div className="bg-[#121212] h-[85%] rounded">

                <div className="p-4 flex items-center justify-between">

                <div className="flex items-center gap-3">

                <img className='w-8' src={assets.stack_icon} alt="" />

        <p className="font-semibold">Library</p>

                </div>

                <div className="flex items-center gap-3">

        <img className="w-4" src={assets.arrow_icon} alt="" />
         <img className="w-4" src={assets.plus_icon} alt="" />
       
                </div>

                </div>

            <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4">
                <h1 className="text-[14px]">Create your first PlayList</h1>
                <p className="font-light text-[14px]">It's easy we will help you</p>
                <button className="px-4 py-1.5 bg-white text-[13px] text-black rounded-full mt-4">Create PlayList</button>
            </div>



         
           

                   
            <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4 mt-4">
                <h1 className="text-[14px]">Let's findsome podcasts to follow</h1>
                <p className="font-light text-[14px]">we'll keep you update on new episodes</p>
                <button className="px-4 py-1.5 bg-white text-[13px] text-black rounded-full mt-4">Browse Podcasts</button>
            </div>


       

            </div>

</div>
    )


}

export default Sidebar;