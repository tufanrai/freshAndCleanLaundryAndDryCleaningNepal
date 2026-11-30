// All real business details live here. Edit this one file to update the whole site.

// TODO: replace with the shop's real numbers (digits only for whatsapp, e.g. "9779812345678").
export const PHONE_DISPLAY = "+977 98XXXXXXXX";
export const PHONE_TEL = "+97798XXXXXXXX";
export const WHATSAPP = "97798XXXXXXXX";

export const business = {
  name: "Fresh & Clean Laundry & Dry Cleaning",
  shortName: "Fresh & Clean",
  nepaliTagline: "ताजा र सफा",
  address: "Baluwakhani-10, Budhanilkantha",
  city: "Kathmandu, Nepal",
  hours: "8 AM to 8 PM",
  days: "Every day, Sunday to Saturday",
  mapQuery: "Baluwakhani, Budhanilkantha, Kathmandu",
  facebook: "", // add page URL to show the link
  instagram: "",
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
