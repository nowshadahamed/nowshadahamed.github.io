/* =========================================================
   BLOG POST LIST
   To add a new post:
   1. Copy blog/_template.html → blog/my-new-post.html and write it
   2. Add an entry below (slug = file name without .html)
   The home page shows the 3 newest; blog/index.html shows all.
   ========================================================= */
window.BLOG_POSTS = [
  {
    slug: "why-vlms-should-know-what-they-dont-know",
    title: "Why Vision-Language Models Should Know What They Don't Know",
    date: "2026-12-01",
    readTime: "6 min read",
    summary: "Accuracy alone is not enough. A short introduction to confidence calibration, and why a model's sense of its own skills matters for safe deployment.",
    tags: ["VLMs", "Calibration", "AI Safety"]
  },
  {
    slug: "explainable-ai-in-medical-imaging",
    title: "Explainable AI in Medical Imaging: What Clinicians Actually Need",
    date: "2026-11-15",
    readTime: "5 min read",
    summary: "Saliency maps look convincing, but do they help a doctor catch a model's mistake? Notes on what explainability should mean in the clinic.",
    tags: ["XAI", "Medical Imaging", "Trust"]
  },
  {
    slug: "from-it-support-to-ai-research",
    title: "From IT Support to AI Research: Notes on a Non-Linear Path",
    date: "2026-10-20",
    readTime: "4 min read",
    summary: "What seven years of keeping real systems running taught me about doing research on systems that must work in the real world.",
    tags: ["Career", "Research", "Reflections"]
  }
];
