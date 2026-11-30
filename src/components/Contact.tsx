import { useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import {
  business,
  PHONE_DISPLAY,
  PHONE_TEL,
  whatsappLink,
} from "@/config/business";
import WhatsAppIcon from "./WhatsAppIcon";

const how = [
  {
    title: "Send us a message",
    desc: "Tell us what you have and where you are, on WhatsApp or by phone.",
  },
  {
    title: "We collect from your door",
    desc: "Pickup is free. We confirm the pieces and the price with you.",
  },
  {
    title: "We bring it back clean",
    desc: "Washed, pressed and folded, delivered free to the same address.",
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    items: "",
    when: "Morning",
  });
  const [error, setError] = useState("");

  const set =
    (k: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError(
        "Add your name, phone number and pickup address so we know where to come.",
      );
      return;
    }
    setError("");
    const msg = [
      "Hello Fresh & Clean, I'd like to book a pickup.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}`,
      form.items && `Items: ${form.items}`,
      `Preferred time: ${form.when}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="sec pickup" id="pickup">
      <div className="wrap">
        <div className="pickup__grid">
          <div>
            <div className="sec__head">
              <h2>Book a free pickup</h2>
              <p>
                We collect and deliver for free. Open {business.hours}, every
                day of the week.
              </p>
            </div>

            <ol className="how">
              {how.map((h, i) => (
                <li key={h.title}>
                  <b aria-hidden="true">{i + 1}</b>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="contact-list" id="find-us">
              <li>
                <span className="ic">
                  <MapPin />
                </span>
                <div>
                  <small>Shop</small>
                  <strong>{business.address}</strong>
                  <small>{business.city}</small>
                </div>
              </li>
              <li>
                <span className="ic">
                  <Clock />
                </span>
                <div>
                  <small>Open</small>
                  <strong>{business.hours}</strong>
                  <small>{business.days}</small>
                </div>
              </li>
              <li>
                <span className="ic">
                  <Phone />
                </span>
                <div>
                  <small>Phone and WhatsApp</small>
                  <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
                </div>
              </li>
            </ul>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate>
            <h3>Pickup request</h3>
            <p>
              This opens WhatsApp with your details filled in. Press send and
              we'll confirm a time.
            </p>

            <div className="field-row">
              <div className="field">
                <label htmlFor="f-name">Your name</label>
                <input
                  id="f-name"
                  autoComplete="name"
                  value={form.name}
                  onChange={set("name")}
                />
              </div>
              <div className="field">
                <label htmlFor="f-phone">Phone number</label>
                <input
                  id="f-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={set("phone")}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-addr">Pickup address</label>
              <input
                id="f-addr"
                autoComplete="street-address"
                placeholder="Tole, landmark, ward"
                value={form.address}
                onChange={set("address")}
              />
            </div>
            <div className="field">
              <label htmlFor="f-items">What needs cleaning?</label>
              <textarea
                id="f-items"
                placeholder="For example: 2 sarees, 1 blanket, 1 suit"
                value={form.items}
                onChange={set("items")}
              />
            </div>
            <div className="field">
              <label htmlFor="f-when">Best time to collect</label>
              <select id="f-when" value={form.when} onChange={set("when")}>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </div>

            {error && (
              <p className="form__err" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn--sign">
              <WhatsAppIcon /> Send pickup request
            </button>
            <p className="form__note">
              Prefer to talk? Call{" "}
              <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
            </p>
          </form>
        </div>

        <div className="map">
          <iframe
            title={`Map showing ${business.address}`}
            src={`https://www.google.com/maps/embed?pb=${business.mapQuery}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
