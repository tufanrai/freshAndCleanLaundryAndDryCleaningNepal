import { useEffect, useRef } from "react";
import { Clock, MapPin, Truck, Phone } from "lucide-react";
import { business, PHONE_TEL, whatsappLink } from "@/config/business";
import WhatsAppIcon from "./WhatsAppIcon";

const ringText =
  "Fresh & Clean Laundry & Dry Cleaning  •  Open 8 AM to 8 PM every day  •  Free pickup and delivery  •  ";

const Hero = () => {
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    vid.current?.play().catch(() => {});
  }, []);

  return (
    <section className="hero" id="top">
      <div className="wrap hero__in">
        <div>
          <p className="hero__np" lang="ne">{business.nepaliTagline}</p>
          <h1>
            <span>Washed.</span>
            <span>Dried.</span>
            <span>Pressed.</span>
            <span>Folded.</span>
          </h1>
          <p className="hero__lede">
            <strong>{business.name}</strong> in {business.address}. Daily wear, suits, sarees,
            down jackets, blankets and carpets, cleaned in our own shop and brought back to your door.
          </p>
          <div className="hero__ctas">
            <a className="btn btn--navy" href={whatsappLink("Hello, I'd like to book a pickup.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Book a free pickup
            </a>
            <a className="btn btn--line" href={`tel:${PHONE_TEL}`}>
              <Phone /> Call the shop
            </a>
          </div>
          <ul className="hero__facts">
            <li><Clock /> {business.hours}, every day</li>
            <li><Truck /> Free pickup and delivery</li>
            <li><MapPin /> {business.address}</li>
          </ul>
        </div>

        <div className="porthole">
          <svg className="porthole__ring" viewBox="0 0 500 500" aria-hidden="true">
            <circle cx="250" cy="250" r="246" fill="#fff" />
            <circle cx="250" cy="250" r="238" fill="none" stroke="#1a8fe3" strokeWidth="8" />
            <circle cx="250" cy="250" r="226" fill="#0d3b84" />
            <defs>
              <path id="ringPath" d="M250,250 m-188,0 a188,188 0 1,1 376,0 a188,188 0 1,1 -376,0" />
            </defs>
            <g className="spin">
              <text fill="#ffe11a" fontFamily="Archivo Variable, Archivo, sans-serif" fontWeight="700" fontSize="23.5">
                <textPath href="#ringPath" textLength="1178" lengthAdjust="spacing">{ringText}</textPath>
              </text>
            </g>
          </svg>
          <div className="porthole__glass">
            <video
              ref={vid}
              src="/media/hero-drum.mp4"
              poster="/media/washer.jpg"
              muted
              loop
              playsInline
              preload="auto"
              aria-label="The drum of our industrial washer turning with a load of clothes"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
