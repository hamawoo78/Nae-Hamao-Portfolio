"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { useAnimationFrame } from "motion/react";

import { cn } from "@/lib/utils";
import { useMousePositionRef } from "@/hooks/use-mouse-position-ref";

interface CursorRepelContextType {
  registerElement: (
    id: string,
    element: HTMLDivElement,
    strength: number
  ) => void;
  unregisterElement: (id: string) => void;
}

const CursorRepelContext = createContext<CursorRepelContextType | null>(null);

interface CursorRepelProps {
  children: ReactNode;
  className?: string;
  /** px from cursor where repulsion starts (cursor closer = stronger push) */
  radius?: number;
  /** max pixel displacement at the cursor's own center */
  maxPush?: number;
  /** 0..1, higher snaps faster, lower drifts back smoothly */
  easingFactor?: number;
}

const CursorRepel = ({
  children,
  className,
  radius = 220,
  maxPush = 80,
  easingFactor = 0.12,
  ...props
}: CursorRepelProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsMap = useRef(
    new Map<
      string,
      {
        element: HTMLDivElement;
        strength: number;
        currentPosition: { x: number; y: number };
      }
    >()
  );
  const mousePositionRef = useMousePositionRef(containerRef);

  const registerElement = useCallback(
    (id: string, element: HTMLDivElement, strength: number) => {
      elementsMap.current.set(id, {
        element,
        strength,
        currentPosition: { x: 0, y: 0 },
      });
    },
    []
  );

  const unregisterElement = useCallback((id: string) => {
    elementsMap.current.delete(id);
  }, []);

  useAnimationFrame(() => {
    if (!containerRef.current) return;

    const mx = mousePositionRef.current.x;
    const my = mousePositionRef.current.y;

    elementsMap.current.forEach((data) => {
      const el = data.element;
      // Home center: offset position ignores transform, so this is stable.
      const cx = el.offsetLeft + el.offsetWidth / 2;
      const cy = el.offsetTop + el.offsetHeight / 2;

      const dx = cx - mx;
      const dy = cy - my;
      const dist = Math.sqrt(dx * dx + dy * dy);

      let targetX = 0;
      let targetY = 0;

      if (dist > 0 && dist < radius) {
        const t = (radius - dist) / radius; // 1 at cursor, 0 at radius edge
        const ease = t * t; // quadratic falloff so far edges barely move
        targetX = (dx / dist) * ease * maxPush * data.strength;
        targetY = (dy / dist) * ease * maxPush * data.strength;
      }

      data.currentPosition.x +=
        (targetX - data.currentPosition.x) * easingFactor;
      data.currentPosition.y +=
        (targetY - data.currentPosition.y) * easingFactor;

      el.style.transform = `translate3d(${data.currentPosition.x}px, ${data.currentPosition.y}px, 0)`;
    });
  });

  return (
    <CursorRepelContext.Provider value={{ registerElement, unregisterElement }}>
      <div
        ref={containerRef}
        className={cn("absolute top-0 left-0 w-full h-full", className)}
        {...props}
      >
        {children}
      </div>
    </CursorRepelContext.Provider>
  );
};

export default CursorRepel;

interface RepelElementProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  /** multiplier on the push amount; bigger = scoots more dramatically */
  strength?: number;
}

export const RepelElement = ({
  children,
  className,
  strength = 1,
  ...rest
}: RepelElementProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(Math.random().toString(36).substring(7));
  const context = useContext(CursorRepelContext);

  useEffect(() => {
    if (!elementRef.current || !context) return;
    context.registerElement(idRef.current, elementRef.current, strength);
    return () => context.unregisterElement(idRef.current);
  }, [strength]);

  return (
    <div
      ref={elementRef}
      className={cn("absolute will-change-transform", className)}
      {...rest}
    >
      {children}
    </div>
  );
};
