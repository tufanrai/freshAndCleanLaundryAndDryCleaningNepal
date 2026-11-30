import { business, PHONE_DISPLAY, PHONE_TEL } from "@/config/business";

const Footer = () => (
  <footer className="foot">
    <div className="wrap">
      <div className="foot__in">
        <img src="/media/logo-192.png" alt="Fresh & Clean Laundry & Dry Cleaning logo" width={110} height={110} loading="lazy" />
        <div>
          <p className="foot__name">{business.name}</p>
          <p>{business.address}, {business.city}</p>
          <p>Open {business.hours}, every day. <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
        </div>
        <ul className="foot__links">
          <li><a href="#shop">Our shop</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#pickup">Book a pickup</a></li>
          {business.facebook && <li><a href={business.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>}
          {business.instagram && <li><a href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
        </ul>
      </div>
      <p className="foot__copy">© {new Date().getFullYear()} {business.name}</p>
    </div>
  </footer>
);

export default Footer;
