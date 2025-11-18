import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const GroupWrapperSubsection = (): JSX.Element => {
  return (
    <section className="ml-[133px] w-[961px] h-[147px] relative">
      <div className="absolute top-0 left-0 w-[957px] h-[147px] bg-[#ddc3ff] rounded-[12.3px]" />

      <Card className="absolute top-[62px] left-[27px] w-[909px] h-[68px] bg-white rounded-[12.3px] shadow-[0px_3.28px_3.28px_#00000040] border-0">
        <CardContent className="p-0 flex flex-col items-center justify-center h-full">
          <h3 className="[font-family:'Outfit',Helvetica] font-semibold text-[#7832fe] text-[12.3px] text-center tracking-[0] leading-[16.2px] whitespace-nowrap mb-[9px]">
            Purpose
          </h3>
          <p className="[font-family:'Outfit',Helvetica] font-normal text-black text-[11.5px] text-center tracking-[0] leading-[16.2px] px-[12px]">
            You choose a skill and the AI tests your depth and clarity in that
            one area.
          </p>
        </CardContent>
      </Card>
    </section>
  );
};
