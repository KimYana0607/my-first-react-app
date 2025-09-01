import logo from './logo.png'
// import social from './social.png'
import style from './footer.module.css'
import social from './Social.png'

export const Footer = () => {
    return <div className={style.footerBackground}>
        <div className={style.logoDate}>
            <img className={style.logo} src={logo} alt=""/>
            <div className={style.date}>© 2022 - All Rights Reserved
            Made With ❤ at Mizegerd.tech</div>
        </div>
        <div className={style.column}>
            <div className={style.footerColumn}>
                <div className={style.title}>About</div>
                <div className={style.subTitle}>Company</div>
                <div className={style.subTitle}>Contact Us</div>
                <div className={style.subTitle}>Terms and Service</div>
                <div className={style.subTitle}>Privacy Policy</div>
            </div>
            <div className={style.footerColumn}>
                <div className={style.title}>Product</div>
                <div className={style.subTitle}>Categories</div>
                <div className={style.subTitle}>Pricing</div>
                <div className={style.subTitle}>Testimonials</div>
            </div>
            <div className={style.footerColumn}>
                <div className={style.title}>Discover</div>
                <div className={style.subTitle}>Teams</div>
                <div className={style.subTitle}>Partners</div>
                <div className={style.subTitle}>Career</div>
            </div>
            <div className={style.footerColumn}>
                <div className={style.title}>Follow Us</div>
                <img className={style.social} src={social} alt=""/>
            </div>
        </div>
    </div>
}