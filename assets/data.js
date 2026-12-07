/* =================================================================
   SITE CONTENT — edit this file to change what the site shows
   ================================================================= */
const GH = "https://github.com/VimukthiHerath";

const ROLES = ["DEVOPS ENGINEER", "BACKEND ENGINEER", "LINUX SYSTEMS", "PROJECT MANAGER"];

/* Project categories. Each one gets its own page: projects.html?c=<id> */
const CATEGORIES = [
  {
    id: "commercial",
    name: "Commercial Apps",
    blurb: "Full products built for real users and businesses.",
    art: ["#3b2a55", "#d98aa0", "#ffe2d2"],
    projects: [
      {
        title: "TradeFlow AI",
        year: "2026",
        type: "Personal project",
        desc: "Prepares customs data for Sri Lankan clearing and forwarding agents. Upload a shipment's documents and it reads them, checks the numbers and produces ASYCUDA-ready data.",
        tags: ["React", "TypeScript", "Supabase", "AI document reading"],
        link: GH + "/Trader",
        cover: "tradeflow.svg"
      },
      {
        title: "LankaFix",
        year: "2026",
        type: "Team project",
        desc: "A local services marketplace that connects people who need a job done with skilled workers across Sri Lanka, with quotations, job tracking and reviews.",
        tags: ["Spring Boot", "React", "PostgreSQL", "Tailwind", "Gemini API"],
        link: GH + "/Lanka-Fix-SaaS",
        cover: "lankafix.svg"
      },
      {
        title: "Waypoint",
        year: "2026",
        type: "Team project · Tech-Triathlon",
        desc: "Delivery planning for a retail group with 120 outlets. Store managers order, a rule engine plans the trips, and drivers keep working even with no signal.",
        tags: ["ASP.NET Core", "React", "PostgreSQL", "PWA", "Docker"],
        link: GH + "/Curosa_TraceWayPoint",
        cover: "waypoint.svg"
      },
      {
        title: "Open.Hack",
        year: "2026",
        type: "Personal project",
        desc: "A hackathon platform with no server to run. GitHub Pages hosts it, JSON files in the repo are the database and GitHub Actions grades the submissions.",
        tags: ["GitHub Pages", "GitHub Actions", "Python"],
        link: GH + "/hackathon-portal",
        cover: "open-hack.png"
      }
    ]
  },
  {
    id: "devops",
    name: "DevOps Projects",
    blurb: "Pipelines, containers, servers and monitoring.",
    art: ["#16233f", "#5f86b5", "#e6f1ff"],
    projects: [
      {
        title: "Task Manager Deployment",
        year: "2026",
        type: "Personal project",
        desc: "A task app running live on a Linux server: three load-balanced backend copies, HTTPS, automatic deploys, live dashboards and cloud backups, all for $7.50 a month.",
        tags: ["Go", "React", "Docker", "Nginx", "GitHub Actions", "Prometheus", "Grafana"],
        link: GH + "/TaskApp-DevOpsPractice-P1",
        cover: "task-manager.svg"
      },
      {
        title: "Jenkins CI/CD Pipeline",
        year: "2026",
        type: "Personal project",
        desc: "A two-tier Flask and MySQL app where a git push goes all the way to a live deployment on AWS with no manual steps.",
        tags: ["Jenkins", "Docker", "Docker Compose", "AWS EC2", "Flask", "MySQL"],
        link: GH + "/Jenkins-Project",
        cover: "jenkins.svg"
      },
      {
        title: "IT Helpdesk Platform",
        year: "2026",
        type: "Team project",
        desc: "A ticketing system made of five small services. Tickets are shared fairly between agents, deadlines start automatically and every service deploys itself to Azure.",
        tags: [".NET 8", "React", "Kafka", "Docker", "Azure Container Apps"],
        link: GH + "/it-helpdesk-platform",
        cover: "helpdesk.svg"
      },
      {
        title: "Linux Reference for DevOps",
        year: "2026",
        type: "Personal project",
        desc: "A beginner-friendly Linux guide I wrote while learning, with every command and flag explained and practice drills at the end of each section.",
        tags: ["Linux", "Bash"],
        link: GH + "/The-ultimate-linux-cheatsheet-for-beginers",
        cover: "linux-ref.svg"
      }
    ]
  },
  {
    id: "games",
    name: "Games",
    blurb: "Game projects and the AI inside them.",
    art: ["#2a0f1a", "#b8433a", "#ffcf9a"],
    projects: [
      {
        title: "Overgrowth",
        year: "2026",
        type: "Team project",
        desc: "A 3D Unity game where AI security drones and guards hunt the player. I built the drone AI: A* pathfinding on a navigation grid, a threat map that keeps drones out of the player's view, and drones that coordinate to shadow the player and raise alerts.",
        tags: ["Unity 6", "C#", "A* pathfinding", "Game AI", "Blender"],
        link: GH + "/overgrowth",
        cover: "overgrowth.svg"
      }
    ]
  },
  {
    id: "iot",
    name: "IoT Projects",
    blurb: "Hardware, sensors and things that talk to the cloud.",
    art: ["#0f2a26", "#4f9a86", "#e8fff4"],
    projects: [
      {
        title: "Elephant Detection & Alert System",
        year: "2025",
        type: "Personal project",
        desc: "An ESP32 camera spots elephants with a MobileNetV2 model, logs each detection to Firebase and sends an instant Telegram alert.",
        tags: ["ESP32-CAM", "TensorFlow", "Firebase", "Telegram", "Python"],
        link: GH + "/Elephant-Detection-System",
        cover: "elephant.svg"
      }
    ]
  },
  {
    id: "systems",
    name: "Systems Projects",
    blurb: "Low-level work, distributed systems and Linux internals.",
    art: ["#231a0c", "#b8913f", "#fff1c9"],
    projects: [
      {
        title: "Fault-Tolerant Messaging System",
        year: "2026",
        type: "Team project",
        desc: "A messaging cluster that keeps going when a server crashes. The remaining servers elect a new leader on their own and no message is lost.",
        tags: ["Go", "gRPC", "ZooKeeper"],
        link: GH + "/Distributed-Systems-P1-MsgEngine",
        cover: "messaging.svg"
      },
      {
        title: "Wi-Fi Driver Fix (QCA6174)",
        year: "2026",
        type: "Personal project",
        desc: "Found why a Qualcomm Wi-Fi card kept dropping on enterprise networks in Linux and patched the ath10k driver. Reconnects went from 60–90 seconds to about 3–10.",
        tags: ["C", "Linux kernel", "Networking"],
        link: GH + "/ath10k-qca6174-key-install-fix",
        cover: "wifi-fix.svg"
      }
    ]
  }
];

/* Volunteering. Put photos in assets/photos/ with the file names below. */
const VOLUNTEERING = [
  {
    org: "AIESEC in SLIIT",
    tag: "Where it started",
    when: "",
    roles: [
      {
        title: "Incoming Global Talent (B2B) Team Member",
        time: "1 year",
        points: [
          "Built partnerships with companies willing to host international interns, presenting the exchange programme to decision-makers.",
          "Worked with the Talent Management team to match company opportunities with incoming exchange participants."
        ]
      },
      {
        title: "Vice President, Business Development",
        time: "4 months",
        points: [
          "Led sponsorship outreach to 200+ companies, including Perituza, Rootcode and WSO2.",
          "Helped the team raise nearly LKR 500,000 in sponsorship funding."
        ]
      }
    ],
    photos: ["aiesec-1.jpg", "aiesec-2.jpg"]
  },
  {
    org: "IEEE Student Branch of SLIIT",
    tag: "Next step",
    when: "2025",
    roles: [
      {
        title: "IEEE Day Finance Lead",
        time: "3 months",
        points: [
          "Secured a company sponsorship for IEEE Day 2025.",
          "Arranged guest speakers for the event."
        ]
      }
    ],
    photos: ["ieee-1.jpg"]
  },
  {
    org: "Computer Science Student Community (CSSC), SLIIT",
    tag: "Currently",
    when: "2026 — now",
    roles: [
      {
        title: "Treasurer, Executive Board",
        time: "2026 — 2027",
        points: [
          "Manage the community's finances, including event budgets, sponsorship funds and expenses.",
          "Prepare budget reports and keep clear records of income and spending."
        ]
      },
      {
        title: "Finance Lead, Mini Algothon 26",
        time: "2026",
        points: [
          "Led sponsorship and finance for the department's on-site coding competition with a LKR 150,000 budget.",
          "Secured TSA Media Group as title sponsor and brought in sponsors from several industries."
        ]
      }
    ],
    photos: ["cssc-1.jpg", "cssc-2.jpg", "cssc-3.jpg"]
  }
];

/* Certifications. Put images in assets/certs/ with the file names below. */
const CERTS = [
  { name: "Dean's List", issuer: "SLIIT", date: "Year 1", note: "Recognised for academic excellence in my first year of the B.Sc. (Hons) in Computer Science.", img: "deans-list.jpg" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "August 2026", note: "CLF-C02 — core AWS services, security, pricing and cloud architecture basics.", img: "aws-ccp.png" },
  { name: "Docker for Beginners", issuer: "KodeKloud", date: "July 2026", note: "Images, containers, networking, volumes and Docker Compose.", img: "docker.jpg" },
  { name: "Linux for Beginners", issuer: "KodeKloud", date: "June 2026", note: "The Linux command line, file system, permissions, services and package management.", img: "linux.jpg" }
];

const TOOLS = [
  ["Java", "Jv", "#e76f00", "#fff"], ["C", "C", "#3949ab", "#fff"], ["Go", "Go", "#00add8", "#06222b"], ["Python", "Py", "#ffd43b", "#2b3a67"],
  ["JavaScript", "JS", "#f7df1e", "#222"], ["C#", "C#", "#68217a", "#fff"], ["Spring Boot", "Sp", "#6db33f", "#0d2105"], ["React", "Re", "#20232a", "#61dafb"],
  [".NET 8", ".N", "#512bd4", "#fff"], ["Docker", "Dk", "#1d63ed", "#fff"], ["Kubernetes", "K8", "#326ce5", "#fff"], ["Terraform", "Tf", "#7b42bc", "#fff"],
  ["AWS", "AWS", "#232f3e", "#ff9900"], ["Azure", "Az", "#0078d4", "#fff"], ["GitHub Actions", "GA", "#24292f", "#fff"], ["Jenkins", "Jk", "#d33833", "#fff"],
  ["Kafka", "Kf", "#111", "#fff"], ["Nginx", "Nx", "#009639", "#fff"], ["Prometheus", "Pm", "#e6522c", "#fff"], ["Grafana", "Gf", "#f46800", "#fff"],
  ["PostgreSQL", "Pg", "#336791", "#fff"], ["Linux", "Lx", "#f1e8d8", "#111"]
];
