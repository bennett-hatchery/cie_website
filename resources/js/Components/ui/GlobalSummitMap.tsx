import React from "react";
import { Globe, GlobeSvg } from "@/Components/ui/globe";

export function GlobalSummitMap() {
  return (
    <div className="w-full relative select-none">
      <Globe className="w-full aspect-[2.4/1] max-w-full mx-auto">
        <GlobeSvg />
      </Globe>
    </div>
  );
}

export default GlobalSummitMap;
