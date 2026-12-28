import { IfcViewer } from "@/components/viewer/ifc-viewer";

export function generateStaticParams() {
  return [{ fileId: "atrium-structural-model" }];
}

export default function ViewerPage() {
  return <IfcViewer />;
}
