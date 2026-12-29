export type Project = {
  id: string;
  title: string;
  studio: string;
  date: string;
  dimensions: string;
  image: string;
  imageAlt: string;
  size: string;
  fileSummary: string[];
  filters: string[];
  searchTerms: string;
};

export const projects: Project[] = [
  {
    id: "m-arch-thesis-pavilion",
    title: "M.Arch Thesis Pavilion",
    studio: "UNILAG Studio",
    date: "26 Dec 2026",
    dimensions: "24,000 × 16,500 mm",
    image: "/projects/thesis-pavilion.png",
    imageAlt: "M.Arch Thesis Pavilion sunlit laterite atrium",
    size: "38.2 MB",
    fileSummary: ["4 PDF", "2 SKP", "1 IFC"],
    filters: ["all", "ifc", "2d"],
    searchTerms: "m.arch thesis pavilion unilag pdf skp ifc",
  },
  {
    id: "year-4-housing-block",
    title: "Year 4 Housing Block",
    studio: "ABU Zaria",
    date: "24 Dec 2026",
    dimensions: "32,000 × 18,000 mm",
    image: "/projects/year-4-housing.png",
    imageAlt: "Year 4 Housing Block terracotta breeze block facade",
    size: "46.8 MB",
    fileSummary: ["3 PDF", "1 RVT", "1 IFC"],
    filters: ["all", "ifc", "2d"],
    searchTerms: "year 4 housing block abu zaria pdf rvt ifc",
  },
  {
    id: "lekki-courtyard-house",
    title: "Lekki Courtyard House",
    studio: "Studio Elective",
    date: "21 Dec 2026",
    dimensions: "18,500 × 14,200 mm",
    image: "/projects/lekki-courtyard.png",
    imageAlt: "Lekki Courtyard House rammed earth and timber courtyard",
    size: "28.4 MB",
    fileSummary: ["2 PDF", "2 SKP"],
    filters: ["all", "2d"],
    searchTerms: "lekki courtyard house studio elective pdf skp",
  },
];

export function getProject(id: string) {
  return projects.find((project) => project.id === id) ?? projects[0];
}
