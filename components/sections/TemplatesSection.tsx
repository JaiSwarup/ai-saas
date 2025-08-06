import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import TemplateCard from "@/components/ui/TemplateCard";

const templatesData = [
  {
    title: "E-commerce Campaign",
    description:
      "AI-optimized product ads with dynamic pricing and inventory integration for maximum sales conversion.",
    imageUrl:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/737adeef-7802-4581-a30c-fe2a0ab34814_800w.jpg",
  },
  {
    title: "B2B Lead Generation",
    description:
      "Smart targeting and professional creatives designed to capture high-quality leads and accelerate your sales funnel.",
    imageUrl:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/72c0a942-8db1-4109-b875-9ccb3cee3299_800w.jpg",
  },
  {
    title: "Brand Awareness",
    description:
      "Multi-channel campaigns with consistent messaging and visual identity to build brand recognition and recall.",
    imageUrl:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7cc19619-6de8-426b-8cd9-87ec88b7df2a_800w.jpg",
  },
];

const TemplatesSection = () => {
  return (
    <section id="templates" className="mx-auto mt-40 max-w-6xl px-6">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl tracking-tight md:text-4xl">
              Pre-built <span className="font-mono"> Campaign</span> Solutions
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground ">
              Launch proven campaign templates optimized by AI for your
              industry. Customize targeting, creative, and messaging in minutes.
            </p>
          </div>
          <Link
            href="#"
            className="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-gray-200 transition-colors "
          >
            View All Solutions
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {templatesData.map((template, index) => (
          <Reveal key={index}>
            <TemplateCard {...template} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default TemplatesSection;
