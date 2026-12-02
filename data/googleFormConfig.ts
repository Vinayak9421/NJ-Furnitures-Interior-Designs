export interface GoogleFormConfig {
  formActionUrl: string;
  entries: {
    name: string;
    email: string;
    phone: string;
    location: string;
    interest: string;
    notes: string;
  };
}

export const GOOGLE_FORM_CONFIG: GoogleFormConfig = {
  formActionUrl:
    process.env.NEXT_PUBLIC_GOOGLE_FORM_ACTION_URL ||
    "https://docs.google.com/forms/d/e/1FAIpQLSemnSnNlpo-XZje7Lxrs_Oehigoww4oG92pZrzGakjaYsnEaQ/formResponse",
  entries: {
    name: process.env.NEXT_PUBLIC_GF_ENTRY_NAME || "entry.1662218973",
    email: process.env.NEXT_PUBLIC_GF_ENTRY_EMAIL || "entry.1749189054",
    phone: process.env.NEXT_PUBLIC_GF_ENTRY_PHONE || "entry.266685167",
    location: process.env.NEXT_PUBLIC_GF_ENTRY_LOCATION || "entry.789459201",
    interest: process.env.NEXT_PUBLIC_GF_ENTRY_CHOICE || "entry.554649471",
    notes: process.env.NEXT_PUBLIC_GF_ENTRY_NOTES || "entry.1641700675",
  },
};

export function isGoogleFormConfigured(): boolean {
  const { formActionUrl, entries } = GOOGLE_FORM_CONFIG;
  return Boolean(
    formActionUrl.startsWith("https://docs.google.com/forms/") &&
      entries.name &&
      entries.email &&
      entries.phone &&
      entries.interest
  );
}
