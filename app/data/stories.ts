import type { ProjectImage, ProjectSlug } from "./projects";

export type StoryGallery = {
  layout?: "stickers" | "showcase";
  caption: string;
  images: ProjectImage[];
};

function detailImage(project: ProjectSlug, file: string, width: number, height: number, alt: string): ProjectImage {
  return { src: `/images/projects/${project}/detail/${file}.webp`, width, height, alt };
}

const colourTypes = [
  "Deep Autumn", "Soft Autumn", "Warm Autumn",
  "Dark Winter", "Bright Winter", "True Winter",
  "Light Spring", "Clear Spring", "Warm Spring",
];

type Story = {
  headline: string;
  intro: string;
  caption: string;
  opening: string;
  sections: {
    title: string;
    anchor?: string;
    paragraphs: string[];
    steps?: string[];
    gallery?: StoryGallery;
  }[];
};

export const stories: Record<ProjectSlug, Story> = {
  geowise: {
    headline: "What can a mine become after it closes?",
    intro: "GeoWise helps reclamation teams plan how to reuse land after mining. I designed the site setup and map analysis screens for our macOS app.",
    caption: "The map shows where each land use is recommended. The chart shows how much of the site it covers.",
    opening: "At Apple Developer Academy, our team worked with a geodesy professor and the head of reclamation at PT Antang Gunung Meratus. I wanted to understand how they’d explain a recommendation for one part of a mine when the land just across the road might be very different.",
    sections: [
      {
        title: "Why I started with two panels",
        anchor: "map-layout",
        gallery: {
          caption: "My early wireframes for setting up a site and four layouts I explored for reading the results.",
          images: [
            detailImage("geowise", "wireframes", 1800, 1451, "Wireframes for importing a boundary, reviewing the site and preparing a report"),
            detailImage("geowise", "layers", 1800, 1327, "Four map layouts exploring where to place slope and road data"),
          ],
        },
        paragraphs: [
          "I started by sketching the path from importing a site boundary to reviewing a map. The map needed room, so I put the recommended land uses on the left and the six factors behind them on the right.",
          "Imagine you’re checking how close a proposed farming area is to a road. In that layout, you’d start with the land use on the left, find the area on the map, then look all the way to the right for the road data.",
        ],
      },
      {
        title: "Keeping the recommendation in sight",
        anchor: "distance-from-road",
        gallery: {
          caption: "Notice the chart at the top right. It stays in place when the road data opens below it.",
          images: [
            detailImage("geowise", "allocation", 1800, 1200, "Satellite view with the allocation summary and six analysis factors"),
            detailImage("geowise", "distribution", 1800, 1167, "Distance from road highlighted on the map with a distribution chart"),
          ],
        },
        paragraphs: [
          "After a few rounds of feedback, I moved the summary and all six factors into one panel. The detail I cared most about was what happened when someone opened a factor.",
          "Take Distance from Road. Selecting it highlights areas on the map and opens a chart below the summary. You can check how much land falls within each distance range without losing sight of the original allocation.",
        ],
      },
      {
        title: "A missed checkbox during testing",
        anchor: "usability-testing",
        paragraphs: [
          "We set out to test four tasks, from adding a site and reading its allocation map to comparing factors and exploring the terrain in 3D. One participant paused at the very first step.",
          "They’d added the site files. Then they waited. They expected the upload to finish automatically and missed the verification checkbox required to start the analysis.",
          "I’d spent several iterations making sure people could follow the analysis. That pause made me wonder how anyone would know it was their turn to act. If I revisited that screen, I’d put the verification step beside the file status and test whether people could start the analysis without a prompt.",
        ],
      },
      {
        title: "What the 3D view couldn’t show",
        anchor: "3d-view",
        paragraphs: [
          "I worked with my design partner, Zain, on the 3D view so reclamation teams could see how the proposed land uses fit the slopes of a mine.",
          "When the head of reclamation tried it, he asked whether he could see how much of the site vegetation might cover in a few years. We could show him the terrain as it was. To show how it might change, we’d need data on how vegetation grows there over time.",
        ],
      },
      {
        title: "Stickers for the showcase",
        anchor: "stickers",
        paragraphs: [
          "After spending so much time fitting six analysis factors onto a map, I had a different design challenge for the showcase. How much of GeoWise could I fit on a sticker?",
          "I designed four stickers to give away at our booth. For one, I boiled the whole workflow down to six words. “Map it. Plan it. Restore it.”",
        ],
        gallery: {
          layout: "stickers",
          caption: "Two messages, the GeoWise icon and the wordmark.",
          images: [
            detailImage("geowise", "sticker-map", 1000, 790, "Map it. Plan it. Restore it. on three angled strips with a cursor"),
            detailImage("geowise", "sticker-growth", 1000, 697, "Beyond Mining Into Growth in curved lettering"),
            detailImage("geowise", "sticker-icon", 928, 1000, "GeoWise icon with the @geowiseapp handle"),
            detailImage("geowise", "sticker-wordmark", 1000, 297, "GeoWise wordmark sticker"),
          ],
        },
      },
      {
        title: "GeoWise at the Jakarta Graduate Showcase",
        anchor: "showcase",
        paragraphs: [
          "At the Apple Developer Academy’s Jakarta Graduate Showcase, we set up a Mac so visitors could explore the allocation map. Jesse Choi was one of the people who stopped by our booth.",
        ],
        gallery: {
          layout: "showcase",
          caption: "Our booth, the map demo and a photo from the showcase.",
          images: [
            detailImage("geowise", "booth", 1800, 1013, "GeoWise booth at the Jakarta Graduate Showcase"),
            detailImage("geowise", "demo", 1012, 1800, "GeoWise allocation map on a Mac surrounded by printed stickers"),
            detailImage("geowise", "showcase-team", 1013, 1800, "Group photo in front of the GeoWise demo"),
          ],
        },
      },
      {
        title: "What I’d test next",
        anchor: "lessons",
        paragraphs: [
          "GeoWise was selected as one of the Academy’s top three apps. The feedback I still think about came from the head of reclamation, who questioned how we scored the land.",
          "That got me thinking about the road example again. Seeing how far a plot is from a road is one thing. How much did that distance count toward the recommendation? In the next test, I’d ask someone to pick two plots and explain why GeoWise recommended different uses for them. I’d want to hear where the explanation breaks down.",
        ],
      },
    ],
  },
  floratory: {
    headline: "What will grow in the space I have?",
    intro: "Floratory helps home gardeners choose a plant and understand which growing conditions they might need to change.",
    caption: "A plant’s overall match, its growing requirements and the list of recommended plants.",
    opening: "You’ve picked a sunny spot at home. Maybe you already have a plant in mind. Or maybe all you know is that you want to grow something there. Those two starting points shaped Floratory.",
    sections: [
      {
        title: "Starting with the garden",
        gallery: {
          caption: "We mapped who we could reach for research, then collected growing requirements for different plants.",
          images: [
            detailImage("floratory", "priorities", 1060, 780, "Early research board comparing audience engagement and reachability"),
            detailImage("floratory", "research", 450, 830, "Plant research tables with reference photos and growing conditions"),
          ],
        },
        paragraphs: [
          "Floratory was my fifth Academy project. I worked with four teammates, coordinated conversations with stakeholders and helped shape the app’s information architecture and design system.",
          "We worked with BRIN and IPB University and visited IPB in Bogor for research. One question guided how I organised the screens. How much does someone who gardens occasionally need to know before they can make a choice?",
        ],
      },
      {
        title: "Finding a plant and coming back to it",
        gallery: {
          caption: "From early search and recommendation wireframes to the connected iPhone screens.",
          images: [
            detailImage("floratory", "wireframes", 1555, 578, "Wireframes for environment readings, recommendations, search and plant details"),
            detailImage("floratory", "flow", 1382, 940, "Floratory screen map showing the paths from location setup to plant details"),
          ],
        },
        paragraphs: ["Both paths begin with a location. That gives every recommendation a place to grow."],
        steps: [
          "Create a location for the spot where you plan to grow something.",
          "Look up a plant you have in mind or browse recommendations for that location.",
          "Open a plant to compare its preferred conditions with yours, then save it.",
          "Return to the saved plant and recheck the conditions before planting.",
        ],
      },
      {
        title: "When a good match still needs attention",
        gallery: {
          caption: "The colour and type styles I worked on for Floratory’s light and dark interfaces.",
          images: [
            detailImage("floratory", "colours", 1477, 1084, "Accent, text, background and separator colours in light and dark mode"),
            detailImage("floratory", "type", 1321, 1105, "Typography scale for titles, labels and body text in both modes"),
          ],
        },
        paragraphs: [
          "In the plant detail at the top of this page, the plant prefers 24–27°C. The growing spot is 33°C. Rainfall is within range, so the two measurements tell very different stories.",
          "That’s why the detail screen puts the preferred range beside the gardener’s own reading. A high match score makes it easy to shortlist a plant. Seeing the temperature gap gives the gardener a reason to take a second look before buying it.",
        ],
      },
    ],
  },
  prevrare: {
    headline: "Seeing a visual effect before filming it",
    intro: "With Prevare, a filmmaker can place a 3D object in a real location and rehearse a handheld shot on an iPhone.",
    caption: "The camera view for staging a shot and the Scenes library for revisiting it.",
    opening: "Picture a director pointing at an empty corner of a room and describing a creature that will appear there later. How tall is it? Will it still fit in the frame when the camera moves closer?",
    sections: [
      {
        title: "Trying the shot on location",
        paragraphs: [
          "Our team explored handheld footage for films that use custom 3D objects and effects. We wanted the person holding the camera to be able to try a different angle as quickly as they could walk across the room.",
        ],
        steps: [
          "Create a scene or open a saved one from the Scenes library.",
          "Point the camera at the floor so the app can find a surface.",
          "Place the object and walk around it to try different framings.",
          "Record a take, play it back and choose what to export.",
        ],
      },
      {
        title: "Keeping the object in place",
        paragraphs: [
          "If the object slides across the floor when you move, it’s hard to judge the shot. Prevare uses ARKit to detect surfaces and track the phone’s position. We also kept the same AR session running when switching from editing to recording so the scene stayed in place.",
        ],
      },
      {
        title: "One take, three ways to use it",
        paragraphs: [
          "A director might want to show the crew the whole idea. An editor might need the original footage. We kept the camera frames and tracking data in sync so the same take could be exported as a combined preview, the 3D layer alone or clean camera footage.",
          "I came away thinking about the handoff. The shot has a life after it leaves the phone, and the next person working on it may need a very different version.",
        ],
      },
    ],
  },
  luma: {
    headline: "What do I wear with my colour palette?",
    intro: "We designed Luma to turn a personal colour analysis into outfit ideas for everyday occasions.",
    caption: "A Deep Winter result on the home screen and outfit picks grouped by occasion.",
    opening: "Say an app tells you that you’re a Deep Winter. You now have a name for your palette. You still have to get dressed for dinner.",
    sections: [
      {
        title: "The work of adding a wardrobe",
        paragraphs: [
          "In our second team challenge, we explored ways to help someone who kept reaching for the same outfits. One idea was a digital wardrobe. During concept testing, a practical concern came up. Photographing clothes one by one sounded like a lot of work before getting a single suggestion.",
          "We took a different starting point into our wireframes. What could we suggest after a colour analysis, while the rest of the wardrobe was still in the closet?",
        ],
      },
      {
        title: "From a colour type to an outfit",
        paragraphs: ["We designed the first session around finding one look worth trying."],
        steps: [
          "Use the camera for a personal colour analysis.",
          "See your seasonal palette and a short breakdown of undertone, skin tone and contrast.",
          "Browse outfit ideas and narrow the choices to casual, smart casual or formal.",
          "Look at the swatches beneath an outfit to see which colours work together.",
        ],
      },
      {
        title: "How the palette changes the card",
        paragraphs: [
          "Compare Soft Autumn with Bright Winter. The background shifts from muted greens to bright blues, while the labels stay in place. We tried these variations to show what each palette feels like before asking anyone to interpret terms like chroma.",
        ],
        gallery: {
          caption: "Nine design explorations for autumn, winter and spring. Each card pairs a palette with its undertone, value and chroma.",
          images: colourTypes.map((name) =>
            detailImage("luma", name.toLowerCase().replace(" ", "-"), 760, name === "Warm Autumn" ? 689 : 699, `${name} colour analysis card`)
          ),
        },
      },
      {
        title: "Giving the result a next step",
        paragraphs: [
          "On the home screen, we put Fashion Ideas directly below the colour result. Someone curious about their palette can open the full analysis. Someone getting ready for dinner can go straight to the outfits.",
          "That layout is the part I’d carry into another project. When I design a results screen now, I ask what someone was trying to do before they opened the app.",
        ],
      },
    ],
  },
};
