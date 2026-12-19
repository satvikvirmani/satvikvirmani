import About from "./components/home/About";
import Contact from "./components/home/Contact";
import DevxDemo from "./components/home/DevxDemo";
import Experience from "./components/home/Experience";
import FrameSkipDemo from "./components/home/FrameSkipDemo";
import HandCoded from "./components/home/HandCoded";
import HedgeDemo from "./components/home/HedgeDemo";
import Hero from "./components/home/Hero";
import Numbers from "./components/home/Numbers";
import ProjectChapter from "./components/home/ProjectChapter";
import SchedulerDemo from "./components/home/SchedulerDemo";
import ShelfDemo from "./components/home/ShelfDemo";
import WingyDemo from "./components/home/WingyDemo";
import Writing from "./components/home/Writing";
import { FEATURED } from "./data/site";
import { getPoems } from "./poems/utils";

const DEMOS: Record<string, React.ReactNode> = {
  s2s: <FrameSkipDemo />,
  hedge: <HedgeDemo />,
  sched: <SchedulerDemo />,
  wingy: <WingyDemo />,
  devx: <DevxDemo />,
  shelf: <ShelfDemo />,
};

export default function Home() {
  const poems = getPoems().map(({ slug, title, first, year, placeholder }) => ({ slug, title, first, year, placeholder }));
  return (
    <>
      <Hero />
      <About />
      {FEATURED.map((p, i) => (
        <ProjectChapter key={p.slug} p={p} demo={DEMOS[p.chapter]} next={FEATURED[i + 1]?.title ?? "the hand-coded era"} />
      ))}
      <HandCoded />
      <Numbers />
      <Writing poems={poems} />
      <Experience />
      <Contact />
    </>
  );
}
