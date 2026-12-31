/* ============================================================
   Everything on the About page that you might want to edit.

   PHOTOS: drop image files into client/src/assets/about/ and they
   show up on their own. The start of the filename decides where:

     music.jpg            -> Music
     active-climbing.jpg  -> Staying active
     active-frisbee.jpg   -> Staying active (second photo)
     games.jpg            -> Board and card games
     cooking.jpg          -> Cooking

   .jpg, .jpeg, .png and .webp work. iPhone .heic files need to be
   exported as .jpg first. Up to three photos show per interest, in
   filename order. With no photos, the card is just text.
   ============================================================ */

const files = import.meta.glob<string>("../assets/about/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
  eager: true,
  query: "?url",
  import: "default",
});

function photosFor(key: string): string[] {
  return Object.keys(files)
    .filter((path) => path.split("/").pop()!.toLowerCase().startsWith(key))
    .sort()
    .slice(0, 3)
    .map((path) => files[path]);
}

export const experience = [
  {
    role: "Application Infrastructure Engineer / OpenShift Administrator",
    company: "Auto-Owners Insurance",
    period: "Nov 2024 – Present",
    points: [
      "I'm one of the people who keeps OpenShift running day to day: deployments, networking, security, access, and figuring out what's wrong when something breaks.",
      "Built a CI/CD layer in Kotlin that works with Argo, so teams can deploy without thinking much about it.",
      "Own our Sourcegraph platform, which hundreds of people here use, along with the monitoring behind it.",
      "Help other teams get useful monitoring in place with Instana and AppDynamics, and mentor newer engineers.",
    ],
  },
  {
    role: "OpenShift Administrator Consultant",
    company: "Brooksource",
    period: "May 2024 – Nov 2024",
    points: [
      "Set up and tuned OpenShift clusters, and helped with day-to-day application support and troubleshooting.",
      "Connected OpenShift to logging, identity management, and CI/CD.",
    ],
  },
  {
    role: "Technology Support Specialist Intern",
    company: "Rocket Central",
    period: "May 2023 – Aug 2023",
    points: [
      "Worked through 350+ support tickets in ServiceNow and Cherwell, including VPN, firewall, and hardware problems.",
      "Built a small C#/.NET app while learning Azure and AWS.",
      "Got a perfect score in the 2023 intern Phishing Derby, a cybersecurity competition.",
    ],
  },
  {
    role: "Undergraduate Learning Assistant",
    company: "Michigan State University",
    period: "Aug 2022 – Apr 2024",
    points: [
      "Helped 40+ students with Python modeling in Matrix Algebra (MTH 314).",
      "Ran assignments through Jupyter Notebooks.",
      "Found out that I like taking something confusing and getting good enough at it to teach it. Watching people go from stuck to confident was one of my favorite parts of college.",
    ],
  },
];

export const education = [
  {
    degree: "M.S. in Computer Science",
    school: "New Jersey Institute of Technology",
    period: "2026 – 2028",
    points: ["Started in September 2026.", "Taking classes while working full time."],
  },
  {
    degree: "B.S. in Computer Science",
    school: "Michigan State University",
    period: "Graduated 2024",
    points: [
      "Graduated with honor, 3.95 GPA.",
      "Studied the history of mathematics in England and Italy in 2022.",
    ],
    goGreen: true,
  },
];

export const interests = [
  {
    title: "Music",
    text: "I've played viola for 13 years. In college I was president of The Spartan Dischords, MSU's oldest a cappella group. We toured other colleges, sang at a few halftime shows, and performed live on air at the Detroit tree lighting.",
    photos: photosFor("music"),
  },
  {
    title: "Staying active",
    text: "Hiking, pickleball, ultimate frisbee, rock climbing, whatever's on offer. Put me in a forest and I'll lose an hour to an interesting rock.",
    photos: photosFor("active"),
  },
  {
    title: "Board and card games",
    text: "Euchre (Michigan rules, obviously), Hearts, Egyptian Rat Screw, Wingspan, Catan, Everdell, Clank. If there's a table and a deck of cards, I'm in.",
    photos: photosFor("games"),
  },
  {
    title: "Cooking",
    text: "Recipes are a starting point. I'd rather see what's in the fridge and find out what happens.",
    photos: photosFor("cooking"),
  },
];
