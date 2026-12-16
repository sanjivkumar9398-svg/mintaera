import { Hero, Stats, Clients, Challenges, Services } from "@/components/SectionsTop";
import { faqs } from "@/content/site";
import { faqSchema } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { Evolution, Testimonials, Process, Why, Engagement } from "@/components/SectionsMid";
import { Industries, HomeFaq, Contact } from "@/components/SectionsBottom";

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Hero />
      <Stats />
      <Clients />
      <Challenges />
      <Services />
      <Evolution />
      <Process />
      <Engagement />
      <Why />
      <Testimonials />
      <Industries />
      <HomeFaq />
      <Contact />
    </>
  );
}
