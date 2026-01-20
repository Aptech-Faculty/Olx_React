import styles from "../css/footer.module.css"
import OlxApp from "../images/olxMobileApp.jpg"
import AppStore from "../images/iconAppStore.svg"
import GooglePlay from "../images/iconGooglePlay.svg"
import AppGallery from "../images/iconAppGallery.svg"
import Twitter from "../images/iconTwitter.svg"
import Facebook from "../images/iconFacebook.svg"
import Youtube from "../images/iconYoutube.svg"
import Instagram from "../images/iconInstagram.svg"

const Footer = () => {
  return (
    <>
      <section className={styles.appPromotion}>
        <div className={styles.promoImg}>
          <img src={OlxApp} alt="OLX Mobile App" />
        </div>
        <div className={styles.promoContent}>
          <h1>TRY THE OLX APP</h1>
          <p>Buy, Sell and find just about anything using the app on your mobile</p>
        </div>
        <div className={styles.promoLinks}>
          <h6>GET YOUR APP TODAY</h6>
          <div className={styles.storeBadges}>
            <img src={AppStore} alt="App Store" />
            <img src={GooglePlay} alt="Google Play" />
            <img src={AppGallery} alt="App Gallery" />
          </div>
        </div>
      </section>

      <footer className={styles.mainFooter}>
        <div className={styles.footerColumn}>
          <h6>POPULAR CATEGORIES</h6>
          <ul>
            <li>Cars</li>
            <li>Flats for rent</li>
            <li>Mobile Phones</li>
            <li>Jobs</li>
          </ul>
        </div>
        <div className={styles.footerColumn}>
          <h6>TRENDING SEARCHES</h6>
          <ul>
            <li>Bikes</li>
            <li>Watches</li>
            <li>Books</li>
            <li>Dogs</li>
          </ul>
        </div>
        <div className={styles.footerColumn}>
          <h6>ABOUT US</h6>
          <ul>
            <li>About EMPG</li>
            <li>OLX Blog</li>
            <li>Contact Us</li>
            <li>OLX for Businesses</li>
          </ul>
        </div>
        <div className={styles.footerColumn}>
          <h6>OLX</h6>
          <ul>
            <li>Help</li>
            <li>Sitemap</li>
            <li>Terms of use</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className={styles.footerColumn}>
          <h6>FOLLOW US</h6>
          <div className={styles.socialIcons}>
            <img src={Twitter} alt="Twitter" />
            <img src={Facebook} alt="Facebook" />
            <img src={Youtube} alt="Youtube" />
            <img src={Instagram} alt="Instagram" />
          </div>
          <div className={styles.storeBadges}>
            <img src={AppStore} alt="App Store" style={{ height: '30px' }} />
            <img src={GooglePlay} alt="Google Play" style={{ height: '30px' }} />
            <img src={AppGallery} alt="App Gallery" style={{ height: '30px' }} />
          </div>
        </div>
      </footer>

      <div className={styles.copyrightBar}>
        <div className={styles.copyrightText}>
          <span><strong>Free Classifieds in Pakistan</strong> . © 2006-2024 OLX</span>
        </div>
      </div>
    </>
  )
}

export default Footer
