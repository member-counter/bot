import type React from "react";

import { cn } from "@mc/ui";
import { Separator } from "@mc/ui/separator";
import { Skeleton } from "@mc/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@mc/ui/tooltip";

import { discordServerNameAbbreviated } from "~/lib/discordServerNameAbbreviated";
import { usePrefetchOnIntent } from "~/lib/hooks/usePrefetchOnIntent";

interface ItemProps {
  classNameForItem?: string;
  icon?: string | React.ReactNode;
  onClick: () => void;
  onPrefetch?: () => void;
  name: string;
  isSelected?: boolean;
  notSelectable?: boolean;
}

const Item = (props: ItemProps) => {
  const {
    icon: icon,
    onClick,
    name,
    notSelectable,
    classNameForItem,
    onPrefetch,
  } = props;
  let { isSelected } = props;

  if (notSelectable) isSelected = false;

  const prefetchOnIntent = usePrefetchOnIntent(onPrefetch);

  const itemImageStyle: React.CSSProperties =
    typeof icon === "string"
      ? {
          backgroundImage: `url('${icon}')`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }
      : {};

  return (
    <>
      <div className={cn("relative")}>
        <TooltipProvider>
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <div
                {...prefetchOnIntent}
                className={cn(
                  "group bg-[#424242]",
                  "background mx-3 flex h-[48px] w-[48px] cursor-pointer select-none overflow-hidden bg-contain bg-center",
                  "transition-all",
                  "rounded-[15px]",
                  {
                    ["rounded-[15px]"]: isSelected,
                  },
                  classNameForItem,
                )}
                style={itemImageStyle}
                onClick={onClick}
                onKeyDown={(e) => ["Enter", " "].includes(e.key) && onClick()}
                role="link"
                tabIndex={0}
                aria-label={name}
              >
                <div className="absolute ml-[-12px] flex h-[48px] w-[8px] items-center justify-start">
                  <div
                    className={cn(
                      "transition-all duration-150 ease-out",
                      "ml-[-4px] h-[8px] w-[8px] rounded-r-[4px] bg-white",
                      "translate-x-[-3px] opacity-0",
                      {
                        "group-focus-within:h-[20px] group-focus-within:translate-x-[0px] group-focus-within:opacity-100 group-hover:h-[20px] group-hover:translate-x-[0px] group-hover:opacity-100":
                          !isSelected,
                        "h-[40px] translate-x-[0px] opacity-100": isSelected,
                      },
                    )}
                  />
                </div>
                {icon == null ? (
                  <div
                    aria-hidden="true"
                    className="m-auto overflow-hidden text-ellipsis whitespace-nowrap p-1"
                  >
                    {discordServerNameAbbreviated(name)}
                  </div>
                ) : (
                  typeof icon !== "string" && icon
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">{name}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </>
  );
};

interface Props {
  className?: string;
  classNameForItem?: string;
  pre: ItemProps[];
  guilds: ItemProps[];
  isPending?: boolean;
}

const DSelector = (props: Props) => {
  const { guilds, pre, classNameForItem, isPending } = props;
  return (
    <nav
      className={cn(
        "my-3 flex w-[72px] min-w-[72px] flex-col gap-3",
        props.className,
        isPending && "overflow-clip",
      )}
    >
      {isPending &&
        new Array(16)
          .fill(null)
          .map((_, i) => (
            <Skeleton
              className="mx-3 h-[48px] w-[48px] flex-shrink-0 rounded-[15px]"
              key={i}
            />
          ))}
      {pre.map((item, i) => (
        <Item {...item} key={i} classNameForItem={classNameForItem} />
      ))}
      {!!pre.length && <Separator orientation="horizontal" />}
      {guilds.map((item, i) => (
        <Item {...item} key={i} classNameForItem={classNameForItem} />
      ))}
    </nav>
  );
};

export default DSelector;
