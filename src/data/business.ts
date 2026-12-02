const PRODUCTION_SITE_URL = "https://www.davutogludemir.com";

function resolveSiteUrl(value: string | undefined) {
  const siteUrl = value?.trim().replace(/\/$/, "");

  if (!siteUrl) return PRODUCTION_SITE_URL;

  try {
    const hostname = new URL(siteUrl).hostname.toLowerCase();
    const isPlaceholder =
      hostname === "example.com" || hostname.endsWith(".example.com");

    return isPlaceholder ? PRODUCTION_SITE_URL : siteUrl;
  } catch {
    return PRODUCTION_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl(process.env["NEXT_PUBLIC_SITE_URL"]);
export const businessConfig = {
  businessName: "Davutoğlu Demir Doğrama",
  description:
    "Elazığ'da demir doğrama, metal imalat ve özel ölçülü metal tasarım çözümleri.",
  phone: "0543 127 43 23",
  phoneHref: "tel:+905431274323",
  whatsapp: "https://wa.me/905431274323",
  instagram: "https://www.instagram.com/davutogludemir/",
  city: "Elazığ Merkez",
  address:
    "Yeşilyurt, Şehit Abdullah Yıldırım Caddesi No:47/11, 23090 Akçakiraz, Elazığ Merkez/Elazığ",
  maps: "https://www.google.com/maps/place/Davuto%C4%9Flu+Demir+Do%C4%9Frama/@38.623538,39.2574093,17z/data=!3m1!4b1!4m6!3m5!1s0x407695d1325bb74f:0x6a1a9dfcf39e476!8m2!3d38.623538!4d39.2574093!16s%2Fg%2F11_0clvrcb",
  latitude: 38.623538,
  longitude: 39.2574093,
  foundingYear: "2026",
  representative: "M. Tacattin Keklik",
  hours: "Pazartesi–Cumartesi 08:00–19:00 · Pazar kapalı",
  serviceAreas: ["Elazığ", "Diyarbakır", "Bingöl", "Malatya"],
  serviceAreaLabel:
    "Elazığ ve ilçeleri; Diyarbakır, Bingöl, Malatya ve çevre iller",
  businessType: "Metal İmalat ve Demir Doğrama",
  websiteUrl: SITE_URL,
};
export function whatsappUrl(service?: string) {
  const message = service
    ? `Merhaba, Davutoğlu Demir Doğrama web sitenizdeki ${service} hizmetiniz hakkında fiyat teklifi almak istiyorum.`
    : "Merhaba, Davutoğlu Demir Doğrama web siteniz üzerinden ulaşıyorum. Metal imalat hizmetleriniz hakkında bilgi ve fiyat teklifi almak istiyorum.";
  return `${businessConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
