import { whatsappLink } from "@/config/business";
import WhatsAppIcon from "./WhatsAppIcon";

const groups = [
  {
    title: "Everyday laundry",
    desc: "Washed, dried and folded, or ironed if you prefer.",
    items: ["Shirts and t-shirts", "Kurthas and trousers", "Daily wear by the load"],
  },
  {
    title: "Dry cleaning",
    desc: "For fabrics that should not go in a regular wash.",
    items: ["Suits, coats and pant sets", "Blazers and jackets", "Sarees, lehengas and kurthas"],
  },
  {
    title: "Winter wear and bedding",
    desc: "Large items our industrial machines handle easily.",
    items: ["Down and silicon jackets", "Blankets and comforters", "Duvets and quilts"],
  },
  {
    title: "Carpets and home",
    desc: "Heavy cleaning for the things that stay at home.",
    items: ["Carpets", "Galaichas", "Sofas and upholstery"],
  },
  {
    title: "Shoes and bags",
    desc: "Cleaned and refreshed by hand.",
    items: ["Sneakers and casual shoes", "Leather shoes", "Handbags and backpacks"],
  },
  {
    title: "Stains and express",
    desc: "When something needs extra attention, or sooner.",
    items: ["Stubborn stain removal", "Same-day express wash"],
  },
];

const Services = () => (
  <section className="sec board-sec" id="services">
    <div className="wrap">
      <div className="sec__head">
        <h2>What we clean</h2>
        <p>
          Prices depend on the item and fabric. Send us a message with what you have and we'll reply with a price
          before we pick it up.
        </p>
      </div>

      <div className="board">
        {groups.map((g) => (
          <div className="board__group" key={g.title}>
            <h3>{g.title}</h3>
            <p>{g.desc}</p>
            <ul>
              {g.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <a
              className="board__ask"
              href={whatsappLink(`Hello, what is the price for ${g.title.toLowerCase()}?`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon /> Ask for a price
            </a>
          </div>
        ))}
      </div>

      <div className="board-photos">
        <figure>
          <img src="/media/drying.jpg" alt="Indoor drying hall with clothes hanging on lines" loading="lazy" />
          <figcaption>Our indoor drying hall</figcaption>
        </figure>
        <figure>
          <img src="/media/shop.jpg" alt="Inside the shop: dryer, washers and pressing area" loading="lazy" />
          <figcaption>The machine room</figcaption>
        </figure>
        <figure>
          <img src="/media/folded.jpg" alt="Stack of freshly folded clothes" loading="lazy" />
          <figcaption>Ready for delivery</figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export default Services;
