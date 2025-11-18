import { XIcon } from "lucide-react";
import React, { useState } from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";

const popularRoles = [
  { id: 1, label: "Software Engineer 1" },
  { id: 2, label: "Product Manager" },
  { id: 3, label: "Devops Engineer" },
  { id: 4, label: "Senior SDE" },
  { id: 5, label: "APM" },
  { id: 6, label: "Google SDE" },
];

const popularSkills = [
  { id: 1, label: "Agentic  AI" },
  { id: 2, label: "n8n" },
  { id: 3, label: "Vibe Coding" },
  { id: 4, label: "Python" },
  { id: 5, label: "Java" },
  { id: 6, label: "Mongodb" },
];

export const GroupSubsection = (): JSX.Element => {
  const [selectedItems, setSelectedItems] = useState<string[]>([
    "Devops",
    "APIs",
    "CI/CD",
    "Github",
  ]);
  const [searchInput, setSearchInput] = useState("");

  const handleAddItem = (item: string) => {
    if (item.trim() && !selectedItems.includes(item.trim())) {
      setSelectedItems([...selectedItems, item.trim()]);
    }
  };

  const handleRemoveItem = (item: string) => {
    setSelectedItems(selectedItems.filter((i) => i !== item));
  };

  const handleToggleItem = (item: string) => {
    if (selectedItems.includes(item)) {
      handleRemoveItem(item);
    } else {
      handleAddItem(item);
    }
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchInput.trim()) {
      handleAddItem(searchInput);
      setSearchInput("");
    }
  };
  return (
    <section className="relative w-full">
      <div className="absolute w-full h-[95.58%] top-0 left-0 rounded-[8.95px] blur-[17.91px] [background:conic-gradient(from_173deg_at_41%_50%,rgba(242,98,181,0)_35%,rgba(95,197,255,1)_54%,rgba(255,172,137,1)_60%,rgba(129,85,255,1)_66%,rgba(120,157,255,1)_72%,rgba(159,115,241,0)_86%)]" />

      <div className="relative rounded-[17.91px] border-[none] shadow-[0px_17.91px_35.82px_#00000026,0px_4.48px_8.95px_#0000001a] backdrop-blur-[35.82px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(35.82px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0.7)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[0.9px] before:rounded-[17.91px] before:[background:linear-gradient(45deg,rgba(255,255,255,0)_0%,rgba(255,255,255,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
        <div className="px-[38px] py-[49px]">
          <div className="bg-[#eadaff] rounded-[13.03px] border-[1.5px] border-solid border-[#00000033] p-[18px]">
            <div className="relative bg-white rounded-[15px] px-[21px] py-[9px] mb-[31px] flex items-center gap-2 flex-wrap min-h-[43px]">
              <Input
                type="text"
                placeholder="Type to search a role/skill"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={handleSearchKeyPress}
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 [font-family:'Outfit',Helvetica] font-light text-[#8a35f9] text-[13px] tracking-[0] leading-[19.7px] placeholder:text-[#8a35f9] placeholder:opacity-60 h-auto p-0 flex-shrink-0 w-auto min-w-[200px]"
              />
              <div className="flex items-center gap-2 flex-wrap ml-auto">
                {selectedItems.map((item) => (
                  <Badge
                    key={item}
                    className="bg-[#9747ff] hover:bg-[#9747ff] rounded-[15px] border-[0.5px] border-solid border-[#00000033] h-[31px] px-2 gap-1"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-[15px] w-[15px] p-0 hover:bg-transparent"
                      onClick={() => handleRemoveItem(item)}
                    >
                      <XIcon className="h-[15px] w-[15px] text-white" />
                    </Button>
                    <span className="[font-family:'Outfit',Helvetica] font-medium text-white text-[13px] text-center tracking-[0] leading-[19.7px]">
                      {item}
                    </span>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-[25px]">
              <div>
                <h3 className="[font-family:'Outfit',Helvetica] font-light text-black text-xs tracking-[0] leading-[19.7px] mb-[7px]">
                  Popular Roles
                </h3>
                <div className="grid grid-cols-3 gap-x-[34px] gap-y-[25px]">
                  {popularRoles.map((role) => {
                    const isSelected = selectedItems.includes(role.label);
                    return (
                      <Button
                        key={role.id}
                        variant="outline"
                        onClick={() => handleToggleItem(role.label)}
                        className={`h-[49px] rounded-[5px] border-[0.5px] border-solid shadow-[0px_4px_4px_#00000040] [font-family:'Outfit',Helvetica] font-semibold text-xs text-center tracking-[0] leading-[19.7px] px-2 transition-colors ${
                          isSelected
                            ? "bg-[#8a35f9] hover:bg-[#7a2de0] text-white border-[#8a35f9]"
                            : "bg-white hover:bg-white text-[#8a35f9] border-[#00000033]"
                        }`}
                      >
                        {role.label}
                      </Button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="[font-family:'Outfit',Helvetica] font-light text-black text-xs tracking-[0] leading-[19.7px] mb-[7px]">
                  Popular Skills
                </h3>
                <div className="grid grid-cols-3 gap-x-[34px] gap-y-[25px]">
                  {popularSkills.map((skill) => {
                    const isSelected = selectedItems.includes(skill.label);
                    return (
                      <Button
                        key={skill.id}
                        variant="outline"
                        onClick={() => handleToggleItem(skill.label)}
                        className={`h-[49px] rounded-[5px] border-[0.5px] border-solid shadow-[0px_4px_4px_#00000040] [font-family:'Outfit',Helvetica] font-semibold text-xs text-center tracking-[0] leading-[19.7px] px-2 transition-colors ${
                          isSelected
                            ? "bg-[#8a35f9] hover:bg-[#7a2de0] text-white border-[#8a35f9]"
                            : "bg-white hover:bg-white text-[#8a35f9] border-[#00000033]"
                        }`}
                      >
                        {skill.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
