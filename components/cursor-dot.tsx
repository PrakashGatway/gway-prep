"use client";

import { useEffect, useRef } from "react";

export default function CursorDot() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot || !window.matchMedia("(pointer: fine)").matches) return;

    const position = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let frame = 0;
    let visible = false;
    let hovering = false;
    let pressed = false;

    const draw = () => {
      position.x += (position.targetX - position.x) * 0.16;
      position.y += (position.targetY - position.y) * 0.16;
      const scale = pressed ? 0.72 : hovering ? 1.4 : 1;
      dot.style.transform = `translate3d(${position.x - 7}px, ${position.y - 7}px, 0) scale(${scale})`;
      frame = requestAnimationFrame(draw);
    };

    const updateColor = (x: number, y: number) => {
      let element = document.elementFromPoint(x, y);
      while (element) {
        const background = getComputedStyle(element).backgroundColor;
        const match = background.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?/);
        if (match && (match[4] === undefined || Number(match[4]) > 0.5)) {
          const red = Number(match[1]);
          const green = Number(match[2]);
          const blue = Number(match[3]);
          const brightness = (red * 299 + green * 587 + blue * 114) / 1000;
          const isBrandOrange = red > 180 && green < 170 && blue < 150;
          const color = brightness < 125 || isBrandOrange ? "#fff" : "#F36D45";
          dot.style.backgroundColor = color;
          dot.style.boxShadow = color === "#fff" ? "0 0 15px 5px rgba(255,255,255,.5)" : "0 0 15px 5px rgba(243,109,69,.5)";
          if (ringRef.current) ringRef.current.style.borderColor = color;
          break;
        }
        element = element.parentElement;
      }
    };

    const move = (event: PointerEvent) => {
      if (!visible) {
        position.x = event.clientX;
        position.y = event.clientY;
        visible = true;
        frame = requestAnimationFrame(draw);
      }
      position.targetX = event.clientX;
      position.targetY = event.clientY;
      hovering = Boolean((event.target as Element | null)?.closest?.("a, button, input, select, textarea, [role='button']"));
      updateColor(event.clientX, event.clientY);
      dot.style.opacity = "1";
    };
    const hide = () => {
      visible = false;
      dot.style.opacity = "0";
      cancelAnimationFrame(frame);
    };
    const click = (event: PointerEvent) => {
      pressed = true;
      const ring = ringRef.current;
      if (!ring) return;
      ring.style.left = `${event.clientX - 18}px`;
      ring.style.top = `${event.clientY - 18}px`;
      ring.animate(
        [{ transform: "scale(.45)", opacity: 0.9 }, { transform: "scale(2.2)", opacity: 0 }],
        { duration: 480, easing: "ease-out" },
      );
    };
    const release = () => { pressed = false; };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", click);
    window.addEventListener("pointerup", release);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
      window.removeEventListener("pointerup", release);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <>
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-3.5 w-3.5 rounded-full bg-[#F36D45] opacity-0 shadow-[0_0_15px_5px_rgba(243,109,69,0.5)] transition-opacity duration-150 [@media(pointer:fine)]:block"
    />
    <div ref={ringRef} aria-hidden="true" className="pointer-events-none fixed z-[9998] hidden h-9 w-9 rounded-full border-2 border-[#F36D45] opacity-0 [@media(pointer:fine)]:block" />
    </>
  );
}
