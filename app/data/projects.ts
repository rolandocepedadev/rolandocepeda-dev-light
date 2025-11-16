export type Project = {
  title: string;
  icon: string;
  slug: string;
  category: string;
  keywords: string[];
  summary: string[];
  year: number;
  url: string | null;
  backgroundImageUrl: string;
  videoUrl: string;
  media: {
    type: "image" | "video";
    url: string;
  }[];
};
export const projects: Project[] = [
  {
    title: "CODER",
    year: 2025,
    category: "Defense",
    summary: [
      "Cyber Operator & Developer Ephemeral Ranges - A full-stack system enabling cyber operators to spin up on-demand cyber mission test environments in minutes instead of days. Integrates GitLab CI/CD, Terraform, Proxmox, and Azure into a single modern UI.",
    ],
    backgroundImageUrl: "/projects/coder/deployments.png",
    icon: "/projects/coder/coder-icon.png",
    url: "/projects/coder",
    slug: "coder",
    keywords: [
      "Next.js",
      "Tailwind CSS",
      "Terraform",
      "GitLab CI/CD",
      "Proxmox",
      "Azure",
    ],
    videoUrl: "/video/coder.mp4",
    media: [
      {
        type: "image",
        url: "/projects/coder/deployments.png",
      },
      {
        type: "image",
        url: "/projects/coder/destroying-deployments.png",
      },
      {
        type: "image",
        url: "/projects/coder/error-deployments.png",
      },
      {
        type: "image",
        url: "/projects/coder/landing-page-1.png",
      },
      {
        type: "image",
        url: "/projects/coder/landing-page-2.png",
      },
      {
        type: "image",
        url: "/projects/coder/landing-page-3.png",
      },
      {
        type: "image",
        url: "/projects/coder/landing-page-4.png",
      },
      {
        type: "image",
        url: "/projects/coder/login.png",
      },
    ],
  },
  {
    title: "rolandocepeda.dev",
    year: 2025,
    category: "Portfolio",
    summary: [
      "Personal portfolio website built with Next.js and modern design principles. Features responsive design, smooth animations, and optimized performance.",
    ],
    backgroundImageUrl: "/projects/portfolio.svg",
    icon: "/projects/rolandocepeda-dev/portfolio-icon.png",
    url: "/projects/portfolio",
    slug: "portfolio",
    keywords: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    videoUrl: "/video/portfolio-preview.mp4",
    media: [],
  },
  // {
  //   title: "CCAT",
  //   year: 2019,
  //   category: "Tools",
  //   summary: [
  //     "Comprehensive assessment tool for evaluating technical skills and competencies. Features automated testing and detailed analytics for talent evaluation.",
  //   ],
  //   backgroundImageUrl: "/projects/ccat.svg",
  //   icon: "/projects/ccat-icon.svg",
  //   url: "/projects/ccat",
  //   slug: "ccat",
  //   keywords: ["MetoerJS", "Openshift", "Jitsi"],
  //   videoUrl: "/video/ccat-preview.mp4",
  //   media: [],
  // },
  // {
  //   title: "ACEIOS",
  //   year: 2016,
  //   category: "Defense",
  //   summary: [
  //     "Healthcare management system streamlining patient care and administrative processes. Built with security and scalability in mind for healthcare providers.",
  //   ],
  //   backgroundImageUrl: "/projects/aceios.svg",
  //   icon: "/projects/aceios-icon.svg",
  //   url: "/projects/aceios",
  //   slug: "aceios",
  //   keywords: ["Angular", "Java", "OpenLayers", "Oracle"],
  //   videoUrl: "/video/aceios-preview.mp4",
  //   media: [],
  // },
  // {
  //   title: "Collide",
  //   year: 2019,
  //   category: "Tools",
  //   summary: [
  //     "Team collaboration platform enabling seamless project management and communication. Built with modern React patterns and real-time features for distributed teams.",
  //   ],
  //   backgroundImageUrl: "/projects/collide.svg",
  //   icon: "/projects/collide-icon.svg",
  //   url: "/projects/collide",
  //   slug: "collide",
  //   keywords: ["Angular", "Node.js", "Mongo", "Socket.io"],
  //   videoUrl: "/video/collide-preview.mp4",
  //   media: [],
  // },
];
