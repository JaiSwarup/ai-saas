import Image from "next/image";

interface TemplateCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
}

const TemplateCard = ({
  title,
  description,
  imageUrl,
  imageAlt = "template",
}: TemplateCardProps) => {
  return (
    <article className="group overflow-hidden rounded-2xl glass transition-colors">
      <Image
        className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        src={imageUrl}
        alt={imageAlt}
        width={800}
        height={600}
      />
      <div className="p-6">
        <h3 className="text-lg font-semibold ">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground ">{description}</p>
      </div>
    </article>
  );
};

export default TemplateCard;
