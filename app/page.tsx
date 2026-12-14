import { Article } from "@/components/article";
import { pages } from "@/lib/docs";

export const metadata = { title: "Introduction", description: pages[0].summary };

export default function Home() {
  return <Article page={pages[0]} />;
}
