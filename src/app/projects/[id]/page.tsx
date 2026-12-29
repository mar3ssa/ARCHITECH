import { Suspense } from "react";
import { ProjectFolder } from "@/components/files/project-folder";
import { getProject, projects } from "@/lib/model/projects";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { id } = await params;
  return <ProjectFolder project={getProject(id)} />;
}

export default function ProjectPage(props: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <div className="p-8 font-mono text-sm text-umber-muted">
          Loading project...
        </div>
      }
    >
      <ProjectContent {...props} />
    </Suspense>
  );
}
