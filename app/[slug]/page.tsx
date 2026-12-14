import { notFound } from "next/navigation";
import { Article } from "@/components/article";
import { pages } from "@/lib/docs";

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.slice(1).map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getPage({ params }: Props) {
  const { slug } = await params;
  return pages.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const page = await getPage(props);
  return { title: page.title, description: page.summary };
}

export default async function Page(props: Props) {
  return <Article page={await getPage(props)} />;
}
