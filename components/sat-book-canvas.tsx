"use client";

import { useEffect, useRef, useState } from "react";

const openAngle = -Math.PI * 0.91;
const openingDuration = 2600;

export default function SatBookCanvas({ syllabus, fallback }: { syllabus: boolean; fallback: React.ReactNode }) {
  const host = useRef<HTMLSpanElement>(null);
  const open = useRef(false);
  const redraw = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const touchOpen = useRef(false);

  function setOpen(value: boolean) {
    open.current = value;
    setExpanded(value);
    redraw.current?.();
  }

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void import("three").then(THREE => {
      if (cancelled) return;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch { return; }
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0.2, 5.9);
      camera.lookAt(0, 0, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      element.appendChild(renderer.domElement);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";

      const book = new THREE.Group();
      book.rotation.set(0, 0.14, 0);
      scene.add(book);
      const textures: import("three").Texture[] = [];
      const materials: import("three").Material[] = [];
      const geometries: import("three").BufferGeometry[] = [];
      const canvasTexture = (draw: (ctx: CanvasRenderingContext2D) => void) => {
        const canvas = document.createElement("canvas");
        canvas.width = 512; canvas.height = 768;
        const ctx = canvas.getContext("2d")!;
        draw(ctx);
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        textures.push(texture);
        return texture;
      };
      const cover = canvasTexture(ctx => {
        const gradient = ctx.createLinearGradient(0, 0, 0, 768);
        gradient.addColorStop(0, "#eeeeee");
        gradient.addColorStop(1, "#ffffff");
        ctx.fillStyle = gradient; ctx.fillRect(0, 0, 512, 768);
        const spineShade = ctx.createLinearGradient(0, 0, 38, 0);
        spineShade.addColorStop(0, "#a9a9a9"); spineShade.addColorStop(1, "#d8d8d8");
        ctx.fillStyle = spineShade; ctx.fillRect(0, 0, 38, 768);
        ctx.save(); ctx.translate(25, 30); ctx.rotate(Math.PI / 2);
        ctx.font = "bold 19px Arial"; ctx.fillStyle = "#f36b43";
        ctx.fillText("S A T", 0, 0);
        ctx.fillStyle = "#252525"; ctx.font = "bold 18px Arial";
        ctx.fillText(syllabus ? "S Y L L A B U S   D O W N L O A D" : "P R A C T I C E   M A T E R I A L", 100, 0, 620);
        ctx.restore();
        ctx.fillStyle = "#f36b43"; ctx.fillRect(57, 150, 4, 210);
        ctx.font = "bold 53px Arial"; ctx.fillText("SAT", 73, 194);
        ctx.fillStyle = "#242424"; ctx.font = "bold 55px Arial";
        ctx.fillText(syllabus ? "SYLLABUS" : "PRACTICE", 73, 262);
        ctx.fillText(syllabus ? "DOWNLOAD" : "MATERIAL", 73, 330);
        ctx.strokeStyle = "#d1d1d1";
        ctx.beginPath();
        ctx.moveTo(73, 482);
        ctx.lineTo(435, 469);
        ctx.stroke();
        ctx.fillStyle = "#171717"; ctx.font = "bold 23px Arial";
        ctx.fillText(syllabus ? "The Reading and Writing and" : "Practice questions to try before", 73, 570, 365);
        ctx.fillText(syllabus ? "Math topics in one file." : "you join a batch.", 73, 606);
      });
      const drawPage = (ctx: CanvasRenderingContext2D, heading: string, lines: string[], number: string) => {
        ctx.fillStyle = "#fffdf7"; ctx.fillRect(0, 0, 512, 768);
        ctx.fillStyle = "#f36b43"; ctx.fillRect(42, 48, 58, 5);
        ctx.font = "bold 36px Arial"; ctx.fillStyle = "#171717";
        ctx.fillText(heading, 42, 94, 425);
        ctx.fillStyle = "#ded8cf"; ctx.fillRect(42, 112, 425, 2);
        ctx.font = "600 27px Arial"; ctx.fillStyle = "#202020";
        lines.forEach((line, i) => ctx.fillText(line, 42, 160 + i * 37, 425));
        ctx.font = "16px Arial"; ctx.fillStyle = "#a06a55";
        ctx.fillText("Ooshas Prep  ·  " + number, 42, 730);
      };
      const inside = canvasTexture(ctx => drawPage(ctx,
        syllabus ? "SAT syllabus" : "Practice questions",
        syllabus ? [
          "Reading and Writing", "", "Information and Ideas",
          "Central ideas, evidence and inference.", "", "Craft and Structure",
          "Words in context and text structure.", "", "Expression of Ideas",
          "Transitions and rhetorical synthesis.", "", "Standard English Conventions",
          "Sentence structure and punctuation."
        ] : [
          "1. Solve for x:", "   3x + 7 = 22", "",
          "2. A rectangle is 4 units wide", "   and 9 units long. Find its area.", "",
          "3. A price rises from 80 to 100.", "   Find the percentage increase.", "",
          "Answers", "1. x = 5", "2. 36 square units", "3. 25 percent"
        ], "2"));
      const innerPage = canvasTexture(ctx => drawPage(ctx, "Your study guide", [
        "Start with a diagnostic.", "Review each answer carefully.", "",
        "Reading and Writing", "Practise evidence and transitions.", "",
        "Math", "Work on algebra and data analysis.", "",
        "Build a routine", "Practise in timed sets, then", "review the questions you missed."
      ], "1"));
      const edges = canvasTexture(ctx => {
        ctx.fillStyle = "#f4f0e8"; ctx.fillRect(0, 0, 512, 768);
        ctx.fillStyle = "#d5cfc4";
        for (let i = 0; i < 110; i++) ctx.fillRect(0, i * 7, 512, 1);
      });
      const material = (options: import("three").MeshStandardMaterialParameters) => {
        const m = new THREE.MeshStandardMaterial(options); materials.push(m); return m;
      };
      const mesh = (geometry: import("three").BufferGeometry, mat: import("three").Material | import("three").Material[]) => {
        geometries.push(geometry); return new THREE.Mesh(geometry, mat);
      };
      const paper = material({ map: edges, roughness: 1 });
      const pageFace = material({ map: inside, roughness: 1 });
      const binding = material({ color: "#bcbcbc", roughness: 0.9 });
      const pages = mesh(new THREE.BoxGeometry(1.72, 2.65, 0.22), [paper, paper, paper, paper, pageFace, binding]);
      pages.position.z = -0.025; book.add(pages);
      const back = mesh(new THREE.BoxGeometry(1.8, 2.73, 0.035), binding);
      back.position.z = -0.15; book.add(back);
      const spine = mesh(new THREE.BoxGeometry(0.055, 2.73, 0.3), binding);
      spine.position.x = -0.88; book.add(spine);
      const hinge = new THREE.Group();
      hinge.position.set(-0.9, 0, 0.14); book.add(hinge);
      const front = new THREE.MeshBasicMaterial({ map: cover });
      materials.push(front);
      const innerCover = material({ map: innerPage, roughness: 1 });
      const coverMesh = mesh(new THREE.BoxGeometry(1.8, 2.73, 0.035), [binding, binding, binding, binding, front, innerCover]);
      coverMesh.position.x = 0.9; hinge.add(coverMesh);
      scene.add(new THREE.AmbientLight(0xffffff, 1.3));
      const light = new THREE.DirectionalLight(0xffffff, 1.6);
      light.position.set(3, 5, 6); scene.add(light);

      let frame = 0;
      let angle = 0;
      let fromAngle = 0;
      let targetAngle = 0;
      let startedAt = 0;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const render = (time: number) => {
        frame = 0;
        const target = open.current ? openAngle : 0;
        if (target !== targetAngle) {
          fromAngle = angle;
          targetAngle = target;
          startedAt = time;
        }
        const duration = openingDuration * Math.abs(targetAngle - fromAngle) / Math.abs(openAngle);
        const progress = reduced.matches || duration === 0 ? 1 : Math.min(1, (time - startedAt) / duration);
        const eased = progress * progress * (3 - 2 * progress);
        angle = fromAngle + (targetAngle - fromAngle) * eased;
        if (progress === 1) angle = targetAngle;
        const reveal = Math.min(1, Math.abs(angle) / 0.24);
        element.parentElement?.style.setProperty("--book-reveal", String(reveal));
        hinge.rotation.y = angle;
        // Widen the view as the cover swings out.
        camera.position.z = 5.9 + Math.abs(angle) * 1.15;
        camera.lookAt(-Math.abs(angle) * 0.3, 0, 0);
        renderer.render(scene, camera);
        if (angle !== target) frame = requestAnimationFrame(render);
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
      redraw.current = schedule;
      const resize = () => {
        const { clientWidth: width, clientHeight: height } = element;
        if (!width || !height) return;
        camera.aspect = width / height; camera.updateProjectionMatrix();
        renderer.setSize(width, height, false); schedule();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(element); resize(); setReady(true);
      cleanup = () => {
        observer.disconnect(); cancelAnimationFrame(frame); redraw.current = null;
        geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose());
        textures.forEach(t => t.dispose()); renderer.dispose(); renderer.domElement.remove();
      };
    }).catch(() => { /* SVG remains available when WebGL is unavailable. */ });
    return () => { cancelled = true; cleanup?.(); };
  }, [syllabus]);

  return <button type="button" aria-label={`Preview SAT ${syllabus ? "syllabus" : "practice"} book`}
    aria-expanded={expanded}
    onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }}
    onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(false); }}
    onFocus={() => setOpen(true)} onBlur={() => { touchOpen.current = false; setOpen(false); }}
    onClick={() => { touchOpen.current = !touchOpen.current; setOpen(touchOpen.current); }}
    className={`relative block aspect-[4/5] w-full max-w-[200px] cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f36b43] ${expanded ? "z-10" : ""}`}>
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center [opacity:calc(1_-_var(--book-reveal,0))]" aria-hidden="true">{fallback}</span>
    <span ref={host} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${ready ? "[opacity:var(--book-reveal,0)]" : "opacity-0"}`}/>
  </button>;
}
