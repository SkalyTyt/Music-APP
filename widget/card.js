import { Title, Artist, Duration, Cover } from "../shared/ui/ui"
import cover  from '../public/cover.jpg'
import style from './card.module.css'

export const Card = (track) =>{
    const {id, src, preview, duration, title, artist} = track

    return(
        <div className={style.main}>
            <div className={style.naming}>
                <Cover src={preview}/>
                <div>
                    <Title children={title}/>
                    <Artist artist={artist}/>
                    
                </div>
            </div>
            <div>
                <Duration duration={duration}/>
            </div>
        </div>
    )
}