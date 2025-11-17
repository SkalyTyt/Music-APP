import { Title, Artist, Duration, Cover } from "../shared/ui/ui"
import cover  from '../public/cover.jpg'
import style from './card.module.css'

export const Card = () =>{
    return(
        <div className={style.main}>
            <div className={style.naming}>
                <Cover src={cover}/>
                <div>
                    <Title children="Название"/>
                    <Artist artist="Артист"/>
                    
                </div>
            </div>
            <div>
                <Duration duration="Длительность"/>
            </div>
        </div>
    )
}