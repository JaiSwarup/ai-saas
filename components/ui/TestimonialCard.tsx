"use client";
import { Star } from "lucide-react";
import Image from "next/image";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
  isDraggable?: boolean;
}

const TestimonialCard = ({
  quote,
  author,
  role,
  avatar,
  rating,
  isDraggable = false,
}: TestimonialCardProps) => {
  return (
    <div className="w-full h-full">
      <div className="mb-8">
        <div className="flex gap-1 mb-6">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
          ))}
        </div>

        <p className="text-lg leading-relaxed mb-6">&quot;{quote}&quot;</p>
      </div>

      <div className="flex items-center gap-4">
        <Image
          src={avatar}
          alt={author}
          width={56}
          height={56}
          className="h-14 w-14 rounded-full border-2"
        />
        <div>
          <p className="font-semibold">{author}</p>
          <p className="">{role}</p>
        </div>
      </div>

      {isDraggable && (
        <div className="absolute top-4 right-4 text-white/40 text-sm">
          Drag to see next
        </div>
      )}
    </div>
  );
};

export default TestimonialCard;
