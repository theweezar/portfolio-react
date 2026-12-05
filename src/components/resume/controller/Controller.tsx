import { useEffect, useState } from "react";
import { useIsMobile } from "@/shadcn/hooks/use-mobile"
import { HugeiconsIcon } from "@hugeicons/react";
import { Settings02Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/shadcn/lib/utils";
import { buttonVariants } from "@/shadcn/components/ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/shadcn/components/ui/drawer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shadcn/components/ui/tabs";
import type { LayoutKey } from "../layouts/registry";
import DesignPanel from "./DesignPanel";
import TemplatePanel from "./TemplatePanel";

interface Props {
  layoutKey: LayoutKey;
  onLayoutChange: (layoutKey: LayoutKey) => void;
}

export default function Controller({ layoutKey, onLayoutChange }: Props) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile()
  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = "hidden"
    return () => {
      html.style.overflow = prev
    }
  }, [open])

  const swipeDirection = isMobile ? "down" : "right"

  return (
    <Drawer open={open} onOpenChange={setOpen}
      swipeDirection={swipeDirection} showSwipeHandle={isMobile}>
      <DrawerTrigger
        className={cn(
          buttonVariants({ size: "icon" }),
          "fixed right-4 bottom-4 z-[100] shadow-lg print:hidden",
          open ? "hidden" : ""
        )}
        aria-label="Open resume controller"
      >
        <HugeiconsIcon icon={Settings02Icon} strokeWidth={2} />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="mb-3">
          <DrawerTitle>Resume Controller</DrawerTitle>
        </DrawerHeader>
        <Tabs defaultValue="design" className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-4 pb-4">
          <TabsList className="self-start">
            <TabsTrigger value="design">Design</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>
          <TabsContent value="design" className="min-h-0 overflow-y-auto">
            <DesignPanel onClose={() => setOpen(false)} />
          </TabsContent>
          <TabsContent value="templates" className="min-h-0 overflow-y-auto">
            <TemplatePanel value={layoutKey} onChange={onLayoutChange} />
          </TabsContent>
        </Tabs>
      </DrawerContent>
    </Drawer>
  );
}
