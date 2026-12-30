import { photos } from "./album";

export const chapters = [
  {
    slug: "2026",
    year: "2026",
    topic: "Apple Developer Academy",
    title: "A new chapter in Jakarta",
    summary: "I helped build eight apps, from a gardening guide for iPhone to a land-use analysis tool for Mac.",
    photo: photos.arrival,
    caption: "Apple Developer Academy @UC Jakarta",
  },
  {
    slug: "2025",
    year: "2025",
    topic: "User research",
    title: "Putting my designs to the test",
    summary: "For my thesis, I redesigned Gahita.com and tested how people found their way around it.",
    photo: undefined,
    caption: "Gahita.com · Usability study",
  },
  {
    slug: "2024",
    year: "2024",
    topic: "Apple Foundation Program",
    title: "From sketches to SwiftUI",
    summary: "I spent a month exploring Apple’s design guidelines and building my first SwiftUI interfaces.",
    photo: photos.foundation,
    caption: "Apple Foundation Program @ UC",
  },
  {
    slug: "leadership",
    year: "2023–2024",
    topic: "Leadership",
    title: "Learning to lead",
    summary: "At Udayana, I went from leading student activities to coordinating two divisions as deputy chair of our faculty’s student board.",
    photo: photos.speech,
    caption: "Student leadership · Udayana University",
  },
  {
    slug: "2023",
    year: "2023",
    topic: "Independent study",
    title: "Designing for manufacturing",
    summary: "At Stechoq, I explored how to design interfaces for people whose daily work was unfamiliar to me.",
    photo: photos.stechoq,
    caption: "UI/UX Specialist · Stechoq Robotika Indonesia",
  },
  {
    slug: "2022",
    year: "2022",
    topic: "Computer science",
    title: "Where it all began",
    summary: "At Udayana University, my curiosity about code grew into an interest in the people using it.",
    photo: photos.campus,
    caption: "Campus life · Udayana University",
  },
] as const;

export type Chapter = (typeof chapters)[number];
