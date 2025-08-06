"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import {
  Link2,
  Brain,
  TrendingUp,
  CheckCircle,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const stepsData = [
  {
    number: "1",
    title: "Connect Your Accounts",
    description:
      "Integrate your advertising platforms and data sources in one click.",
    icon: Link2,
    gradient: "from-blue-400/20 to-cyan-500/20",
    borderColor: "border-blue-400/30",
    iconColor: "text-blue-400",
    features: [
      "One-click platform integration",
      "Secure API connections",
      "Real-time data sync",
    ],
    stats: { value: "5min", label: "Setup Time" },
  },
  {
    number: "2",
    title: "AI Analyzes & Optimizes",
    description:
      "Our AI studies your audience and creates high-performing campaigns.",
    icon: Brain,
    gradient: "from-purple-400/20 to-pink-500/20",
    borderColor: "border-purple-400/30",
    iconColor: "text-purple-400",
    features: [
      "Advanced audience analysis",
      "Predictive campaign modeling",
      "Automated bid optimization",
    ],
    stats: { value: "98%", label: "Accuracy Rate" },
  },
  {
    number: "3",
    title: "Scale & Monitor",
    description:
      "Watch your campaigns optimize in real-time while you focus on strategy.",
    icon: TrendingUp,
    gradient: "from-green-400/20 to-emerald-500/20",
    borderColor: "border-green-400/30",
    iconColor: "text-green-400",
    features: [
      "Real-time performance tracking",
      "Automated scaling decisions",
      "Strategic insights dashboard",
    ],
    stats: { value: "<200ms", label: "Response Time" },
  },
];

const HowItWorksSection = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % stepsData.length);
  };

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + stepsData.length) % stepsData.length);
  };

  const goToStep = (index: number) => {
    setCurrentStep(index);
  };

  return (
    <section id="demo" className="mx-auto mt-40 max-w-6xl px-6">
      <div className="text-center mb-12">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="text-blue-400" size={24} />
            <span className="text-sm uppercase tracking-wide font-sans">
              How It Works
            </span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="text-3xl lg:text-4xl tracking-tight mb-4">
            Transform Your Advertising in{" "}
            <span className="font-mono">3 Simple Steps</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From setup to optimization, our AI handles the complexity so you can
            focus on results and strategic growth.
          </p>
        </Reveal>
      </div>

      {/* Step Progress Indicator */}
      <Reveal>
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-3">
            {stepsData.map((step, index) => (
              <div key={index} className="flex items-center">
                <button
                  onClick={() => goToStep(index)}
                  className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-full cursor-pointer hover:bg-muted border transition-all duration-300",
                    currentStep === index && "bg-black text-white"
                  )}
                >
                  <span className="text-sm font-medium">{step.number}</span>
                </button>
                {index < stepsData.length - 1 && (
                  <div
                    className={`w-12 h-0.5 mx-2 transition-colors duration-300 ${
                      index < currentStep ? "bg-white/40" : "bg-white/20"
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Carousel Container */}
      <div className="relative">
        {/* Navigation Buttons */}
        <button
          onClick={prevStep}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 glass border-white/20 border p-3 rounded-full hover:border-white/30 transition-all duration-300"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={nextStep}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 glass border-white/20 border p-3 rounded-full hover:border-white/30 transition-all duration-300"
        >
          <ChevronRight size={20} />
        </button>

        {/* Carousel Content */}
        <div className="overflow-hidden rounded-2xl">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentStep * 100}%)` }}
          >
            {stepsData.map((step, index) => (
              <div key={index} className="w-full flex-shrink-0 px-4">
                <div className="glass border-white/10 border rounded-2xl p-8">
                  {/* Step Header */}
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-8">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center border ${step.borderColor}`}
                      >
                        <step.icon className={step.iconColor} size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
                            Step {step.number}
                          </span>
                        </div>
                        <h3 className="text-2xl font-medium">{step.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Description */}
                    <div>
                      <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                        {step.description}
                      </p>

                      {/* Features List */}
                      <div className="space-y-3">
                        <h4 className="text-sm font-medium mb-3">
                          Key Features:
                        </h4>
                        {step.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle
                              className="text-green-400 flex-shrink-0 mt-0.5"
                              size={16}
                            />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stat Display */}
                    <div className="flex flex-col items-center justify-center">
                      <div className="text-3xl font-mono tracking-tight">
                        {step.stats.value}
                      </div>
                      <div className="text-lg text-muted-foreground mt-1">
                        {step.stats.label}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Auto-play indicators */}
      <div className="flex justify-center mt-8 gap-2">
        {stepsData.map((_, index) => (
          <button
            key={index}
            onClick={() => goToStep(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentStep
                ? "bg-white"
                : "bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HowItWorksSection;
