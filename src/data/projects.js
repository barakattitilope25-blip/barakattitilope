// This file contains all project data
// Add brand names and titles as you identify them from each video

export const projects = [
  // MOTION GRAPHICS
  {
    id: "identifine",
    title: "Identifine - Motion Graphics",
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/Identifine.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: true
  },
  {
    id: "mograph",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/Mo_graph.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: false
  },
  {
    id: "soft-bodyy",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/Soft_Bodyy.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: false
  },
  {
    id: "softbody-2",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/Softbody_2.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: false
  },
  {
    id: "test-render",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/Test_Render.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: false
  },
  {
    id: "vid-20251017",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/VID-20251017-WA0000.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: false
  },
  {
    id: "vid-20250527",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/VID-20250527-WA0000.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: false
  },
  {
    id: "vid-20250502",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/VID-20250502-WA0000.mp4",
    videoType: "local",
    tools: ["After Effects", "Cinema 4D"],
    featured: false
  },
  {
    id: "render-20261019",
    title: "", // Add brand name when identified
    category: "Motion Graphics",
    poster: null,
    videoUrl: "/projects/2026-10-19-154847463.mp4",
    videoType: "local",
    tools: ["After Effects"],
    featured: false
  },
  
  // EXPLAINER VIDEOS
  {
    id: "id-card",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/Your_ID_Card_3.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  {
    id: "business-cards3",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/Business_Cards3.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  {
    id: "business-card",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/Business_Card.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  {
    id: "vid-20260805",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/VID-20260805-WA0002.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  {
    id: "vid-20260316",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/VID-20260316-WA0008.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  {
    id: "vid-20250728",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/VID-20250728-WA0003.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  {
    id: "explainer-20260225",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/2026-02-25-112331867.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  {
    id: "explainer-20260422",
    title: "", // Add brand name when identified
    category: "Explainer Video",
    poster: null,
    videoUrl: "/projects/2026-04-22-160349430.mp4",
    videoType: "local",
    tools: ["After Effects", "Premiere Pro"],
    featured: false
  },
  
  // AI-ASSISTED VIDEO / ADVERTISING
  {
    id: "ai-ad-20260630",
    title: "", // Add brand name when identified
    category: "AI-Assisted Video / Advertising",
    poster: null,
    videoUrl: "/projects/lv_0_20260630200106.mp4",
    videoType: "local",
    tools: ["Kling AI", "After Effects"],
    featured: false
  }
];

// Get the featured project for hero section
export const getFeaturedProject = () => {
  return projects.find(project => project.featured) || projects[0];
};

// Get projects by category
export const getProjectsByCategory = (category) => {
  return projects.filter(project => project.category === category);
};
