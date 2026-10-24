import Image from "next/image";
import React from "react";
import Wrapper from "@/components/shared/Wrapper";

interface CriteriaCardProps {
  icon: string;
  title: string;
  description: React.ReactNode;
}

const CriteriaCard = ({ icon, title, description }: CriteriaCardProps) => (
  <div className="bg-[#3347b0]/30  border border-[#ffffff]/[0.1] rounded-2xl p-8 flex flex-col gap-4  transition-colors duration-200">
    <div className="w-10 h-10 flex items-center justify-center">
      <Image src={icon} alt={title} width={32} height={32} />
    </div>
    <div>
      <h3 className="text-white font-bold text-base mb-2">{title}</h3>
      <p className="text-blue-200 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

export default function WhoCanApply() {
  const criteria = [
    {
      icon: "/icons/world.svg",
      title: "Nationality",
      description: (
        <>
          Must be a Nigerian citizen. We welcome applications from both
          residents in Nigeria and the diaspora.
        </>
      ),
    },
    {
      icon: "/icons/person.svg",
      title: "Age Range",
      description: (
        <>
          Applicants must be between{" "}
          <span className="font-bold text-white">18 and 40 years old</span> at
          the time of application.
        </>
      ),
    },
    {
      icon: "/icons/idea.svg",
      title: "Business Stage",
      description: (
        <>
          Your enterprise must be at{" "}
          <span className="font-bold text-white italic">Idea stage</span> OR{" "}
          <span className="font-bold text-white">
            Prototype/Early-traction stage
          </span>
          .
        </>
      ),
    },
    {
      icon: "/icons/stop.svg",
      title: "Funding Status",
      description: (
        <>
          Must <span className="font-bold text-white">NOT</span> have raised
          institutional funding (e.g., VC, Private Equity, or formal grants).
        </>
      ),
    },
    {
      icon: "/icons/team.svg",
      title: "Team Size",
      description: (
        <>
          You can apply as an individual founder or as a team of up to{" "}
          <span className="font-bold text-white">3 members</span>.
        </>
      ),
    },
    {
      icon: "/icons/sectors.svg",
      title: "Sectors",
      description: (
        <>
          Agriculture, Health, Education, Fintech, Energy, Climate/Environment,
          or Social Enterprise.
        </>
      ),
    },
  ];

  return (
    <section
      className="w-full py-24 font-epilogue"
      style={{
        backgroundImage: `url("/gallery/WhoCanApplyBg.png")`,
      }}
    >
      <Wrapper>
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-10">
          {/* Heading */}
          <div className="text-center max-w-3xl">
            <h2 className="text-3xl sm:text-5xl font-bold text-white leading-none tracking-[-0.04em] mb-6">
              Who Can Apply?
            </h2>
            <p className="text-[#DBEAFE] font-normal text-lg text-center">
              We are looking for Nigeria&apos;s brightest young minds. Review the
              criteria below to ensure your idea qualifies for the ₦30M DARE
              Nigeria Challenge.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="mt-16 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {criteria.map((item) => (
              <CriteriaCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
