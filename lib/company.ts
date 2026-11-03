/**
 * Single source of truth for company and contact details.
 *
 * Values marked "placeholder" must be replaced with the real registered data
 * before commercial launch (they mirror the [NUMBER]/[ADDRESS]/[EMAIL] tokens
 * still present in the legal templates).
 */
export const COMPANY = {
  name: "GearGrid",
  legalName: "GearGrid SIA",
  slogan: "Gear for every setup",
  regNumber: "40203764178",
  // Latvian VAT = "LV" + unified registration number (confirm VAT registration)
  vatNumber: "LV40203764178",
  nace: "NACE 47.41 - retail sale of computers and peripheral units",
  country: "Latvia",
  address: {
    street: "Apes iela 8",
    line: "Rīga",
    postalCode: "LV-1006",
    country: "Latvia",
    full: "Apes iela 8, Rīga, LV-1006, Latvia",
  },
  email: "support@geargridsia.com",
  salesEmail: "orders@geargridsia.com",
  // Phone hidden until a real number is available - uncomment to restore.
  // phone: "+371 6000 0000",
  // phoneHref: "+37160000000",
  hours: "Monday-Friday, 09:00-18:00 (EET)",
  responseTime: "within 1 business day",
  foundedYear: 2026,
} as const;

export const CONTACT_EMAIL_HREF = `mailto:${COMPANY.email}`;
export const SALES_EMAIL_HREF = `mailto:${COMPANY.salesEmail}`;
