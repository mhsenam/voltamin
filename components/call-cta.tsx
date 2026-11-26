import type { ComponentProps } from "react";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

const { business } = siteConfig;

// Each scale sets its own padding, icon and type. Colour and layout are shared;
// visibility and width stay with the caller's className.
const scales = {
  hero: {
    root: "gap-4 rounded-[6px] px-5 py-4 shadow-[0_18px_48px_-18px_rgba(233,166,33,0.75)] sm:gap-5 sm:px-8 sm:py-5",
    icon: (
      <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy-950 text-gold sm:h-14 sm:w-14">
        {/* A slow ping, so the button draws the eye without flashing */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-navy-950/40 motion-safe:animate-ping"
          style={{ animationDuration: "2.4s" }}
        />
        <Phone className="relative h-5 w-5 sm:h-6 sm:w-6" />
      </span>
    ),
    label: "text-[11px] tracking-[0.22em] sm:text-[12px]",
    number: "text-[26px] leading-none tracking-[-0.02em] sm:text-4xl lg:text-5xl",
  },
  nav: {
    root: "gap-2.5 rounded-[5px] px-3.5 py-2",
    icon: <Phone className="h-5 w-5 shrink-0" />,
    label: "text-[10px] leading-none tracking-[0.18em]",
    number: "text-[19px] leading-tight tracking-[-0.01em]",
  },
  menu: {
    root: "gap-3 rounded-[5px] px-4 py-4",
    icon: <Phone className="h-6 w-6 shrink-0" />,
    label: "text-[11px] leading-none tracking-[0.2em]",
    number: "text-2xl leading-tight tracking-[-0.01em]",
  },
  bar: {
    root: "gap-2 px-3 py-2.5",
    icon: <Phone className="h-5 w-5 shrink-0" />,
    label: "text-[10px] leading-none tracking-[0.16em]",
    number: "text-[17px] leading-tight tracking-[-0.01em]",
  },
};

type Props = ComponentProps<"a"> & { size: keyof typeof scales };

/** The call CTA: "Call now" set small over the number set large, so the number itself is the button. */
export const CallCta = ({ size, className, ...props }: Props) => {
  const { root, icon, label, number } = scales[size];

  return (
    <a
      href={`tel:${business.phoneRaw}`}
      {...props}
      className={cn(
        "flex items-center bg-gold text-navy-950 transition-colors hover:bg-gold-400",
        root,
        className
      )}
    >
      {icon}
      <span className="flex min-w-0 flex-col text-left">
        <span className={cn("font-bold uppercase", label)}>Call now</span>
        <span className={cn("whitespace-nowrap font-extrabold tabular-nums", number)}>
          {business.phone}
        </span>
      </span>
    </a>
  );
};
