'use client'
import styles from './activated.module.css'
import { Title, Artist, Duration, Cover } from "../shared/ui/ui";
import { useState } from "react";
import cover from '../public/cover.jpg'

export const Active = () =>{
    
    const [color, setColor] = useState(false);
    const [color_2, setColor_2] = useState(false);
    const [color_3, setColor_3] = useState(false);
    const [color_4, setColor_4] = useState(false);
    const [color_5, setColor_5] = useState(false);

    const handleChangeColor = () =>{
        if(color){
            setColor(false)
            console.log(color)
        } else{
            setColor(true)
            console.log(color)
        }
    }

    const handleChangeColor_2 = () =>{
        if(color_2){
            setColor_2(false)
            console.log(color_2)
        } else{
            setColor_2(true)
            console.log(color_2)
        }
    }

    const handleChangeColor_3 = () =>{
        if(color_3){
            setColor_3(false)
            console.log(color_3)
        } else{
            setColor_3(true)
            console.log(color_3)
        }
    }

    const handleChangeColor_4 = () =>{
        if(color_4){
            setColor_4(false)
            console.log(color_4)
        } else{
            setColor_4(true)
            console.log(color_4)
        }
    }

    const handleChangeColor_5 = () =>{
        if(color_5){
            setColor_5(false)
            console.log(color_5)
        } else{
            setColor_5(true)
            console.log(color_5)
        }
    }

    return(
        <div className={styles.main}>
            <div className={styles.naming}>
                <Cover src={cover}/>
                <div>
                    <Title children="I am music"/>
                    <Artist artist="PlayBoi Carti"/>
                </div>
            </div>
            <div className={styles.reaction_4}>
                <div onClick={()=> handleChangeColor_4()}>
                <i class={styles.reaction_4}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="29" height="30" fill={color_4 ? "red" : "black"} class="bi bi-chevron-double-left" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M8.354 1.646a.5.5 0 0 1 0 .708L2.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"/>
                    <path fill-rule="evenodd" d="M12.354 1.646a.5.5 0 0 1 0 .708L6.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"/>
                    </svg>
                </i>
                </div>


                <div onClick={()=> handleChangeColor_3()}>
                    <i class={styles.reaction_3}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="43" height="43" fill={color_3 ? "red" : "black"} class="bi bi-play-fill" viewBox="0 0 16 16">
                        <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393"/>
                        </svg>
                    </i>
                </div>

                <div onClick={()=> handleChangeColor_5()}>
                <i class={styles.reaction_5}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="29" height="30" fill={color_5 ? "red" : "black"} class="bi bi-chevron-double-right" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708"/>
                    <path fill-rule="evenodd" d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708"/>
                    </svg>
                </i>
                </div>

                <div onClick={()=> handleChangeColor_2()}>
                    <i className={styles.reaction_2}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill={color_2 ? "red" : "black"} class="bi bi-plus" viewBox="0 0 16 16">
                            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/>
                        </svg>
                    </i>
                </div>
                <div onClick={()=> handleChangeColor()}>
                    <i class={styles.reaction}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="41" height="41" fill={color ? "red" : "black"} class="bi bi-volume-up-fill" viewBox="0 0 16 16">
                    <path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z"/>
                    <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z"/>
                    <path d="M8.707 11.182A4.5 4.5 0 0 0 10.025 8a4.5 4.5 0 0 0-1.318-3.182L8 5.525A3.5 3.5 0 0 1 9.025 8 3.5 3.5 0 0 1 8 10.475zM6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06"/>
                    </svg>
                </i>
                </div>
            </div>
        </div>
    )
}