// Facts of Медичний центр «Діамед» from veon/client.json (ids in comments). Nothing here is invented.
import agii from "../assets/doctors/agii.webp";
import chomoliak from "../assets/doctors/chomoliak.webp";
import lohoida from "../assets/doctors/lohoida.webp";
import akar from "../assets/doctors/akar.webp";
import yankovych from "../assets/doctors/yankovych.webp";
import khobta from "../assets/doctors/khobta.webp";
import type { ImageMetadata } from "astro";

export const NAME = "Медичний центр «Діамед»";
export const SOON = "Розділ у розробці";

export interface Phone { href: string; label: string; display: string; }

// company.contacts.phones
export const phones = {
  reception: { href: "tel:+380951000043", label: "рецепція", display: "095 100 00 43" },
  reception2: { href: "tel:+380501005900", label: "рецепція", display: "050 100 59 00" },
  mri: { href: "tel:+380507070701", label: "запис на МРТ та КТ", display: "050 707 07 01" },
} satisfies Record<string, Phone>;

// company.contacts.emails
export const emails = {
  info: "info@diamed.uz.ua",
  lab: "lab@diamed.uz.ua",
  press: "press@diamed.uz.ua",
};

// C-010: the client's own booking service
export const BOOKING_URL = "https://portal-doctor.eleks.com/web/diamed/registration.html";
// socials[0], C-007
export const FACEBOOK_URL = "https://www.facebook.com/diamedMC/";
// socials: instagram @diamedcenter (confirmed by SMM audit)
export const INSTAGRAM_URL = "https://www.instagram.com/diamedcenter/";
// company.contacts.addresses[0]
export const address = {
  street: "вул. Швабська, 43",
  short: "Швабська, 43",
  city: "Ужгород",
  full: "88000, Україна, Закарпатська обл., м. Ужгород, вул. Швабська 43",
};
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вул. Швабська 43, Ужгород");

// company.hours: Пн–Пт 8:30–18:00, Сб 9:00–14:00, Нд — вихідний. day: 1 = Monday … 7 = Sunday.
export const week = [
  { day: 1, name: "Понеділок", short: "Пн", hours: "8:30–18:00" },
  { day: 2, name: "Вівторок", short: "Вт", hours: "8:30–18:00" },
  { day: 3, name: "Середа", short: "Ср", hours: "8:30–18:00" },
  { day: 4, name: "Четвер", short: "Чт", hours: "8:30–18:00" },
  { day: 5, name: "П’ятниця", short: "Пт", hours: "8:30–18:00" },
  { day: 6, name: "Субота", short: "Сб", hours: "9:00–14:00" },
  { day: 7, name: "Неділя", short: "Нд", hours: "вихідний" },
];
export const hoursGrouped = [
  { days: "Пн–Пт", hours: "8:30–18:00", from: 1, to: 5 },
  { days: "Сб", hours: "9:00–14:00", from: 6, to: 6 },
  { days: "Нд", hours: "вихідний", from: 7, to: 7 },
];

// C-011
export const diagnosticMethods = [
  "гастроскопія (ВГДС)", "колоноскопія", "нейрофункціональна діагностика (ЕНМГ)", "МРТ", "КТ", "УЗД",
  "рентгенографія", "функціональна діагностика",
];
// C-015
export const labGroups = [
  "біохімічні", "гематологічні", "імунологічні", "загальноклінічні", "маркери інфекцій", "онкомаркери",
];
// C-012
export const specialties = [
  "флеболог", "кардіолог", "дерматолог", "офтальмолог", "косметолог", "нейрохірург", "невролог", "гінеколог",
  "отоларинголог (ЛОР)", "онколог", "уролог", "ревматолог", "ендокринолог", "терапевт", "гастроентеролог", "педіатр",
];
// C-013
export const wards = [
  "анестезіологія та інтенсивна терапія", "хіміотерапія", "ортопедія та травматологія",
  "загальна і мініінвазивна хірургія", "ЛОР-хірургія", "нейрохірургія", "онкологія", "пластична хірургія",
];

export interface Doctor { name: string; role: string; note?: string; photo: ImageMetadata; }
// C-016 + /doctors/ (portraits: client's own photos)
export const doctors: Doctor[] = [
  { name: "Агій Владислава Іванівна", role: "Завідувач відділення МРТ", note: "Лікар-рентгенолог, кандидат медичних наук", photo: agii },
  { name: "Чомоляк Юрій Юрійович", role: "Лікар-нейрохірург", note: "Вища категорія, кандидат медичних наук, доцент", photo: chomoliak },
  { name: "Логойда Ольга Любомирівна", role: "Лікар-рентгенолог", photo: lohoida },
  { name: "Акар Станіслав Йосипович", role: "Лікар-рентгенолог", photo: akar },
  { name: "Янкович Олександра Михайлівна", role: "Лікар-невропатолог", photo: yankovych },
  { name: "Хобта Світлана Михайлівна", role: "Лікар акушер-гінеколог", note: "Перша категорія", photo: khobta },
];
