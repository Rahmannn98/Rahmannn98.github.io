function photo(name: string, width: number, height: number, alt: string) {
  return { src: `/images/album/${name}.webp`, thumbnail: `/images/album/thumb/${name}.webp`, width, height, alt };
}

export const photos = {
  campus: photo("campus", 1200, 1600, "Students gathered on the steps at Udayana University"),
  invasiPortrait: photo("invasi-portrait", 900, 1600, "Speaking at the INVASI national talk show"),
  invasi: photo("invasi", 1600, 900, "Rahman speaking at the INVASI national talk show"),
  team: photo("team", 1067, 1600, "Student leaders posing together in the studio"),
  stage: photo("stage", 1200, 1600, "Two student leaders on stage in 2023"),
  board: photo("board", 871, 1600, "Student board members in black jackets on the campus steps"),
  speech: photo("speech", 1600, 1067, "Rahman addressing the audience from a lectern"),
  foundation: photo("foundation", 1200, 1600, "Apple Foundation Program teammates working around a desk"),
  research: photo("research", 1200, 1600, "Research notes and photos on the team’s planning board"),
  booklet: photo("booklet", 1200, 1600, "An illustrated booklet from the Apple Foundation Program"),
  cohort: photo("cohort", 1600, 900, "Apple Foundation Program group in the classroom"),
  foundationTeam: photo("foundation-team", 1600, 1200, "Rahman with his Apple Foundation Program team in 2024"),
  session: photo("academy-session", 1600, 900, "With my fellow learners at our final reflection session after the Graduate Showcase."),
  lounge: photo("lounge", 900, 1600, "A quiet moment in the Academy lounge"),
  jakarta: photo("jakarta", 900, 1600, "Rahman at Graduate Showcase Jakarta"),
  arrival: photo("arrival", 1200, 1600, "Rahman at Apple Developer Academy @UC Jakarta"),
  indonesia: photo("indonesia", 1200, 1600, "Rahman at Graduate Showcase Indonesia"),
  selfie: photo("selfie", 1600, 1068, "Rahman and fellow Academy learners with Greg Joswiak"),
  expo: photo("expo", 1200, 1600, "The team at Indonesia Innovation Summit and Expo 2026"),
  workshop: photo("workshop", 900, 1600, "Rahman with Paul Hudson at the Swift workshop"),
  workshopTwo: photo("workshopTwo", 1200, 1600, "Rahman and Paul Hudson beside the classroom screen"),
  workshopThree: photo("workshopThree", 1200, 1600, "A selfie with Paul Hudson at the workshop"),
  stechoq: photo("stechoq", 1280, 905, "Stechoq UI/UX Specialist independent study certificate, 2023"),
  completion: photo("completion", 1600, 1321, "Apple Foundation Program certificate of completion, May 2024"),
  awards: photo("awards", 1600, 1200, "Student awards and a certificate"),
  certificate: photo("certificate", 1200, 1600, "Apple Developer Academy certificate at graduation"),
  graduation: photo("graduation", 900, 1600, "Certificate at Apple Developer Academy"),
};

export const academyPartOne = [
  photo("academy-1-1", 1280, 1600, "My journey at Apple Developer Academy, part one"),
  photo("academy-1-2", 1280, 1600, "Rahman at the Academy entrance in Jakarta"),
  photo("academy-1-3", 1280, 1600, "Meeting the team and collecting our name badges"),
  photo("academy-1-4", 1280, 1600, "Sketches and sticky notes spread across a worktable"),
  photo("academy-1-5", 1280, 1600, "Team presentations and testing on iPhones"),
  photo("academy-1-6", 1280, 1600, "A team reflection board with photos and sticky notes"),
  photo("academy-1-7", 1281, 1600, "Group portraits and conversations at the Academy"),
  photo("academy-1-9", 1280, 1600, "Rahman presenting an app beside a demo screen"),
];

export const academyPartTwo = [
  photo("academy-2-1", 1280, 1600, "My journey at Apple Developer Academy, part two"),
  photo("academy-2-2", 1280, 1600, "Team snapshots and a hand-drawn storyboard"),
  photo("academy-2-3", 1280, 1600, "View of the Jakarta skyline"),
  photo("academy-2-4", 1280, 1600, "Two group portraits with fellow learners"),
  photo("academy-2-5", 1280, 1600, "A black-and-white group selfie"),
  photo("academy-2-6", 1280, 1600, "Exploring exhibits together on a group visit"),
  photo("academy-2-7", 1280, 1600, "Two snapshots of the group crowded into an elevator"),
  photo("academy-2-8", 1280, 1600, "A wall of hand-drawn portraits"),
  photo("academy-2-9", 1280, 1600, "Three teammates holding illustrated cards"),
  photo("academy-2-10", 1280, 1600, "Rahman beside an app showcase display"),
  photo("academy-2-11", 1280, 1600, "Working at a desktop computer at the Academy"),
];

const years = new Map<string, string>();
for (const [year, group] of [
  ["2022", [photos.campus]],
  ["2023", [photos.stage, photos.stechoq]],
  ["2024", [photos.invasi, photos.invasiPortrait, photos.speech, photos.foundation, photos.research, photos.booklet,
    photos.cohort, photos.foundationTeam, photos.completion, photos.board, photos.awards]],
  ["2025", [photos.team]],
  ["2026", [photos.session, photos.lounge, photos.jakarta, photos.arrival, photos.indonesia,
    photos.selfie, photos.expo, photos.workshop, photos.workshopTwo, photos.workshopThree,
    photos.certificate, photos.graduation, ...academyPartOne, ...academyPartTwo]],
] as const) {
  for (const image of group) years.set(image.src, year);
}

export function albumYear(src: string) {
  return src.startsWith("/images/projects/") ? "2026" : years.get(src) ?? "—";
}
