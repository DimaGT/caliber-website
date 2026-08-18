export const contactEmail = "info@calibersystems.io";

export const contactMailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
  "Project inquiry from website",
)}`;

export const contactPhone = "+380960361382";

export const contactPhoneHref = "tel:+380960361382";

export const contactAddress = "Ukraine, Kiev";

export const calendlyUrl = "https://calendly.com/dimitriy-caliber/30min";

export const socialLinks = {
  linkedin: "https://www.linkedin.com/company/caliber-systems",
  clutch: "https://clutch.co/profile/caliber-systems",
  behance: "https://www.behance.net/calibersystems",
  upwork: "https://www.upwork.com/agencies/calibersystems/",
  trustpilot: "https://www.trustpilot.com/review/calibersystems.io",
} as const;

/** Ordered list for footer / contact social blocks */
export const socialProfiles = [
  { name: "LinkedIn", href: socialLinks.linkedin },
  { name: "Clutch", href: socialLinks.clutch },
  { name: "Behance", href: socialLinks.behance },
  { name: "Upwork", href: socialLinks.upwork },
  { name: "Trustpilot", href: socialLinks.trustpilot },
] as const;
