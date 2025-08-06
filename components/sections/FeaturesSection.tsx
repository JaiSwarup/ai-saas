import { Brain, Target, TrendingUp, BarChart3 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const featuresData = [
  {
    icon: Brain,
    title: "AI Brand Intelligence",
    description:
      "Advanced machine learning algorithms analyze your brand voice, audience preferences, and market trends to generate optimized content strategies.",
  },
  {
    icon: Target,
    title: "Smart Audience Targeting",
    description:
      "Leverage AI-driven audience segmentation and behavioral analysis to reach the right customers with precision targeting and personalized messaging.",
  },
  {
    icon: TrendingUp,
    title: "Performance Optimization",
    description:
      "Real-time campaign monitoring with AI-powered recommendations for bid optimization, creative testing, and budget allocation across all channels.",
  },
  // {
  //   icon: Zap,
  //   title: "Automated Creative Generation",
  //   description:
  //     "Generate compelling ad creatives, copy variations, and visual assets at scale using our proprietary AI models trained on high-performing campaigns.",
  // },
  {
    icon: BarChart3,
    title: "Advanced Analytics Dashboard",
    description:
      "Comprehensive reporting with predictive insights, attribution modeling, and ROI forecasting to make data-driven decisions that drive growth.",
  },
  // {
  //   icon: Palette,
  //   title: "Brand Consistency Engine",
  //   description:
  //     "Maintain perfect brand alignment across all touchpoints with AI-powered brand guidelines enforcement and automated asset compliance checking.",
  // },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="mx-auto mt-40 max-w-6xl px-6">
      <Reveal>
        <h2 className="text-center text-3xl md:text-4xl">
          Intelligent <span className="font-mono">Advertising</span> Solutions
        </h2>
      </Reveal>
      <Reveal>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground ">
          Harness the power of artificial intelligence to transform your
          advertising strategy, optimize campaigns, and drive exceptional ROI
          across all channels.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {featuresData.map((feature, index) => (
          <Reveal key={index}>
            <div className="glass rounded-xl group transition-colors">
              <div className="border-b-2 p-16  flex items-center justify-center">
                <div className="grid overflow-hidden relative">
                  <feature.icon
                    style={{ gridArea: "1/1" }}
                    className="inline-flex -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out size-32 p-4 items-center justify-center rounded-lg"
                  />
                  <feature.icon
                    style={{ gridArea: "1/1" }}
                    className="inline-flex group-hover:translate-y-full transition-transform duration-300 ease-out size-32 p-4 items-center justify-center rounded-lg"
                  />
                </div>
              </div>
              <h3 className="text-lg pt-4 px-4 font-semibold ">
                {feature.title}
              </h3>
              <p className="mt-2 pb-4 px-4 text-sm text-muted-foreground ">
                {feature.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
