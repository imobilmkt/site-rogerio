export const SITE = {
  name: "Roger Silva",
  title: "Roger Silva — Corretor de imóveis em Miami para brasileiros",
  description:
    "Roger Silva é corretor de imóveis licenciado em Miami, especialista em pré-construção e imóveis de alto padrão para brasileiros. Eu vendo Miami, não vendo apartamento.",
  url: "https://www.rogermiami.com",
  phoneDisplay: "+1 (786) 564-4310",
  phoneTel: "+17865644310",
  whatsappNumber: "17865644310",
  email: "roger@rogermiami.com",
  locality: "Miami, Florida",
  brokerage: "The Florida Lounge Realty",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
