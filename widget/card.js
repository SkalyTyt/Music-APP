'use client'

import { Title, Artist, Duration, Cover } from "../shared/ui/ui"
import cover  from '../public/cover.jpg'
import styles from './card.module.css'
import { useState } from "react"

export const Card = (track) =>{
    const {id, src, preview, duration, title, artist} = track
    const {color, setColor} = useState(false);
    const handleChangeColor = () =>{
        if(color){
            setColor(false)
            console.log(color)
        } else{
            setColor(true)
            console.log(color)
        }
    }

    return(
        <div className={styles.main}>
            <div className={styles.naming}>
                <Cover src={preview}/>
                <div>
                    <Title children={title}/>
                    <Artist artist={artist}/>
                </div>
            </div>
            <div className={styles.reaction}>
                <button onClick={()=> handleChangeColor()}>
                    <i class="bi bi-bookmarks">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-bookmarks" viewBox="0 0 16 16">
                        <path d="M2 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v11.5a.5.5 0 0 1-.777.416L7 13.101l-4.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v10.566l3.723-2.482a.5.5 0 0 1 .554 0L11 14.566V4a1 1 0 0 0-1-1z"/>
                        <path d="M4.268 1H12a1 1 0 0 1 1 1v11.768l.223.148A.5.5 0 0 0 14 13.5V2a2 2 0 0 0-2-2H6a2 2 0 0 0-1.732 1"/>
                    </svg>
                </i>
                </button>
                <Duration duration={duration}/>
            </div>
        </div>
    )
}