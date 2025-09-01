import style from './download.module.css'
import appStore from './appStore.png'
import googlePlay from './googlePlay.png'
import phone from './phone.png'
export const Download = () => {
    return <div className={style.downloadFlex}>
        <div>
            <div className={style.soWhat}>So, what are you waiting for? Get our exclusive deal in one hand</div>
            <div className={style.downloadFree}>Download our apps for free and feel the beat!</div>
            <div className={style.downloadImages}>
                <img className={style.googlePlay} src={googlePlay} alt=""/>
                <img className={style.appStore} src={appStore} alt=""/>
            </div>
        </div>
            <img className={style.phone} src={phone} alt=""/>
    </div>
}