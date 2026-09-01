import type { MetaFieldName } from "./resume";

export type IconName = MetaFieldName
  | "calendar"
  | "location"
  | "link"
  | "eye"
  | "eye-slash";

export const FONT_AWS_ICON_CLASS: Partial<Record<IconName, string>> = {
  phone: "fa-solid fa-phone",
  email: "fa-solid fa-at",
  birthdate: "fa-solid fa-calendar-days",
  address: "fa-solid fa-location-dot",
  linkedin: "fa-brands fa-linkedin",
  facebook: "fa-brands fa-facebook",
  twitter: "fa-brands fa-twitter",
  instagram: "fa-brands fa-instagram",
  calendar: "fa-solid fa-calendar-days",
  location: "fa-solid fa-location-dot",
  link: "fa-solid fa-link",
  eye: "fa-solid fa-eye",
  "eye-slash": "fa-solid fa-eye-slash"
} as const;