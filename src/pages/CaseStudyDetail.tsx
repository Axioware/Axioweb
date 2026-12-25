import { useParams } from "react-router-dom";
import CaseStudyTemplate from "@/components/case-studies/CaseStudyTemplate";
import { featuredCaseStudies } from "@/data/caseStudies";
import NotFound from "@/pages/NotFound";

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const study = featuredCaseStudies.find((item) => item.slug === slug || (slug && item.aliases?.includes(slug)));

  if (!study) return <NotFound />;

  const related = featuredCaseStudies.filter((item) => item !== study && study.relatedSlugs?.includes(item.slug));
  return <CaseStudyTemplate study={study} related={related} />;
}
