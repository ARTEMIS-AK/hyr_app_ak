import React from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../components/ui/tabs";

const tabItems = [
  {
    value: "interview",
    icon: "/mingcute-ai-fill.svg",
    label: "Interview",
  },
  {
    value: "language",
    icon: "/uil-language.svg",
    label: "Language",
  },
  {
    value: "ai-personality",
    icon: "/ferris-wheel-line.svg",
    label: "AI Personality",
  },
  {
    value: "session-setup",
    icon: "/bxs-time.svg",
    label: "Session Setup",
  },
];

interface TypeOfBookingsSubsectionProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

export const TypeOfBookingsSubsection = ({
  activeTab,
  onTabChange,
}: TypeOfBookingsSubsectionProps): JSX.Element => {
  return (
    <div className="flex w-full items-center justify-center p-0.5 relative rounded-[17.91px] border-[none] shadow-[0px_4.48px_8.95px_#0000001a] backdrop-blur-[35.82px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(35.82px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0.5)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[0.9px] before:rounded-[17.91px] before:[background:linear-gradient(45deg,rgba(255,255,255,0)_0%,rgba(255,255,255,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="w-full h-auto bg-transparent p-0 gap-0 flex items-center">
          {tabItems.map((tab, index) => (
            <React.Fragment key={tab.value}>
              <TabsTrigger
                value={tab.value}
                className="px-5 py-3 rounded-[17.91px] border-[none] data-[state=active]:shadow-[0px_17.91px_35.82px_#00000026,0px_4.48px_8.95px_#0000001a] backdrop-blur-[35.82px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(35.82px)_brightness(100%)] data-[state=active]:bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0.5)_100%)] data-[state=inactive]:bg-transparent flex items-center justify-center gap-1.5 flex-1 data-[state=active]:before:content-[''] data-[state=active]:before:absolute data-[state=active]:before:inset-0 data-[state=active]:before:p-[0.9px] data-[state=active]:before:rounded-[17.91px] data-[state=active]:before:[background:linear-gradient(45deg,rgba(255,255,255,0)_0%,rgba(255,255,255,1)_100%)] data-[state=active]:before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] data-[state=active]:before:[-webkit-mask-composite:xor] data-[state=active]:before:[mask-composite:exclude] data-[state=active]:before:z-[1] data-[state=active]:before:pointer-events-none h-auto relative z-[2] cursor-pointer transition-all"
              >
                <img
                  className="relative w-[17.91px] h-[17.91px] z-[3]"
                  alt={tab.label}
                  src={tab.icon}
                />
                <div className="relative w-fit mt-[-0.90px] [font-family:'Outfit',Helvetica] data-[state=active]:font-medium data-[state=inactive]:font-normal data-[state=active]:text-[#25245a] data-[state=inactive]:text-[#5d6b82] text-[12.5px] tracking-[0] leading-[19.7px] whitespace-nowrap z-[3]">
                  {tab.label}
                </div>
              </TabsTrigger>
              {index === 0 && (
                <div className="self-stretch w-px rounded-[8.95px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0)_100%)]" />
              )}
              {index > 0 && index < tabItems.length && (
                <>
                  <div className="self-stretch w-px rounded-[8.95px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0)_100%)]" />
                  <div className="self-stretch w-px rounded-[8.95px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0)_100%)]" />
                </>
              )}
            </React.Fragment>
          ))}
          <div className="mr-[-0.10px] self-stretch w-px rounded-[8.95px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0)_100%)]" />
        </TabsList>

        <TabsContent value="interview" className="mt-0">
          <div className="hidden" />
        </TabsContent>
        <TabsContent value="language" className="mt-8">
          <div className="text-center py-12 [font-family:'Outfit',Helvetica] font-medium text-[#5d6b82] text-lg">
            Coming soon
          </div>
        </TabsContent>
        <TabsContent value="ai-personality" className="mt-8">
          <div className="text-center py-12 [font-family:'Outfit',Helvetica] font-medium text-[#5d6b82] text-lg">
            Coming soon
          </div>
        </TabsContent>
        <TabsContent value="session-setup" className="mt-8">
          <div className="text-center py-12 [font-family:'Outfit',Helvetica] font-medium text-[#5d6b82] text-lg">
            Coming soon
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
