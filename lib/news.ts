import marathi from "./news-marathi.json";
import type { Hospital } from "./hospitals";

export type NewsTranslation = { title: string; summary: string; paragraphs: string[] };
export type NewsTranslations = Partial<Record<"hi" | "mr", NewsTranslation>>;

export type HospitalNewsItem = {
  slug: string;
  date: string;
  dateLabel: string;
  hospitalId: Hospital;
  hospital: string;
  title: string;
  summary: string;
  paragraphs: string[];
  translations?: NewsTranslations;
  original?: string;
  download?: string;
  video?: string;
  photos: number[];
  coverImage?: string;
  uploadedPhotos?: string[];
  uploadedVideos?: string[];
};

export const hospitalNews: HospitalNewsItem[] = [
  {
    slug: "medical-records-building", hospitalId: "sainath", date: "2026-10-20", dateLabel: "20 October 2026", hospital: "Shri Sainath Hospital",
    title: "Case paper and medical records building inaugurated",
    summary: "A new building at Shri Sainath Hospital supports more organised case papers and medical records, helping patients access hospital services more easily.",
    paragraphs: ["The case paper and medical records building was inaugurated on Vijayadashami, 20 October 2026, by Shri Shivaji Kachare, Principal District and Sessions Judge, Ahilyanagar, and Chairman of the ad hoc committee.", "CEO Shri Goraksha Gadilkar, Deputy CEO Shri Bhimraj Darade, Executive Engineer Shri Bhikan Dabhade, In-charge Medical Director Dr. Pritam Wadgawe and In-charge Medical Superintendent Dr. Maithili Pitambare were among those present. The facility is intended to improve the organisation and management of patient case papers and medical records."],
    original: marathi["medical-records-building"],
    download: "/documents/medical-records-building-marathi.txt",
    video: "/images/news/building-event.mp4",
    photos: [11, 4, 5, 6, 7, 8, 9, 10, 12],
  },
  {
    slug: "neurosurgery-equipment-donation", hospitalId: "saibaba", date: "2026-09-15", dateLabel: "15 September 2026", hospital: "Shri Saibaba Hospital",
    title: "₹49 lakh neurosurgery equipment donated",
    summary: "Prisma Global Limited donated a high-speed drill system for neurosurgery to Shri Saibaba Hospital, supporting complex brain and nervous system surgery.",
    paragraphs: ["Prisma Global Limited, through its founder and chairman Shriram Iyer, donated a high-speed drill system for neurosurgery valued at approximately ₹49 lakh to Shri Saibaba Hospital.", "Trust CEO Goraksha Gadilkar inaugurated the equipment in the presence of Medical Director Dr. Pritam Wadgawe, neurosurgeons Dr. Santosh Unawane and Dr. Vishwanath Kamatagi, and hospital staff. The announcement describes the equipment’s role in improving precision during complex neurosurgical procedures."],
    original: marathi["neurosurgery-equipment-donation"],
    download: "/documents/neurosurgery-equipment-marathi.txt",
    video: "/images/news/equipment-event.mp4",
    photos: [1, 0, 2, 3],
  },
];
