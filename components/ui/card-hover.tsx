"use client";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Link from "next/link";

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    description: string;
    link: string;
  }[];
  className?: string;
}) => {
  const gridRef = useRef(null);

  useEffect(() => {
    if (gridRef.current) {
      const cards = (gridRef.current as any).children;
      gsap.set(cards, { perspective: 400 });

      Array.from(cards).forEach((card: any) => {
        const hoverSpan = card.querySelector(".hover-span");

        card.addEventListener("mouseenter", () => {
          gsap.to(hoverSpan, {
            opacity: 1,
            duration: 0.15,
            ease: "power2.inOut",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(hoverSpan, {
            opacity: 0,
            duration: 0.15,
            delay: 0.2,
            ease: "power2.inOut",
          });
        });
      });
    }
  }, [items]);

  return (
    <div
      ref={gridRef}
      className={cn(
        "grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3  py-4 gap-4",
        className
      )}
    >
      {items.map((item, idx) => (
        <Link
          href={item?.link}
          key={item?.link}
          className="relative group  block p-1 h-full w-full"
        >
          <span className="hover-span absolute inset-0 h-full w-full bg-neutral-200 dark:bg-slate-800/[0.0001] block  rounded-3xl opacity-0"></span>
          <Card>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "rounded-2xl h-full w-full p-1 overflow-hidden bg-transparent border border-transparent dark:border-white/[0.0001] group-hover:border-secondary/[0.001] relative z-20",
        className
      )}
    >
      <div className="relative z-50">
        <div className="p-1">{children}</div>
      </div>
    </div>
  );
};

export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4 className={cn("text-white font-bold tracking-wide mt-1 text-2xl", className)}>
      {children}
    </h4>
  );
};

export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <p
      className={cn(
        "mt-2 text-zinc-300 tracking-wide leading-relaxed text-base",
        className
      )}
    >
      {children}
    </p>
  );
};
