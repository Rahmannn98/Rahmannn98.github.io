import { photos } from "./album";
import type { Chapter } from "./chapters";
import type { StoryGallery } from "./stories";

type YearStory = {
  opening: string;
  sections: {
    anchor: string;
    title: string;
    paragraphs: string[];
    gallery?: Pick<StoryGallery, "images" | "caption">;
    project?: "GeoWise" | "Floratory";
  }[];
};

export const yearStories: Record<Chapter["slug"], YearStory> = {
  "2026": {
    opening: "What can I grow at home? What can we do with land after mining? I didn’t expect those two questions to shape my year in Jakarta. Both led me to the same design problem. How do you help someone understand a recommendation well enough to act on it?",
    sections: [
      {
        anchor: "academy",
        title: "Joining the first cohort",
        paragraphs: [
          "I was one of 100 learners selected from over 15,000 applicants for Apple Developer Academy @UC Jakarta. Over the course of the program, I worked on eight iOS and macOS apps, sometimes on my own and sometimes with teammates from different disciplines.",
          "My favorite part of working across design and development was the short distance between an idea and a working screen. I could sketch an interaction, build it in SwiftUI and put it in a teammate’s hands.",
        ],
        gallery: { images: [photos.session, photos.selfie], caption: "Our cohort at the Academy and a group selfie with Greg Joswiak." },
      },
      {
        anchor: "floratory",
        title: "Starting with a home garden",
        paragraphs: [
          "Floratory began with people who wanted to grow something at home but weren’t sure what would survive. Our team worked with BRIN and IPB University to understand how local conditions affect plant choices.",
          "I helped coordinate those conversations and turned the research into a flow for comparing six environmental factors. For someone choosing a plant, a list of measurements only gets useful when they can see what those conditions mean for their garden.",
        ],
        project: "Floratory",
      },
      {
        anchor: "geowise",
        title: "The same question at a different scale",
        paragraphs: [
          "For GeoWise, the setting changed from a home garden to a former mine. A geodesy professor and the head of reclamation at PT Antang Gunung Meratus helped us understand what goes into a land-use decision.",
          "On a Mac, we had room to show a map alongside the factors behind a recommendation. I worked on how people would move between the two. I also designed the landing page and the stickers we gave out at our booth.",
          "We presented GeoWise at Graduate Showcase Jakarta and were selected to continue to Graduate Showcase Indonesia. Jesse Choi was among the visitors who stopped by our booth.",
        ],
        gallery: { images: [photos.jakarta, photos.indonesia], caption: "Graduate Showcase Jakarta and Graduate Showcase Indonesia." },
        project: "GeoWise",
      },
      {
        anchor: "workshop",
        title: "Thinking beyond the prototype",
        paragraphs: [
          "At a three-day workshop with Paul Hudson, we explored Swift, Xcode and writing code that stays readable as an app grows. I also got to discuss ARKit and RealityKit, two frameworks I’d used to explore camera movement in Prevare.",
          "A prototype can answer whether an interaction feels right. Working in a shared codebase gave me a second question to ask. How easily could a teammate change that interaction later?",
        ],
        gallery: { images: [photos.workshop, photos.workshopThree], caption: "With Paul Hudson during the Swift workshop." },
      },
      {
        anchor: "expo",
        title: "Six teams at one booth",
        paragraphs: [
          "At IISE Expo BRIN in BSD, Tangerang, I had two jobs. I was there to present GeoWise and to coordinate 25 learners across six teams as Head of Learner Event.",
          "More than 100 visitors came through our booth. I guided the Head of BRIN through the six apps, which meant explaining what each team had built and who it was for. That was a useful test of how well I understood everyone else’s work.",
          "I left the Academy wanting to keep working on environmental decisions. The part I enjoy most is sitting down with someone who knows a place well and figuring out what a screen can help them see.",
        ],
        gallery: { images: [photos.expo, photos.graduation], caption: "Apple Developer Academy at IISE Expo BRIN 2026 and my Academy certificate." },
      },
    ],
  },
  "2025": {
    opening: "When I know a website well, every label seems obvious. I know where the links go because I put them there. My thesis gave me a way to test what happened when someone arrived without that knowledge.",
    sections: [
      {
        anchor: "gahita",
        title: "Finding a way into Gahita",
        paragraphs: [
          "For my Computer Science thesis at Udayana University, I redesigned Gahita.com using a user-centred approach. The site included reading material, activities and information about Balinese culture. Each of those gave people a different reason to visit.",
          "I started with a practical question. If someone wanted to find a particular piece of reading material, what would tell them where to look first?",
        ],
      },
      {
        anchor: "evaluation",
        title: "What a score could tell me",
        paragraphs: [
          "I used the System Usability Scale to understand how people felt about using the site. The initial assessment returned a score of 33 out of 100. That gave me a starting point, but the number alone couldn’t tell me which label or screen to change.",
          "I paired that assessment with a heuristic evaluation. Looking at the interface one task at a time helped me turn a broad concern about usability into specific design questions about navigation, consistency and feedback.",
        ],
      },
      {
        anchor: "implementation",
        title: "Testing the path I had drawn",
        paragraphs: [
          "I built the redesign using Laravel, Blade and Tailwind CSS. Moving from a design file to a working site meant accounting for the steps between screens, including how someone would return to a list after opening an article.",
          "The habit I kept from this project is to write down what I expect a person to do before a test. When their path differs from mine, I have something concrete to investigate.",
        ],
      },
    ],
  },
  "2024": {
    opening: "My first experience building for iPhone came two years before I joined the Academy in Jakarta. It began with a month at the Apple Foundation Program and a question about how a design would feel in my hand.",
    sections: [
      {
        anchor: "foundation",
        title: "A month with SwiftUI",
        paragraphs: [
          "From April 22 to May 17, I joined the Apple Foundation Program @ UC. I explored Apple’s Human Interface Guidelines and started building interfaces in SwiftUI.",
          "The best part was being able to try a design on my phone while I was still working on it. A button’s position felt different under my thumb than it looked on a large screen.",
        ],
        gallery: { images: [photos.foundationTeam, photos.cohort], caption: "My team and the wider Apple Foundation Program cohort in May 2024." },
      },
      {
        anchor: "cohort",
        title: "Making the work visible",
        paragraphs: [
          "Our research board put notes and photos in the same place. With the team gathered around it, we could point to the observation behind an idea. I’ve kept that approach in later projects, especially when a group has several different ideas about what to build.",
        ],
        gallery: { images: [photos.research, photos.booklet], caption: "Our research board and my illustrated Foundation Program booklet." },
      },
      {
        anchor: "completion",
        title: "Finishing the Foundation Program",
        paragraphs: [
          "I completed the program on May 17, 2024. Two years later, I returned to SwiftUI as part of the first Apple Developer Academy cohort at UC Jakarta.",
        ],
        gallery: { images: [photos.completion], caption: "Apple Foundation Program certificate of completion, May 2024." },
      },
    ],
  },
  leadership: {
    opening: "Managing one team taught me to ask what the players needed. On the student executive board at Udayana University, I had to ask the same question of people with very different interests.",
    sections: [
      {
        anchor: "activities",
        title: "Making room for different interests",
        paragraphs: [
          "In 2023, I headed the student interests and talents division of our faculty’s student executive board. I was also involved in Jegeg Bagus FMIPA and mentored incoming students during orientation.",
          "Those roles gave me two views of the same campus. As an organizer, I knew how a program worked. As a mentor, I had to explain it to someone who might never have heard its name. That difference made me more careful about the words I used.",
        ],
        gallery: { images: [photos.campus, photos.stage], caption: "Campus activities and the 2023 Campus Championship at Udayana University." },
      },
      {
        anchor: "board",
        title: "Coordinating two divisions",
        paragraphs: [
          "In 2024, as deputy chair of the Faculty of Mathematics and Natural Sciences student executive board, I coordinated two divisions and served on the steering committee for five major programs.",
          "Before we could agree on a plan, I had to understand what each team needed from the other. I still start there when designers and developers are working toward the same deadline.",
        ],
        gallery: { images: [photos.board, photos.invasiPortrait], caption: "Our student board and my time at the podium for the INVASI national talk show." },
      },
    ],
  },
  "2023": {
    opening: "On campus, I knew the people I was organizing activities for. Designing for manufacturing meant learning about someone else’s working day before I could decide what belonged on a screen.",
    sections: [
      {
        anchor: "stechoq",
        title: "Designing for a workplace",
        paragraphs: [
          "From August to December, I studied UI/UX for manufacturing through the independent study program at PT Stechoq Robotika Indonesia. It was a chance to think about software in an environment very different from my own.",
          "I could draw on my own experience when planning a student activity. For a manufacturing interface, I first needed to understand the work someone was trying to complete. That question became a starting point for my later research.",
        ],
      },
    ],
  },
  "2022": {
    opening: "I started studying Computer Science at Udayana University because I wanted to know how software worked. Somewhere along the way, I got just as curious about how people use it.",
    sections: [
      {
        anchor: "computer-science",
        title: "Two ways to look at a screen",
        paragraphs: [
          "When I looked at an app as a student, I wondered what happened in the code after I tapped a button. When I used the same app, the question often came a step earlier. How did I know which button to tap?",
          "That small gap between building a feature and helping someone find it is where my interest in product design began.",
        ],
      },
      {
        anchor: "team",
        title: "My first team on campus",
        paragraphs: [
          "Outside class, I managed my faculty’s Mobile Legends team. It was one of my first experiences taking responsibility for a group at university.",
          "What stayed with me was the change in perspective. I had to think about what the whole team needed to be ready. The following year, I took that responsibility into the student executive board, where I would work with a much wider group of students.",
        ],
      },
    ],
  },
};
