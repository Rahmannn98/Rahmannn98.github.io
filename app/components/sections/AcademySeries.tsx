import { academyPartOne, academyPartTwo } from "@/app/data/album";
import DetailGallery from "@/app/projects/[slug]/DetailGallery";

export default function AcademySeries() {
  return (
    <>
      <DetailGallery layout="carousel" images={academyPartOne} caption="My journey at Apple Developer Academy · Part 1" />
      <DetailGallery layout="carousel" images={academyPartTwo} caption="My journey at Apple Developer Academy · Part 2" />
    </>
  );
}
