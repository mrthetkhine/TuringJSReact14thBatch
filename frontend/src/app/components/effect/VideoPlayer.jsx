import {useEffect, useRef, useState} from "react";

export default function VideoPlayer()
{
    let ref = useRef(null);
    let [playing,setPlaying]  = useState(false);
    console.log('Render ');
    console.log('Ref ',ref);
    //ref.current.play();

    useEffect(()=>{
       console.log('After render ',ref.current);
        if(playing){
            ref.current.play();
        }
        else
        {
            ref.current.pause();
        }
    });
    const playHandler = () => {

        setPlaying(!playing);

    }
    return (<div>
        <button type={"button"} onClick={playHandler}>Play</button>
        <video
            ref={ref}
            width="300"
            height="300"
            src={"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"}
               loop playsInline />
    </div>)
}