import { ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const faqData = [
  {
    question: "How does the AI improve my advertising performance?",
    answer:
      "Our AI analyzes thousands of data points including audience behavior, market trends, and campaign performance to automatically optimize your targeting, bidding, and creative elements for maximum ROI.",
  },
  {
    question: "Can I integrate ADmyBRAND AI Suite with my existing tools?",
    answer:
      "Yes! We offer seamless integrations with major advertising platforms like Google Ads, Facebook Ads, LinkedIn, and popular marketing tools through our robust API and pre-built connectors.",
  },
  {
    question: "What kind of support do you provide?",
    answer:
      "All plans include comprehensive onboarding, detailed documentation, and video tutorials. Professional and Enterprise plans include priority support and dedicated success managers.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes! We offer a 14-day free trial with full access to our Professional plan features. No credit card required to start.",
  },
  {
    question: "How secure is my advertising data?",
    answer:
      "We maintain enterprise-grade security with SOC 2 compliance, end-to-end encryption, and strict data privacy controls. Your campaign data is never shared with third parties.",
  },
  {
    question: "Can the AI create custom campaigns for my industry?",
    answer:
      "Absolutely! Our AI is trained on diverse industry data and can adapt to your specific vertical, whether you're in e-commerce, SaaS, healthcare, finance, or any other sector.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="mx-auto mt-40 max-w-3xl px-6">
      <Reveal>
        <h2 className="text-center text-3xl tracking-tight md:text-4xl">
          Frequently asked questions
        </h2>
      </Reveal>

      <div className="mt-12 divide-y divide-white/10">
        {faqData.map((faq, index) => (
          <details key={index} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium hover:opacity-80 transition-opacity ">
              {faq.question}
              <ChevronDown className="ml-4 h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground ">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
