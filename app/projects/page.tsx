import { getProjectPosts } from "@/app/projects/utils";
import { PROJECT_META } from "@/app/data/site";
import ProjectIndex, { type Row } from "@/app/components/ProjectIndex";

export const metadata = {
  title: "Projects | Satvik Virmani",
  description: "Everything I have built, from hand-coded Python modules to frame-interpolation research.",
};

export default function Page() {
  const rows: Row[] = getProjectPosts()
    .map((p) => {
      const meta = PROJECT_META[p.slug];
      return {
        slug: p.slug,
        title: p.metadata.title,
        subtitle: p.metadata.subtitle,
        year: (p.metadata.publishedAt ?? "").slice(0, 4),
        image: p.metadata.image,
        color: meta?.color ?? "#0A0A0A",
        fg: meta?.fg ?? "#F2EDE4",
        tag: meta?.tag ?? "Archive",
        group: meta?.group ?? "archive",
        order: meta?.order ?? 99,
        date: p.metadata.publishedAt ?? "",
      };
    })
    .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date));
  return (
    <section data-chapter="page" className="chapter page">
      <header className="chapter__head">
        <span className="mono">INDEX · {rows.length} PROJECTS</span>
        <h1 className="display h-xl">All the things.</h1>
      </header>
      <ProjectIndex rows={rows} />
    </section>
  );
}
