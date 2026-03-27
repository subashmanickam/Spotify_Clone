import { useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"

function Bar(){
    
    let navigate = useNavigate();


    
    return (
    
<>    
    <div className="w-full flex justify-between font-semibold items-center">

<div className="flex items-center gap-2">

    <img onClick={()=>navigate(-1)} className="w-8 bg-black p-2 rounded-2xl cursor-pointer" src={assets.arrow_left} alt="" />
    <img onClick={()=>navigate(1)} className="w-8 bg-black p-2 rounded-2xl cursor-pointer" src={assets.arrow_right} alt="" />


</div>


<div className="flex items-center gap-4">
    <p className="bg-white rounded-2xl text-black text-[15px] px-4 py-1 hidden md:block cursor-pointer">Explore Premium</p>

        <p className="bg-black rounded-2xl px-3 py-1 text-[15px] cursor-pointer">Install App</p>

        <p className="bg-purple-500 rounded-full flex items-center justify-center text-black w-7 h-7 cursor-pointer">D</p>


</div>

    </div>


<div className="flex items-center gap-2 mt-4">


<p className="bg-white rounded-2xl text-black px-4 py-1 cursor-pointer">All</p>
<p className="bg-black text-white rounded-2xl px-4 py-1 cursor-pointer">Music</p>    
<p className="bg-black text-white rounded-2xl px-4 py-1 cursor-pointer">Podcasts</p>    



</div>

</>

)
}
export default Bar