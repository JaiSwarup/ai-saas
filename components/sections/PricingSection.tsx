"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import PricingCard from "@/components/ui/PricingCard";
import { Calculator, X, TrendingUp, Target, CheckCircle } from "lucide-react";

const pricingData = [
  {
    title: "Starter",
    description: "Perfect for small businesses",
    price: "$99",
    period: "/mo",
    features: [
      "Up to 5 campaigns",
      "Basic AI insights",
      "Standard support",
      "Campaign analytics",
      "Brand guidelines",
    ],
    buttonText: "Start Free Trial",
    buttonHref: "#cta",
    isPopular: false,
  },
  {
    title: "Professional",
    description: "For growing marketing teams",
    price: "$299",
    period: "/mo",
    features: [
      "Unlimited campaigns",
      "Advanced AI targeting",
      "Creative automation",
      "Priority support",
      "Advanced analytics",
      "A/B testing suite",
    ],
    buttonText: "Get Started",
    buttonHref: "#cta",
    isPopular: true,
  },
  {
    title: "Enterprise",
    description: "For large organizations",
    price: "$799",
    period: "/mo",
    features: [
      "Everything in Professional",
      "Custom AI models",
      "White-label solution",
      "Dedicated success manager",
      "API access",
      "Custom integrations",
    ],
    buttonText: "Contact Sales",
    buttonHref: "#cta",
    isPopular: false,
  },
];

const PricingSection = () => {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [formData, setFormData] = useState({
    campaigns: 5,
    monthlyBudget: 10000,
    team_size: 1,
    platforms: 1,
    automation_level: "basic",
  });

  const calculatePricing = () => {
    let basePrice = 99;
    let recommendedPlan = "Starter";

    // Campaign-based pricing
    if (formData.campaigns > 5) {
      basePrice = 299;
      recommendedPlan = "Professional";
    }
    if (formData.campaigns > 20) {
      basePrice = 799;
      recommendedPlan = "Enterprise";
    }

    // Budget-based adjustments
    if (formData.monthlyBudget > 50000) {
      basePrice = Math.max(basePrice, 799);
      recommendedPlan = "Enterprise";
    } else if (formData.monthlyBudget > 15000) {
      basePrice = Math.max(basePrice, 299);
      recommendedPlan = "Professional";
    }

    // Team size adjustments
    if (formData.team_size > 5) {
      basePrice = Math.max(basePrice, 299);
      recommendedPlan = "Professional";
    }
    if (formData.team_size > 15) {
      basePrice = Math.max(basePrice, 799);
      recommendedPlan = "Enterprise";
    }

    // Calculate potential savings
    const currentAdSpend = formData.monthlyBudget;
    const potentialSavings = Math.round(currentAdSpend * 0.15); // 15% efficiency gain
    const roi = Math.round((potentialSavings / basePrice) * 100);

    return {
      price: basePrice,
      plan: recommendedPlan,
      savings: potentialSavings,
      roi: roi,
    };
  };

  const results = calculatePricing();

  return (
    <section id="pricing" className="mx-auto mt-40 max-w-6xl px-6">
      <Reveal>
        <h2 className="text-center text-3xl tracking-tight md:text-4xl">
          Choose Your <span className="font-mono"> AI Advantage</span>
        </h2>
      </Reveal>
      <Reveal>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Scale your advertising success with flexible plans designed for
          businesses of all sizes. Start your free trial today.
        </p>
      </Reveal>

      {/* Calculator CTA */}
      <Reveal>
        <div className="mt-8 text-center">
          <button
            onClick={() => setIsCalculatorOpen(true)}
            className="inline-flex items-center gap-2 glass border px-6 py-3 rounded-md transition-all duration-300 hover:glass-dark"
          >
            <Calculator size={18} />
            Calculate Your Custom Price
          </button>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {pricingData.map((plan, index) => (
          <Reveal key={index}>
            <PricingCard {...plan} />
          </Reveal>
        ))}
      </div>

      {/* Pricing Calculator Modal */}
      {isCalculatorOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="relative bg-background w-full max-w-5xl mx-4 max-h-[90vh] overflow-hidden glass rounded-xl border  shadow-glow">
            {/* Header */}
            <div className="border-b p-6">
              <button
                onClick={() => setIsCalculatorOpen(false)}
                className="absolute top-6 right-6 text-muted-foreground rounded-xl p-2 transition-all duration-200"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400/20 to-cyan-500/20 border border-blue-400/30 rounded-2xl flex items-center justify-center">
                  <Calculator className="text-blue-400" size={24} />
                </div>
                <h2 className="text-2xl lg:text-3xl tracking-tight font-medium">
                  Find Your Perfect Plan
                </h2>
              </div>
            </div>

            {/* Content */}
            <div className="max-h-[70vh] overflow-y-auto p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Calculator Form */}
                <div>
                  <h3 className="text-lg font-medium mb-6 flex items-center gap-2">
                    <Target className="text-blue-400" size={20} />
                    Tell us about your needs
                  </h3>

                  <div className="space-y-6">
                    {/* Number of Campaigns */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Number of Campaigns
                      </label>
                      <div className="px-2 py-4">
                        <input
                          type="range"
                          min="1"
                          max="50"
                          value={formData.campaigns}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              campaigns: parseInt(e.target.value),
                            })
                          }
                          className="w-full h-2 bg-accent rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground mt-2">
                          <span>1</span>
                          <span className=" font-medium">
                            {formData.campaigns} campaigns
                          </span>
                          <span>50+</span>
                        </div>
                      </div>
                    </div>

                    {/* Monthly Budget */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Monthly Ad Budget
                      </label>
                      <div className="px-2 py-4">
                        <input
                          type="range"
                          min="1000"
                          max="100000"
                          step="1000"
                          value={formData.monthlyBudget}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              monthlyBudget: parseInt(e.target.value),
                            })
                          }
                          className="w-full h-2 bg-accent rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground mt-2">
                          <span>$1K</span>
                          <span className="font-medium">
                            ${(formData.monthlyBudget / 1000).toFixed(0)}K
                          </span>
                          <span>$100K+</span>
                        </div>
                      </div>
                    </div>

                    {/* Team Size */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Team Size
                      </label>
                      <div className="px-2 py-4">
                        <input
                          type="range"
                          min="1"
                          max="25"
                          value={formData.team_size}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              team_size: parseInt(e.target.value),
                            })
                          }
                          className="w-full h-2 bg-accent rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground mt-2">
                          <span>1</span>
                          <span className="font-medium">
                            {formData.team_size} people
                          </span>
                          <span>25+</span>
                        </div>
                      </div>
                    </div>

                    {/* Platforms */}
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Advertising Platforms
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[1, 2, 3, 4].map((num) => (
                          <button
                            key={num}
                            onClick={() =>
                              setFormData({ ...formData, platforms: num })
                            }
                            className={`glass border rounded-xl p-3 text-sm transition-all duration-200 ${
                              formData.platforms === num
                                ? "border-blue-400/50 bg-blue-400/10 text-blue-400"
                                : " hover text-m"
                            }`}
                          >
                            {num === 1
                              ? "1 Platform"
                              : num === 4
                              ? "4+ Platforms"
                              : `${num} Platforms`}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-lg font-medium mb-6 flex items-center gap-2">
                    <TrendingUp className="text-green-400" size={20} />
                    Your Recommended Plan
                  </h3>

                  <div className="glass  border rounded-2xl p-6 mb-6">
                    <div className="text-center mb-6">
                      <div className="text-3xl font-medium mb-2">
                        ${results.price}
                        <span className="text-lg text-muted-foreground">
                          /mo
                        </span>
                      </div>
                      <div className="text-lg font-medium text-blue-400">
                        {results.plan}
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Perfect for your current needs
                      </p>
                    </div>

                    {/* Savings Breakdown */}
                    <div className="space-y-4">
                      <div className="px-2 py-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">
                            Potential Monthly Savings
                          </span>
                          <span className="text-lg font-medium text-green-400">
                            ${results.savings.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            Return on Investment
                          </span>
                          <span className="text-lg font-medium">
                            {results.roi}%
                          </span>
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">
                          What&apos;s Included:
                        </h4>
                        {[
                          "AI-powered campaign optimization",
                          "Real-time performance monitoring",
                          "Advanced audience targeting",
                          "Automated bid management",
                        ].map((benefit, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle className="text-green-400" size={14} />
                            <span className="text-xs text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="space-y-3">
                    <button className="w-full bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                      Start Free Trial
                    </button>
                    <button
                      onClick={() => setIsCalculatorOpen(false)}
                      className="w-full glass border px-6 py-3 rounded-xl font-medium transition-all duration-300"
                    >
                      View All Plans
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PricingSection;
