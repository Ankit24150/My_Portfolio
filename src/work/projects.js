import oracledatascience from "../assets/oracledatascience.jpg";

export const PROJECTS = [
  {
    title: "👗 DrapeAI ",
    headline:
      " Real-Time AI Virtual Try-On (VTON) Platform for Fashion E-Commerce",
    description:
      "DrapeAI is an ultra-fast, AI-driven virtual fitting and cloth-to-body deformation platform designed to eliminate fit uncertainty in fashion e-commerce. By combining deep visual pose estimation, high-precision garment segmentation, and cloth warping pipelines, DrapeAI delivers realistic virtual try-on previews in sub-second latency (<50ms).",
    features: [
      "Real-Time Geometric Engine.",
      "Neural VTON Model Training Pipeline.",
      "Human Parsing & Garment Agnostic Representation.",
      "Cloth Warping Module (Geometric Matching Network - GMN)",
      "Pose Estimation Module (OpenPose)",  
      "High-Precision Garment Segmentation (DeepLabV3+)",
      "AI-Powered Virtual Try-On (VTON) Platform",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TensorFlow", "PyTorch"],
    images: [oracledatascience, oracledatascience],
    link: "#",
    gradient: ["#ff2fa0", "#ffb3e0"],
  },
  {
    title: "Nextdemy",
    headline:
      "A monorepo-powered learning platform with real payments, real auth, real content",
    description:
      "A full-stack learning platform built as a Turborepo monorepo — course authoring, video delivery, and Stripe-powered checkout, all sharing one type-safe API layer end to end.",
    features: [
      "Turborepo monorepo sharing types across the web app, admin dashboard, and API.",
      "Stripe Checkout + webhooks handling enrollments, refunds, and instructor payouts.",
      "Role-based auth for students, instructors, and admins with granular route guards.",
      "Video streaming pipeline with adaptive bitrate and resume-from-last-position.",
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "Express.js", "MongoDB"],
    images: [oracledatascience, oracledatascience],
    link: "#",
    gradient: ["#3b5bfd", "#8fb3ff"],
  },
  {
    title: "VentureDen",
    headline:
      "Where founders pitch ideas, get instant AI feedback, and get discovered by investors",
    description:
      "A pitch platform that pairs founders with instant AI-driven feedback on their decks, then surfaces the strongest ideas to a network of investors browsing by stage and sector.",
    features: [
      "AI feedback engine scoring pitch clarity, market size framing, and traction signals.",
      "Sanity CMS-backed investor directory with saved searches and match alerts.",
      "Animated deck viewer with slide-by-slide commenting for investor Q&A.",
      "Turborepo build pipeline shared between the public site and founder dashboard.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Sanity CMS", "Tailwind CSS", "Turborepo"],
    images: [oracledatascience, oracledatascience],
    link: "#",
    gradient: ["#22d3ee", "#a5f3fc"],
  },
];
