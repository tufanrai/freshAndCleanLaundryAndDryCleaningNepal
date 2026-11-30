// All real business details live here. Edit this one file to update the whole site.

// TODO: replace with the shop's real numbers (digits only for whatsapp, e.g. "9779812345678").
export const PHONE_DISPLAY = "+977 9704524133";
export const PHONE_TEL = "01-5923657";
export const WHATSAPP = "9779704524133";

export const business = {
  name: "Fresh & Clean Laundry & Dry Cleaning",
  shortName: "Fresh & Clean",
  nepaliTagline: "ताजा र सफा",
  address: "Baluwakhani-10, Budhanilkantha",
  city: "Kathmandu, Nepal",
  hours: "8 AM to 8 PM",
  days: "Every day, Sunday to Saturday",
  mapQuery:
    "!1m18!1m12!1m3!1d3531.1219395101193!2d85.35057647637464!3d27.744384676161257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190022e0bd4d%3A0x5946a5d8186047ae!2sfresh%20and%20clean%20laundry!5e0!3m2!1sen!2snp!4v1796035056268!5m2!1sen!2snp",
  facebook: "", // add page URL to show the link
  instagram: "",
};

// mapQuery: "Baluwakhani, Budhanilkantha, Kathmandu"

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
