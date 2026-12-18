export const site = {
  name: "Nisha Restaurant",
  tagline: "Punjabi tarka, tandoor ki khushbu",
  since: 1998,
  address: {
    line1: "Plot 14, Main Peshawar Road, Golra Morr",
    line2: "Rawalpindi, Punjab 44000",
    city: "Rawalpindi / Islamabad",
  },
  phone: "+92 51 555 1998",
  phoneHref: "tel:+92515551998",
  whatsapp: "+92 300 199 8000",
  whatsappHref: "https://wa.me/923001998000",
  email: "hello@nisharestaurant.pk",
  hours: [
    { days: "Monday – Thursday", time: "12:00 PM – 12:00 AM" },
    { days: "Friday", time: "12:00 PM – 12:00 AM · Family dining from 2:00 PM" },
    { days: "Saturday", time: "12:00 PM – 12:00 AM" },
    { days: "Sunday", time: "12:00 PM – 12:00 AM · Family day, kids corner open" },
  ],
  hoursSummary: "Open daily · 12:00 PM – 12:00 AM",
  services: [
    {
      title: "Dine-in",
      detail: "Air-conditioned main hall with charpai-style corner seating.",
    },
    {
      title: "Family Hall",
      detail: "Separate, curtained family hall for 6–40 guests. Book ahead on weekends.",
    },
    {
      title: "Takeaway",
      detail: "Tandoor breads and karahi packed hot, ready in 20–25 minutes.",
    },
    {
      title: "Home Delivery",
      detail: "Rawalpindi & Islamabad. Free delivery on orders above Rs 2,500.",
    },
  ],
  delivery: {
    fee: 150,
    freeAbove: 2500,
    areas: [
      "Satellite Town, Rawalpindi",
      "Bahria Town Phase 1–8",
      "DHA Phase 1–5, Islamabad",
      "F-10 / F-11, Islamabad",
      "G-9 / G-10 / G-11, Islamabad",
      "Blue Area, Islamabad",
      "Gulberg Greens, Islamabad",
      "Chaklala Scheme III, Rawalpindi",
    ],
  },
  mapEmbed:
    "https://www.google.com/maps?q=Peshawar%20Road%2C%20Golra%20Morr%2C%20Rawalpindi%2C%20Pakistan&z=14&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Peshawar+Road+Golra+Morr+Rawalpindi+Pakistan",
} as const;

export function formatPKR(value: number) {
  return `Rs ${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}
