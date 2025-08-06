import { BookOpen, TrendingUp, Lightbulb, Target } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const blogData = [
  {
    icon: TrendingUp,
    title: "Performance Analytics",
    description:
      "Learn advanced techniques for measuring campaign ROI, attribution modeling, and predictive analytics to maximize your advertising investments.",
    gradient: "from-green-400/20 to-emerald-500/20",
    borderColor: "border-green-400/30",
    iconColor: "text-green-400",
    tagColor: "text-green-300/90",
    tag: "Analytics & Insights",
  },
  {
    icon: Target,
    title: "AI Targeting Strategies",
    description:
      "Master the art of AI-powered audience segmentation, lookalike modeling, and behavioral targeting to reach your ideal customers with precision.",
    gradient: "from-blue-400/20 to-cyan-500/20",
    borderColor: "border-blue-400/30",
    iconColor: "text-blue-400",
    tagColor: "text-blue-300/90",
    tag: "Targeting & Optimization",
  },
  {
    icon: Lightbulb,
    title: "Creative Innovation",
    description:
      "Discover cutting-edge creative automation techniques, dynamic content generation, and A/B testing strategies that drive engagement and conversions.",
    gradient: "from-amber-400/20 to-orange-500/20",
    borderColor: "border-amber-400/30",
    iconColor: "text-amber-400",
    tagColor: "text-amber-300/90",
    tag: "Creative & Content",
  },
];

const BlogSection = () => {
  return (
    <section id="resources" className="mx-auto mt-40 max-w-6xl px-6">
      <div className="text-center mb-12">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="text-blue-400" size={24} />
            <span className="text-sm uppercase tracking-wide font-sans">
              Resources
            </span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="text-3xl lg:text-4xl tracking-tight mb-4">
            Master AI-Powered <span className="font-mono">Advertising</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From advanced targeting strategies to creative automation, discover
            the insights and techniques that leading brands use to scale their
            advertising success with AI.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {blogData.map((item, index) => (
          <Reveal key={index}>
            <div className="glass border-2 shadow-md rounded-2xl p-6  transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center border`}
                >
                  <item.icon className={item.iconColor} size={20} />
                </div>
                <h3 className="text-xl font-medium">{item.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed font-sans">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
