import { Star, Users } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Image from "next/image";
import StackedTestimonials from "@/components/ui/StackedTestimonials";

const TestimonialsSection = () => {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto py-32 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relativemx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[auto_1fr] gap-20 items-center">
          {/* Left Stats */}
          <Reveal>
            <div className="mb-12">
              <div className="inline-flex glass items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8">
                <Users className="w-4 h-4" />
                Customer Success Stories
              </div>

              <div className="flex items-center gap-6 mb-10">
                <div className="flex -space-x-4">
                  <Image
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="Marketing Director"
                    className="h-16 w-16 border-gray-400/20 border-4 rounded-full shadow-xl"
                    width={64}
                    height={64}
                  />
                  <Image
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    alt="CMO"
                    className="h-16 w-16  border-4 rounded-full shadow-xl"
                    width={64}
                    height={64}
                  />
                  <Image
                    src="https://randomuser.me/api/portraits/men/56.jpg"
                    alt="Growth Lead"
                    className="h-16 w-16  border-4 rounded-full shadow-xl"
                    width={64}
                    height={64}
                  />
                  <div className="h-16 w-16 flex bg-white border-4 rounded-full shadow-xl items-center justify-center">
                    <span className="text-sm font-semibold text-black">
                      +500
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <p className="text-4xl font-light mb-2">500+</p>
                  <p className="text-lg font-medium">Marketing Teams</p>
                </div>
                <div>
                  <p className="text-4xl font-light mb-2 inline-flex justify-center items-center gap-2">
                    4.8
                    <Star className="fill-yellow-300 h-8 w-8 stroke-0" />
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-medium">Customer Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Testimonial */}
          <Reveal>
            <StackedTestimonials />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
