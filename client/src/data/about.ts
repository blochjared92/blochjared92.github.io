/* ============================================================
   Everything on the About page that you might want to edit.

   PHOTOS: drop image files into client/src/assets/about/ and they
   replace the placeholders. The start of the filename decides where:

     music.jpg            -> Music
     active-1.jpg         -> Staying Active (active-2, active-3 too)
     games.jpg            -> Board & Card Games
     cooking.jpg          -> Cooking

   .jpg, .jpeg, .png and .webp work. iPhone .heic files need to be
   exported as .jpg first. Photos fill the slots in filename order.
   Each entry in `slots` below is one photo space, and its text is the
   placeholder label. Add or remove entries to change how many show.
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
    .map((path) => files[path]);
}

export const experience = [
  {
    role: "Application Infrastructure Engineer / OpenShift Administrator",
    company: "Auto-Owners Insurance",
    period: "Nov 2024 – Present",
    points: [
      "Administer multi-tenant OpenShift clusters as an enterprise application platform, covering application deployments, cluster resources, configuration, networking, security, and access.",
      "Architected and developed a Kotlin-based CI/CD orchestration layer integrated with Argo, automating metadata-driven deployments across the application lifecycle.",
      "Support CI/CD workflows built on OpenShift Pipelines (Tekton) and Argo.",
      "Diagnose and resolve failed deployments, performance bottlenecks, network latency, and resource utilization issues.",
      "Serve as principal owner of the Sourcegraph platform, supporting hundreds of enterprise users and maintaining its observability stack across Prometheus, Grafana, Jaeger, and OpenTelemetry.",
      "Act as Monitoring Champion, configuring application performance monitoring (APM) and business transactions for business-critical applications.",
      "Mentor junior engineers on DevOps methodologies and OpenShift administration.",
    ],
  },
  {
    role: "OpenShift Administrator Consultant",
    company: "Brooksource",
    period: "May 2024 – Nov 2024",
    points: [
      "Administered, configured, and optimized OpenShift clusters with a focus on platform stability, security, and high availability.",
      "Integrated OpenShift with enterprise logging solutions, identity management, and CI/CD pipelines.",
      "Provided application support and troubleshooting for workloads running on the platform.",
    ],
  },
  {
    role: "Technology Support Specialist Intern",
    company: "Rocket Central",
    period: "May 2023 – Aug 2023",
    points: [
      "Resolved 350+ technical tickets in ServiceNow and Cherwell across VPN, firewall configuration, and hardware.",
      "Built a custom application in C#/.NET while training in Azure and AWS environments.",
      "Earned a perfect score in the 2023 intern Phishing Derby cybersecurity competition.",
    ],
  },
  {
    role: "Undergraduate Learning Assistant",
    company: "Michigan State University",
    period: "Aug 2022 – Apr 2024",
    points: [
      "Facilitated Python-based computational modeling for 40+ students in Matrix Algebra (MTH 314).",
      "Managed course assignments through Jupyter Notebooks.",
    ],
  },
];

export const education = [
  {
    degree: "M.S. in Computer Science",
    school: "New Jersey Institute of Technology",
    period: "Sep 2026 – 2028",
    points: ["In progress, alongside full-time work."],
  },
  {
    degree: "B.S. in Computer Science",
    school: "Michigan State University",
    period: "Graduated 2024",
    points: [
      "Graduated with honor, 3.95 GPA.",
      "Study abroad in England and Italy, 2022 (History of Mathematics).",
    ],
    goGreen: true,
  },
];

export const interests = [
  {
    title: "Music",
    text: "I've played viola for 13 years. In college I was president of The Spartan Dischords, MSU's oldest a cappella group. We toured other colleges, sang at a few halftime shows, and performed live on air at the Detroit tree lighting.",
    slots: ["The Spartan Dischords performing at a Michigan State basketball game"],
    photos: photosFor("music"),
  },
  {
    title: "Staying Active",
    text: "Hiking, pickleball, ultimate frisbee, rock climbing, whatever's on offer. Put me in a forest and I'll lose an hour to an interesting rock.",
    slots: ["Hiking", "Climbing", "Frisbee"],
    photos: photosFor("active"),
  },
  {
    title: "Board & Card Games",
    text: "Euchre (Michigan rules, obviously), Hearts, Egyptian Rat Screw, Wingspan, Catan, Everdell, Clank. If there's a table and a deck of cards, I'm in.",
    slots: ["Board game shelf"],
    photos: photosFor("games"),
  },
  {
    title: "Cooking",
    text: "Recipes are a starting point. I'd rather see what's in the fridge and find out what happens.",
    slots: ["Homemade pretzels"],
    photos: photosFor("cooking"),
  },
];
