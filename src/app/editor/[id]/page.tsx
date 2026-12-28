import { DrawingEditor } from "@/components/editor/drawing-editor";
import { projects } from "@/lib/model/projects";

export function generateStaticParams() {
  return [
    { id: "ground-floor-plan-rev-3" },
    { id: "unit-layout-block-b" },
    ...projects.map((project) => ({ id: project.id })),
  ];
}

export default function EditorPage() {
  return <DrawingEditor />;
}
