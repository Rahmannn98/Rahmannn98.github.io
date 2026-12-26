export type ProjectPhase = {
  title: string;
  summary: string;
  points: string[];
};

export type Project = {
  slug: string;
  name: string;
  icon: string;
  description: string;
  platform: string;
  tools: { name: string; icon: string }[];
  cardImages: { src: string; alt: string; width: number; height: number }[];
  gallery: { src: string; alt: string; width: number; height: number }[];
  overview: string;
  phases: ProjectPhase[];
};

const sketch = { name: "Sketch", icon: "/sketch.png" };
const swiftui = { name: "SwiftUI", icon: "/swiftui.png" };
const metal = { name: "Metal", icon: "/metal.png" };
const xcode = { name: "Xcode", icon: "/xcode.png" };
const figma = { name: "Figma", icon: "/figma.png" };
const github = { name: "GitHub", icon: "/github.png" };

export const projects: Project[] = [
  {
    slug: "geowise",
    name: "GeoWise",
    icon: "/icon-geowise.png",
    description:
      "macOS geospatial analysis application that helps users assess a site's suitability for post-mining reclamation by integrating six parameters",
    platform: "macOS",
    tools: [sketch, swiftui, figma, metal, xcode],
    cardImages: [
      { src: "/mockup_Geowise.png", alt: "GeoWise macOS app showing a land-use allocation map of a mining site", width: 1117, height: 744 },
    ],
    gallery: [
      { src: "/mockup_Geowise.png", alt: "GeoWise macOS app showing a land-use allocation map of a mining site", width: 1117, height: 744 },
    ],
    overview:
      "GeoWise turns six spatial parameters — such as slope and distance from road — into a land-use allocation recommendation for post-mining reclamation. The map, donut summary, and per-parameter distribution panels keep a complex GIS analysis readable at a glance.",
    phases: [
      {
        title: "Research",
        summary: "Understand the reclamation problem and the six parameters that decide whether a site area can be allocated for forestry, recreation, industrial, or agricultural use.",
        points: [
          "Mapped the reclamation workflow from site data to an allocation decision.",
          "Studied how slope, distance from road, and other parameters restrict each land use.",
          "Collected reference GIS tools to learn the conventions users already expect.",
        ],
      },
      {
        title: "Define",
        summary: "Turned the six parameters into a single flow: pick a parameter, see its distribution, then read the resulting allocation.",
        points: [
          "Defined the six parameters and how each one weights the allocation result.",
          "Structured the screen around three questions: total area, what is allocated, and why.",
          "Planned how the allocation summary, totals, and parameter details stay visible together.",
        ],
      },
      {
        title: "Design",
        summary: "Designed a dark map-first interface so the satellite imagery stays the hero and the data panels frame it.",
        points: [
          "Map canvas in the centre, allocation summary and parameters docked on the right.",
          "One accent colour per land use, reused in the donut, legend, and map overlay.",
          "Built the distribution bars so percentages and hectares can be compared quickly.",
        ],
      },
      {
        title: "Development",
        summary: "Built the macOS app in SwiftUI with the map, charts, and parameter panels updating together.",
        points: [
          "SwiftUI layout for the sidebar, map view, and parameter inspector.",
          "Allocation charts and distribution lists driven by the same parameter data.",
          "Metal-backed rendering for the map overlays so large areas stay smooth.",
        ],
      },
    ],
  },
  {
    slug: "floratory",
    name: "Floratory",
    icon: "/icon-floratory.png",
    description:
      "An iOS app that helps occasional farmer analyze their home environment and find plants that fit.",
    platform: "iOS",
    tools: [sketch, swiftui, xcode],
    cardImages: [
      { src: "/mockup_floratory_2.png", alt: "Floratory plant parameter matching on iPhone", width: 342, height: 630 },
      { src: "/mockup_floratory_1.png", alt: "Floratory Akee plant detail with environment matching score on iPhone", width: 339, height: 612 },
      { src: "/mockup_floratory_3.png", alt: "Floratory plant recommendations list on iPhone", width: 330, height: 585 },
    ],
    gallery: [
      { src: "/mockup_floratory_1.png", alt: "Floratory plant parameter matching on iPhone", width: 339, height: 612 },
      { src: "/mockup_floratory_2.png", alt: "Floratory Akee plant detail with environment matching score on iPhone", width: 342, height: 630 },
      { src: "/mockup_floratory_3.png", alt: "Floratory plant recommendations list on iPhone", width: 330, height: 585 },
      { src: "/mockup_floratory_wide.png", alt: "Two Floratory screens: plant parameters and the Akee plant detail.", width: 1200, height: 900 },
    ],
    overview:
      "Floratory matches plants to the user's actual home environment — temperature, rainfall, soil pH, sunlight, and altitude — and scores every recommendation so a casual gardener can see why a plant fits before planting it.",
    phases: [
      {
        title: "Research",
        summary: "Learned why home gardeners pick plants that die: they choose by looks, not by whether the plant fits their local conditions.",
        points: [
          "Identified the environment parameters plants actually need: temperature, rainfall, pH, sunlight, and altitude.",
          "Studied how plant databases (such as iNaturalist/FAO references) describe those needs.",
          "Mapped the journey from entering home conditions to a short, trustworthy recommendation list.",
        ],
      },
      {
        title: "Define",
        summary: "Defined the core loop: describe your environment once, then get plants ranked by how well they match it.",
        points: [
          "Five parameter inputs with sensible ranges and an Optimal / Not Suitable read-out per parameter.",
          "A single environment-matching score per plant, explained in a short summary.",
          "Filters by main use, life form, and used part so recommendations match the user's purpose.",
        ],
      },
      {
        title: "Design",
        summary: "Designed a calm, light interface where each plant card leads with its photo, name, and tags.",
        points: [
          "Recommendation cards with photo, Latin name, use tags, and an Optimal badge.",
          "Large-score detail screen (for example 91,9 Optimal) with a progress bar and a plain-language summary.",
          "Parameter cards that show the plant's range next to the user's own values.",
        ],
      },
      {
        title: "Development",
        summary: "Built the iOS app in SwiftUI, with the matching logic shared between the list and detail screens.",
        points: [
          "SwiftUI screens for parameters, recommendations, and plant detail.",
          "Matching score computed from the same parameter set everywhere it appears.",
          "Search and tag filters over the plant catalogue.",
        ],
      },
    ],
  },
  {
    slug: "prevrare",
    name: "Prevrare",
    icon: "/icon-prevrare.png",
    description:
      "An app to visualize scene & vfx ideas directly on a real word camera without a need of technical skill from 3D Software.",
    platform: "iOS",
    tools: [sketch, swiftui, xcode, metal],
    cardImages: [
      { src: "/prevare1.png", alt: "Prevrare AR camera view on iPhone", width: 375, height: 756 },
      { src: "/prevare2.png", alt: "Prevrare Scenes grid on iPhone", width: 375, height: 732 },
    ],
    gallery: [
      { src: "/mockup_prevrare.png", alt: "Prevrare visualising a scene in the real-world camera next to a saved scenes grid on iPhone", width: 1200, height: 900 },
    ],
    overview:
      "Prevrare lets anyone pre-visualise a film scene or VFX idea directly in the real-world camera: move the phone to track the space, place the idea, and save it as a scene — no 3D software skills required.",
    phases: [
      {
        title: "Research",
        summary: "Looked at how filmmakers and students pre-visualise scenes today, and why the jump into 3D software stops most of them.",
        points: [
          "Observed the storyboard-to-shot problem: ideas live in photos and sketches, not in space.",
          "Studied phone-based AR/scanning flows to see how much technical setup users tolerate.",
          "Defined the bar: place an idea in the real camera within a minute, with no 3D knowledge.",
        ],
      },
      {
        title: "Define",
        summary: "Reduced the experience to three steps: scan the space, place the idea, save the scene.",
        points: [
          "A tracking state that guides the user to move the phone around the space.",
          "On-screen controls for adding, moving, and removing elements in the scene.",
          "A Scenes library so every visualisation becomes a reusable, named project.",
        ],
      },
      {
        title: "Design",
        summary: "Designed a camera-first interface: the viewfinder stays dark and empty, controls float on the edges.",
        points: [
          "Minimal overlay controls (add, rotate, delete) along the edge of the viewfinder.",
          "Clear tracking guidance — arrows and a short instruction — while the space is being read.",
          "A simple grid library for saved scenes with a photo thumbnail per project.",
        ],
      },
      {
        title: "Development",
        summary: "Built the iOS experience around the live camera view, with scenes saved back to the library.",
        points: [
          "SwiftUI shell around the camera preview and floating scene controls.",
          "Scene tracking state machine: scanning, ready, and placing.",
          "Persistent scenes library with thumbnails captured from the viewfinder.",
        ],
      },
    ],
  },
  {
    slug: "luma",
    name: "Luma",
    icon: "/icon-luma.png",
    description:
      "An iOS app that analyses the user's colour type and curates fashion ideas and outfit picks that match it.",
    platform: "iOS",
    tools: [sketch, swiftui, xcode, metal, github],
    cardImages: [
      { src: "/luma1.png", alt: "Luma colour type result on iPhone", width: 510, height: 756 },
      { src: "/luma2.png", alt: "Luma outfit picks on iPhone", width: 513, height: 783 },
    ],
    gallery: [
      { src: "/mockup_luma.png", alt: "Luma colour type result and outfit picks on iPhone", width: 1200, height: 900 },
    ],
    overview:
      "Luma identifies the user's personal colour type (for example Deep Winter) and turns it into practical fashion guidance: curated fashion ideas and outfit picks for casual, smart casual, and formal looks.",
    phases: [
      {
        title: "Research",
        summary: "Explored personal colour analysis — how undertone, depth, and contrast combine into a colour type that can guide wardrobe choices.",
        points: [
          "Studied the colour-type system (undertone, depth, contrast) behind types like Deep Winter.",
          "Looked at how fashion apps present outfit inspiration and where generic advice falls short.",
          "Defined the output users actually need: not just a label, but outfits that match it.",
        ],
      },
      {
        title: "Define",
        summary: "Turned the analysis into a flow: result first, the reasoning one tap away, then curated picks.",
        points: [
          "A result card: colour wheel, type name, and undertone / depth / contrast breakdown.",
          "Fashion ideas curated for the type, with a formality level per pick.",
          "Outfit picks split by Casual, Smart Casual, and Formal so the advice fits the occasion.",
        ],
      },
      {
        title: "Design",
        summary: "Designed around the colour wheel: the type's palette becomes the visual identity of the result.",
        points: [
          "Greeting-led home with the colour-type card as the hero.",
          "Quiet outfit grids where the clothing photography carries the screen.",
          "Segmented filters (All, Casual, Smart Casual, Formal) above the picks.",
        ],
      },
      {
        title: "Development",
        summary: "Built the iOS app in SwiftUI, with the result, ideas, and picks driven by the same colour-type data.",
        points: [
          "SwiftUI home, colour-type summary, and outfit-pick screens.",
          "Filterable outfit catalogue by formality level.",
          "Version-controlled project with Xcode and GitHub.",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
