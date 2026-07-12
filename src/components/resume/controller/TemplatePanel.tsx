import { HugeiconsIcon } from "@hugeicons/react";
import { LayoutGridIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/shadcn/lib/utils";
import { Card, CardDescription, CardHeader, CardTitle } from "@/shadcn/components/ui/card";
import { RESUME_LAYOUTS, type LayoutKey } from "../layouts/registry";

interface Props {
  value: LayoutKey;
  onChange: (layoutKey: LayoutKey) => void;
}

export default function TemplatePanel({ value, onChange }: Props) {
  return (
    <div className="flex flex-row flex-wrap gap-4">
      {Object.entries(RESUME_LAYOUTS).map(([key, layout]) => {
        const isActive = key === value;
        return (
          <Card
            key={key}
            role="button"
            tabIndex={0}
            onClick={() => onChange(key as LayoutKey)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") onChange(key as LayoutKey);
            }}
            className={cn(
              "basis-[calc(50%-8px)] cursor-pointer ring-1 ring-foreground/5 transition-shadow",
              isActive && "ring-2 ring-primary",
            )}
          >
            <CardHeader>
              <div className="mb-1 flex items-center justify-between">
                <HugeiconsIcon icon={LayoutGridIcon} strokeWidth={2} className="size-5 text-muted-foreground" />
                {isActive && <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="size-4 text-primary" />}
              </div>
              <CardTitle>{layout.label}</CardTitle>
              <CardDescription>{layout.description}</CardDescription>
            </CardHeader>
          </Card>
        );
      })}
    </div>
  );
}
