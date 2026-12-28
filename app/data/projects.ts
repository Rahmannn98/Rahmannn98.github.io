export type ProjectImage = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  icon: string;
  description: string;
  platform: string;
  tools: readonly { name: string; icon: string }[];
  cardAlt: string;
  gallery: readonly ProjectImage[];
};

const sketch = { name: "Sketch", icon: "/icons/sketch.png" };
const swiftui = { name: "SwiftUI", icon: "/icons/swiftui.png" };
const metal = { name: "Metal", icon: "/icons/metal.png" };
const xcode = { name: "Xcode", icon: "/icons/xcode.png" };
const maps = { name: "Maps", icon: "/icons/maps.jpg" };
const realityComposer = { name: "Reality Composer Pro", icon: "/icons/reality-composer.png" };

export const floratoryGallery: ProjectImage[] = [
  { src: "/images/projects/floratory/mockup-1.png", alt: "Floratory Akee plant detail on iPhone", width: 339, height: 612 },
  { src: "/images/projects/floratory/mockup-2.png", alt: "Floratory plant parameter matching on iPhone", width: 342, height: 630 },
  { src: "/images/projects/floratory/mockup-3.png", alt: "Floratory plant recommendations list on iPhone", width: 330, height: 585 },
];

export const projects = [
  {
    slug: "geowise",
    name: "GeoWise",
    cardAlt: "GeoWise land-use analysis map on a MacBook",
    icon: "/images/projects/geowise/icon.png",
    description:
      "macOS geospatial analysis application that helps users assess a site's suitability for post-mining reclamation by integrating six parameters",
    platform: "macOS",
    tools: [sketch, swiftui, maps, metal, xcode],
    gallery: [
      { src: "/images/projects/geowise/mockup.png", alt: "GeoWise macOS app showing a land-use allocation map of a mining site", width: 1117, height: 744 },
    ],
  },
  {
    slug: "floratory",
    name: "Floratory",
    cardAlt: "Floratory plant parameters, Akee details and recommendations on three iPhones",
    icon: "/images/projects/floratory/icon.png",
    description:
      "An iOS app that helps occasional farmer analyze their home environment and find plants that fit.",
    platform: "iOS",
    tools: [sketch, swiftui, xcode],
    gallery: floratoryGallery,
  },
  {
    slug: "prevrare",
    name: "Prevare",
    cardAlt: "Prevare AR camera and saved scenes on two iPhones",
    icon: "/images/projects/prevrare/icon.png",
    description:
      "An app to visualize scene & vfx ideas directly on a real word camera without a need of technical skill from 3D Software.",
    platform: "iOS",
    tools: [sketch, swiftui, xcode, realityComposer],
    gallery: [
      { src: "/images/projects/prevrare/mockup-1.png", alt: "Prevare AR camera view on iPhone", width: 375, height: 756 },
      { src: "/images/projects/prevrare/mockup-2.png", alt: "Prevare Scenes grid on iPhone", width: 375, height: 732 },
    ],
  },
  {
    slug: "luma",
    name: "Luma",
    cardAlt: "Luma colour analysis and outfit recommendations on two iPhones",
    icon: "/images/projects/luma/icon.png",
    description:
      "An iOS app that analyses the user's colour type and curates fashion ideas and outfit picks that match it.",
    platform: "iOS",
    tools: [sketch, swiftui, xcode, realityComposer],
    gallery: [
      { src: "/images/projects/luma/mockup-1.png", alt: "Luma colour type result on iPhone", width: 510, height: 756 },
      { src: "/images/projects/luma/mockup-2.png", alt: "Luma outfit picks on iPhone", width: 513, height: 783 },
    ],
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof projects)[number]["slug"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
