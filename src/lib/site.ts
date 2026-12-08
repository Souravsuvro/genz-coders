export const SITE = {
  name: "GENZ CODERS",
  url: "https://genz-coders.vercel.app",
  description:
    "Block coding for kids aged 6–12. Free meadow lessons and creative games. A monthly club paid by bKash, Nagad, or Eastern Bank PLC.",
  author: "Sourav Sarker Suvra",
  role: "Product designer and developer",
  email: "souravsuvra007@gmail.com",
  whatsappDisplay: "01771963375",
  whatsappE164: "8801771963375",
} as const;

export const whatsappHref = `https://wa.me/${SITE.whatsappE164}`;
export const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent("GENZ CODERS — parent message")}`;
