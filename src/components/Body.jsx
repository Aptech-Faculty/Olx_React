import PropTypes from 'prop-types'
import styles from "../css/body.module.css"
import Mobiles from "../images/mobiles.png"
import Vehicles from "../images/vehicles.png"
import Property from "../images/property.png"
import Propertydealer from "../images/propertydealer.png"
import Electronics from "../images/electronics.png"
import Bikes from "../images/bikes.png"
import Business from "../images/business.png"
import Services from "../images/services.png"
import Jobs from "../images/jobs.png"
import Animals from "../images/animals.png"
import Furniture from "../images/furniture.png"
import Fashion from "../images/fashion.png"
import Books from "../images/books.png"
import Kids from "../images/kids.png"

const ProductCard = ({ image, price, title, location, date }) => (
  <div className={styles.productCard}>
    <div className={styles.imageWrapper}>
      <img src={image} alt={title} />
      <div className={styles.favoriteBtn}>
        <i className="fa-regular fa-heart"></i>
      </div>
    </div>
    <div className={styles.cardContent}>
      <div className={styles.price}>Rs {price}</div>
      <div className={styles.title}>{title}</div>
      <div className={styles.cardFooter}>
        <span>{location}</span>
        <span>{date}</span>
      </div>
    </div>
  </div>
);

ProductCard.propTypes = {
  image: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
}

const Body = ({ searchQuery, bike1, bike2, bike3, bike4, car1, car2, car3, car4, mob1, mob2, mob3, mob4, plot1, plot2, plot3, plot4 }) => {
  const categories = [
    { img: Mobiles, name: "Mobiles" },
    { img: Vehicles, name: "Vehicles" },
    { img: Property, name: "Property" },
    { img: Propertydealer, name: "Dealers" },
    { img: Electronics, name: "Electronics" },
    { img: Bikes, name: "Bikes" },
    { img: Business, name: "Business" },
    { img: Services, name: "Services" },
    { img: Jobs, name: "Jobs" },
    { img: Animals, name: "Animals" },
    { img: Furniture, name: "Furniture" },
    { img: Fashion, name: "Fashion" },
    { img: Books, name: "Books" },
    { img: Kids, name: "Kids" },
  ];

  const sections = [
    {
      title: "Bikes & Motorcycles",
      items: [
        { image: bike1, price: "340,000", title: "Super Power Sultan SP-250 (2020) For Sale!!!", location: "Karachi", date: "2 days ago" },
        { image: bike2, price: "127,500", title: "Honda Cd70 New Model Genuine 2022 APL4", location: "Lahore", date: "3 days ago" },
        { image: bike3, price: "255,000", title: "Suzuki 110CC 2021 Model Fuel average 45km+", location: "Islamabad", date: "4 days ago" },
        { image: bike4, price: "189,000", title: "Honda CG125 Model 2022 Karachi Registered", location: "Karachi", date: "5 days ago" },
      ]
    },
    {
      title: "Cars",
      items: [
        { image: car1, price: "2,800,000", title: "Toyota Vitz 2013 model 2016 Registered - Family Used Car", location: "Lahore", date: "1 week ago" },
        { image: car2, price: "700,000", title: "mehran auto engine sealed 2013 alto vxr", location: "Rawalpindi", date: "2 days ago" },
        { image: car3, price: "5,200,000", title: "HONDA FREED HYBRID 1.5CC model 2017 G package sensing", location: "Karachi", date: "6 days ago" },
        { image: car4, price: "2,090,000", title: "SUZUKI WAGONR 660C 2021/23 fresh import unregistered Xl pakage", location: "Islamabad", date: "Today" },
      ]
    },
    {
      title: "Mobile Phones",
      items: [
        { image: mob1, price: "81,000", title: "Iphone 11 128GB JV (Non Pta) (Non Active) LLA Model", location: "Lahore", date: "4 hours ago" },
        { image: mob2, price: "40,000", title: "One Plus 7 8GB | 256GB Dual Sim Stock Availabile", location: "Karachi", date: "2 days ago" },
        { image: mob3, price: "315,000", title: "iphone 13 (pro) 128gb (PTA APROVED)", location: "Islamabad", date: "Yesterday" },
        { image: mob4, price: "30,999", title: "6gb 128gb, indisplay fingerprint, Dual SIM", location: "Rawalpindi", date: "3 days ago" },
      ]
    },
    {
      title: "Houses & Plots",
      items: [
        { image: plot1, price: "65,000,000", title: "Ground + 2 for Sale Ideally located at North Nazimabad", location: "Karachi", date: "1 week ago" },
        { image: plot2, price: "22,000,000", title: "H-13 , 6 Marla Corner brand new double story House", location: "Islamabad", date: "5 days ago" },
        { image: plot3, price: "16,500,000", title: "5 Marla Furnished House For Sale In Citi Housing Jhelum", location: "Jhelum", date: "2 days ago" },
        { image: plot4, price: "63,000,000", title: "1 Kanal Brand New Luxury House For Sale", location: "Lahore", date: "Today" },
      ]
    }
  ];

  const filteredSections = sections.map(section => ({
    ...section,
    items: section.items.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.items.length > 0);

  return (
    <main className={styles.mainContent}>
      <section className={styles.categoryContainer}>
        <h2 className={styles.sectionTitle}>All Categories</h2>
        <div className={styles.categoryGrid}>
          {categories.map((cat, index) => (
            <div key={index} className={styles.categoryItem}>
              <div className={styles.categoryIcon}>
                <img src={cat.img} alt={cat.name} style={{ width: '100%' }} />
              </div>
              <span className={styles.categoryName}>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {filteredSections.map((section, sIndex) => (
        <section key={sIndex} className={styles.listingSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <span className={styles.viewMore}>View More</span>
          </div>
          <div className={styles.listingGrid}>
            {section.items.map((item, iIndex) => (
              <ProductCard key={iIndex} {...item} />
            ))}
          </div>
        </section>
      ))}
      {filteredSections.length === 0 && searchQuery && (
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <h3>No items found for &quot;{searchQuery}&quot;</h3>
          <p>Try searching for something else!</p>
        </div>
      )}
    </main>
  );
}

Body.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  bike1: PropTypes.string,
  bike2: PropTypes.string,
  bike3: PropTypes.string,
  bike4: PropTypes.string,
  car1: PropTypes.string,
  car2: PropTypes.string,
  car3: PropTypes.string,
  car4: PropTypes.string,
  mob1: PropTypes.string,
  mob2: PropTypes.string,
  mob3: PropTypes.string,
  mob4: PropTypes.string,
  plot1: PropTypes.string,
  plot2: PropTypes.string,
  plot3: PropTypes.string,
  plot4: PropTypes.string,
}

export default Body
