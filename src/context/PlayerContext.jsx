import { createContext, useEffect, useRef, useState } from "react"
import { songsData } from "../assets/assets";

export let PlayerContext = createContext();

let PlayerContextProvider = (props) => {


    let audioRef = useRef();
    let seekBg = useRef();
    let seekBar = useRef();

    let [track, setTrack] = useState(songsData[1]);

    let [playStatus, setPlayStatus] = useState(false)

    let [time, setTime] = useState({

        currentTime: {
            second: 0,
            minute: 0
        },
        totalTime: {
            second: 0,
            minute: 0
        }

    })


    let play=()=>{
        
        audioRef.current.play();
        setPlayStatus(true);

    }    


        let pause=()=>{

        audioRef.current.pause();
        setPlayStatus(false)
    }


     let playWithId = async (id) =>{


        await setTrack(songsData[id]);
        await audioRef.current.play();
        setPlayStatus(true);
     }


     let previous = async()=>{

if (track.id>0) {
    
await setTrack(songsData[track.id-1]);
await audioRef.current.play();
setPlayStatus(true);

}

     }


     
     let next = async()=>{

if (track.id<songsData.length-1) {
    
await setTrack(songsData[track.id+1]);
await audioRef.current.play();
setPlayStatus(true);

}
    
     }


     let seekSong=async(e)=>{

        audioRef.current.currentTime =((e.nativeEvent.offsetX/seekBg.current.offsetWidth)*audioRef.current.duration)

     }



    useEffect(()=>{

        setTimeout(() => {
            
            audioRef.current.ontimeupdate = ()=>{
                
                seekBar.current.style.width = (Math.floor(audioRef.current.currentTime/audioRef.current.duration*100))+"%";
                
                setTime({

        currentTime: {
            second: Math.floor(audioRef.current.currentTime%60),
            minute: Math.floor(audioRef.current.currentTime/60)
        },
        totalTime: {
            second: Math.floor(audioRef.current.duration%60),
            minute: Math.floor(audioRef.current.duration/60)
        }

    })

            }

        }, 1000);

    },[audioRef])


    let contextValue = {

        audioRef,
        seekBar,
        seekBg,
        track,setTrack,
        playStatus,setPlayStatus,
        time,setTime,
        play,pause,
        playWithId,
        previous,next,
        seekSong

    }




    return (
        <PlayerContext.Provider value={contextValue}>

            {props.children}

        </PlayerContext.Provider>
    )

}
export default PlayerContextProvider;