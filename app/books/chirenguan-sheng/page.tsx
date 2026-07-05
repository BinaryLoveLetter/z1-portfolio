import CreationDetailPage, {
  generateMetadata as generateCreationMetadata,
} from "@/app/creations/[slug]/page";

function getParams() {
  return Promise.resolve({ slug: "chirenguan-sheng" });
}

export function generateMetadata() {
  return generateCreationMetadata({ params: getParams() });
}

export default function ChirenguanShengBookAliasPage() {
  return CreationDetailPage({ params: getParams() });
}
