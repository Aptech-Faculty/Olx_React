import PropTypes from 'prop-types'
import Image from "../images/logo.jpg"
import styles from "../css/header.module.css"
import Banner from "../images/banner.jpg"

const Header = ({ setSearchQuery }) => {
  return (
    <>
      <div className={styles.topBar}>
        <div className={styles.topLink}>
          <svg width="24" height="24" viewBox="0 0 1024 1024" className={styles.logoSvg}><path d="M141.5 500.5v-181h741.1v181H141.5zm165.7-111c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zm338.4 0c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zm-169.2 0c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zm253.8 0c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zM882.6 605v181h-741.1v-181h741.1zM307.2 656c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zm338.4 0c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zm-169.2 0c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40zm253.8 0c-22.1 0-40 17.9-40 40s17.9 40 40 40 40-17.9 40-40-17.9-40-40-40z" fill="#002f34"></path></svg>
        </div>
        <div className={styles.topLink}>
          <i className="fa-solid fa-car"></i>
          <span>MOTORS</span>
        </div>
        <div className={styles.topLink}>
          <i className="fa-solid fa-building"></i>
          <span>PROPERTY</span>
        </div>
      </div>

      <header className={styles.mainHeader}>
        <div className={styles.olxLogo}>
          <img src={Image} alt="OLX Logo" />
        </div>

        <div className={styles.locationContainer}>
          <i className="fa-solid fa-location-dot"></i>
          <input type="text" className={styles.locationInput} defaultValue="Pakistan" />
          <i className="fa-solid fa-chevron-down"></i>
        </div>

        <div className={styles.searchContainer}>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Find Cars, Mobile Phones and More..."
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className={styles.searchBtn}>
            <i className="fa-solid fa-magnifying-glass"></i>
            <span>Search</span>
          </button>
        </div>

        <div className={styles.authLinks}>
          <span className={styles.loginBtn}>Login</span>
          <button className={styles.sellBtn}>
            <i className="fa-solid fa-plus"></i>
            <span>SELL</span>
          </button>
        </div>
      </header>

      <nav className={styles.navRibbon}>
        <div className={styles.allCats}>
          <span>ALL CATEGORIES</span>
          <i className="fa-solid fa-chevron-down"></i>
        </div>
        <span className={styles.ribbonLink}>Mobiles</span>
        <span className={styles.ribbonLink}>Cars</span>
        <span className={styles.ribbonLink}>Motorcycles</span>
        <span className={styles.ribbonLink}>Houses</span>
        <span className={styles.ribbonLink}>Video-Audios</span>
        <span className={styles.ribbonLink}>Tablets</span>
        <span className={styles.ribbonLink}>Land & Plots</span>
      </nav>

      <div className={styles.bannerSection}>
        <img src={Banner} alt="Hero Banner" />
      </div>
    </>
  )
}

Header.propTypes = {
  setSearchQuery: PropTypes.func.isRequired,
}

export default Header
