import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { GroupSubsection } from "./sections/GroupSubsection";
import { GroupWrapperSubsection } from "./sections/GroupWrapperSubsection";
import { TypeOfBookingsSubsection } from "./sections/TypeOfBookingsSubsection";

const tabOrder = ["interview", "language", "ai-personality", "session-setup"];

export const Box = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState("interview");

  const handleNext = () => {
    const currentIndex = tabOrder.indexOf(activeTab);
    const nextIndex = (currentIndex + 1) % tabOrder.length;
    setActiveTab(tabOrder[nextIndex]);
  };
  return (
    <main className="relative w-full max-w-[1224px] mx-auto flex flex-col">
      <div className="w-full flex flex-col mt-7">
        <div className="relative z-10">
          <TypeOfBookingsSubsection
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        <div className="w-full flex flex-col gap-[0.2px] relative -mt-8">
          <div className="relative pt-8">
            <GroupSubsection />
          </div>
          <GroupWrapperSubsection />
        </div>

        <div className="flex w-full items-center justify-center mt-6">
          <Button
            onClick={handleNext}
            className="w-[173px] h-auto gap-2 px-5 py-4 bg-[#8a35f9] hover:bg-[#7a2de0] rounded-[87.3px] shadow-[inset_0px_0.9px_0px_#ffffff7a,inset_-0.9px_0px_0px_#ffffff33,inset_0.9px_0px_0px_#ffffff33,inset_0px_-1.34px_0px_#00000040,0px_7.16px_7.16px_#00000026]"
          >
            <span className="[font-family:'Poppins',Helvetica] font-medium text-white text-[12.5px] tracking-[0] leading-[19.7px] whitespace-nowrap">
              Next
            </span>
          </Button>
        </div>
      </div>
    </main>
  );
};
