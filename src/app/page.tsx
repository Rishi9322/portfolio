import { Keynote, type KeynoteData } from "@/components/Keynote";
import { ScrollDial } from "@/components/HomeScenes";
import { getWork } from "@/lib/content";
import { allProjects } from "@/lib/projects";
import { site } from "@/lib/site";

/* The home page is a product launch for one person: a scroll-driven keynote. */
export default function Home() {
  const work = getWork();
  const live = allProjects.filter((p) => p.live).length;
  const stack = [...new Set(work.flatMap((w) => w.frontmatter.tags ?? []))].slice(0, 8);

  const data: KeynoteData = {
    steps: [
      {
        n: "01",
        title: "Design",
        body: "Every project starts as a poster. If the idea won’t fit on one, it isn’t ready for code.",
        image: "/projects/sentinel-ifm.webp",
        alt: "The Sentinel IFM homepage: We run the site. You run the business.",
      },
      {
        n: "02",
        title: "Intelligence",
        body: "Models trained, evaluated and put behind a real interface: tooth segmentation in X-rays, sentiment in Indian market news.",
        image: "/projects/sentimentai.webp",
        alt: "The SentimentAI dashboard showing the fine-tuned FinBERT model.",
      },
      {
        n: "03",
        title: "Full-stack",
        body: "Auth, data and a deploy pipeline behind every screen, like twelve ratio calculators for credit teams.",
        image: "/projects/finratio-cma.webp",
        alt: "The FinRatio landing page: lender-ready credit analysis in minutes.",
      },
      {
        n: "04",
        title: "Live",
        body: "Everything here has a URL, not a slide. A daily-wage slip for Gujarat is one tap away.",
        image: "/projects/net-take-home.webp",
        alt: "A daily-wage slip for Gujarat with PF, ESIC and professional tax.",
      },
    ],
    stage: [
      { image: "/projects/dentseg.webp", alt: "Validation Dice curves for the DentSeg models." },
      { image: "/projects/sentimentai.webp", alt: "The SentimentAI dashboard." },
      { image: "/projects/finratio.webp", alt: "The FinRatio landing page." },
      { image: "/projects/expensetrack.webp", alt: "The ExpenseTrack landing page." },
    ],
    fold: {
      href: "/projects",
      title: "Sentinel IFM Website",
      image: "/projects/sentinel-ifm.webp",
      alt: "The Sentinel IFM homepage, unfolded flat.",
    },
    specs: [
      { label: "Public projects", value: allProjects.length },
      { label: "Live on the web", value: live },
      { label: "Full case studies", value: work.length },
      { label: "Newest build", value: "Dec 2026" },
    ],
    stack,
    gauge: { value: live, total: allProjects.length },
    contact: { email: site.email, github: site.social.github, linkedin: site.social.linkedin },
    count: allProjects.length,
  };

  return (
    <>
      <ScrollDial />
      <Keynote data={data} />
    </>
  );
}
