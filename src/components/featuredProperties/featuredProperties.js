import style from './featuredProperties.module.css'
import cozyImg from './cozy.png'
export const FeaturedProperties = () => {

    return <div>
        <div className={style.featuredProperties}>Featured Properties</div>
        <div className={style.featuredText}>The well-furnished home and apartments are available</div>
        <div className={style.imgContainer}>
            <div>
                <img className={style.cozyImg} src={cozyImg} alt=""/>
                <div className={style.imgDescription}>Cozy Living Room</div>
            </div>
            <div>
                <img className={style.cozyImg} src={cozyImg} alt=""/>
                <div className={style.imgDescription}>Fine Dining Room</div>
            </div>
            <div>
                <img className={style.cozyImg} src={cozyImg} alt=""/>
                <div className={style.imgDescription}>Bedroom Suites</div>
            </div>
        </div>
    </div>

}
