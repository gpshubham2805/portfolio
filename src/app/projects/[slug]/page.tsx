
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectItems } from "@/data/portfolio";

function createSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return projectItems
    .filter(
      (project) =>
        project.status === "completed" &&
        project.gallery &&
        project.gallery.length > 0
    )
    .map((project) => ({
      slug: createSlug(project.name),
    }));
}

type ProjectGalleryPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectGalleryPage({
  params,
}: ProjectGalleryPageProps) {
  const { slug } = await params;

  const project = projectItems.find(
    (item) =>
      item.status === "completed" &&
      createSlug(item.name) === slug
  );

  if (!project || !project.gallery?.length) {
    notFound();
  }

  return (
    <main className="min-h-screen px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-75"
        >
          ← Back to Projects
        </Link>

        <div className="mt-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Project Gallery
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.gallery.map((image, index) => (
            <div
              key={image}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={image}
                  alt={`${project.name} screenshot ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="px-4 py-3">
                <p className="text-sm font-medium text-card-foreground">
                  {project.name} — Screenshot {index + 1}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <Link
            href="/#projects"
            className="text-sm font-semibold text-primary hover:underline"
          >
            ← Return to all projects
          </Link>
        </div>
      </div>
    </main>
  );
}
