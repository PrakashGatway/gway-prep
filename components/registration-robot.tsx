"use client";

import { useEffect, useRef } from "react";

export function RegistrationRobot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const spin = useRef(() => {});

  useEffect(() => {
    const element = canvas.current!;
    let model: ReturnType<typeof import("./robot-model").createRobot> | undefined;
    let disposed = false;
    let loading = false;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      model?.show(visible);
      if (!visible || loading) return;
      loading = true;
      import("./robot-model").then(({ createRobot }) => {
        if (disposed) return;
        model = createRobot(element);
        spin.current = model.spin;
        model.show(visible);
        element.style.backgroundImage = "none";
      }).catch(() => {
        if (disposed) return;
        spin.current = () => element.animate(
          [{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }],
          { duration: 1400, easing: "ease-in-out" }
        );
      });
    });
    observer.observe(element);
    return () => {
      disposed = true;
      observer.disconnect();
      model?.dispose();
    };
  }, []);

  return (
    <button type="button" aria-label="Spin the learning robot" onClick={() => spin.current()}
      className="absolute right-[2%] top-[12%] z-30 h-[146px] w-30 cursor-pointer bg-transparent p-0 focus-visible:outline-white">
      <canvas ref={canvas} className="h-full w-full bg-[url('/home/registration-robot.svg')] bg-contain bg-no-repeat drop-shadow-md" />
    </button>
  );
}
