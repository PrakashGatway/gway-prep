import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function createRobot(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(336, 402, false);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 112 / 134, 0.1, 20);
  camera.position.set(0, 0.04, 5);
  camera.lookAt(0, 0, 0);
  const robot = new T.Group();
  const head = new T.Group();
  head.position.y = 0.43;
  robot.add(head);
  scene.add(robot, new T.HemisphereLight(0xfffaff, 0xffd3b4, 2.25));
  const key = new T.DirectionalLight(0xfff6e8, 2.1);
  key.position.set(-3, 5, 4);
  const rim = new T.DirectionalLight(0xbcdfff, 3);
  rim.position.set(3, 2, -3);
  scene.add(key, rim);

  const white = new T.MeshStandardMaterial({ color: 0xfff9f0, roughness: .32 });
  const orange = new T.MeshStandardMaterial({ color: 0xff6900, roughness: .3 });
  const dark = new T.MeshStandardMaterial({ color: 0x192238, roughness: .45 });
  const sphere = new T.SphereGeometry(1, 32, 24);
  function part(parent: T.Group, material: T.Material, x: number, y: number, z: number,
    width: number, height: number, depth: number, radius = 0) {
    const geometry = radius ? new RoundedBoxGeometry(width, height, depth, 5, radius) : sphere;
    const mesh = new T.Mesh(geometry, material);
    if (!radius) mesh.scale.set(width / 2, height / 2, depth / 2);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  // Superellipsoids give the helmet and visor continuous curved edges.
  function dome(material: T.Material, w: number, h: number, depth: number, z: number) {
    const geometry = new T.SphereGeometry(1, 80, 48);
    const { position, uv } = geometry.attributes;
    const curve = (v: number) => Math.sign(v) * Math.abs(v) ** .73;
    for (let i = 0; i < position.count; i++) {
      const x = curve(position.getX(i));
      const y = curve(position.getY(i));
      position.setXYZ(i, x * w, y * h, curve(position.getZ(i)) * depth);
      uv.setXY(i, .5 + x / 2, .5 + y / 2);
    }
    geometry.computeVertexNormals();
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(0, -.024 * Number(z > 0), z);
    head.add(mesh);
  }
  dome(white, .547, .414, .445, 0);
  const display = document.createElement("canvas");
  display.width = 460;
  display.height = 280;
  const face = display.getContext("2d")!;
  const reflection = face.createRadialGradient(378, 49, 0, 378, 49, 185);
  reflection.addColorStop(0, "#564f48");
  reflection.addColorStop(.52, "#241d17");
  reflection.addColorStop(1, "#100c09");
  const screen = new T.CanvasTexture(display);
  screen.colorSpace = T.SRGBColorSpace;
  const glass = new T.MeshBasicMaterial({ map: screen });
  dome(glass, .446, .275, .18, .33);
  let lastHeight = 0;
  function paintFace(t: number) {
    const height = Math.round(100 - 88 * Math.max(0, Math.sin(t * 2)) ** 100);
    if (height === lastHeight) return;
    lastHeight = height;
    face.fillStyle = reflection;
    face.fillRect(0, 0, 460, 280);
    face.save();
    face.shadowColor = "#ff7300";
    face.shadowBlur = 32;
    face.fillStyle = face.strokeStyle = "#ffb52b";
    for (const x of [126, 334]) {
      face.beginPath();
      face.ellipse(x, 145, 31, height / 2, 0, 0, 2 * Math.PI);
      face.fill();
      face.fill();
    }
    face.lineWidth = 21;
    face.lineCap = "round";
    face.beginPath();
    face.moveTo(209, 196);
    face.quadraticCurveTo(230, 218, 251, 196);
    face.stroke();
    face.restore();
    screen.needsUpdate = true;
  }
  part(head, orange, 0, .427, 0, .33, .11, .28);
  const arms: T.Group[] = [];
  for (const side of [-1, 1]) {
    part(head, orange, side * .526, 0, 0, .17, .33, .32);
    const shoulder = new T.Group();
    shoulder.position.set(side * .425, -.17, 0);
    robot.add(shoulder);
    part(shoulder, orange, 0, 0, 0, .22, .22, .22);
    part(shoulder, white, side * .06, -.22, 0, .24, .66, .28);
    arms.push(shoulder);
  }
  part(robot, dark, 0, -.035, 0, .46, .23, .46);
  // Draw the SVG badge paths at the front of the sphere (UV 0.25, 0.5).
  const shell = document.createElement("canvas");
  shell.width = 512;
  shell.height = 256;
  const ctx = shell.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 256);
  ctx.translate(128, 114);
  ctx.scale(1.85, 1.75);
  ctx.translate(-103, -137);
  ctx.strokeStyle = "#ff7f31";
  ctx.stroke(new Path2D("M60 149L77 155L79 160Q100 165 121 160L123 155L140 149"));
  ctx.beginPath();
  ctx.arc(103, 137, 16, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ff6700";
  ctx.fill(new Path2D("M77 124L98 112L121 114L111 121L100 118L86 126Z"));
  ctx.fill(new Path2D("M112 128L103 134V149L112 143Z M97 127L103 123L110 127L103 131Z"));
  ctx.fillStyle = "#152e49";
  ctx.fill(new Path2D("M94 128L103 134V149L94 143Z"));
  const texture = new T.CanvasTexture(shell);
  texture.colorSpace = T.SRGBColorSpace;
  const chest = white.clone();
  chest.map = texture;
  const body = part(robot, chest, 0, -.44, 0, .88, .96, .8);
  body.geometry = sphere.clone();
  const vertices = body.geometry.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const taper = 1 + .31 * vertices.getY(i);
    vertices.setXYZ(i, vertices.getX(i) * taper, vertices.getY(i), vertices.getZ(i) * taper);
  }
  body.geometry.computeVertexNormals();
  // Recessed rear vents and a status light.
  for (let i = -1; i <= 1; i++) {
    part(head, dark, 0, i * .064, -.44, .33, .028, .022, .01);
  }
  part(robot, orange, 0, -.44, -.398, .18, .045, .03, .012);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let start = -Infinity;
  let frame = 0;
  function draw(now: number) {
    const t = reduced.matches ? 0 : now / 1000;
    const progress = Math.min(1, Math.max(0, (now - start) / 1600));
    robot.rotation.y = Math.PI * (1 - Math.cos(progress * Math.PI));
    robot.position.y = .105 * Math.sin(t * 3.5);
    head.rotation.z = .08 * Math.sin(t * 1.6);
    const wave = Math.max(0, Math.sin(t * 1.58)) ** 2;
    arms[0].rotation.z = -.25 - wave * (1.15 + .22 * Math.sin(t * 10));
    arms[1].rotation.z = .25 + .09 * Math.sin(t * 3);
    paintFace(t);
    renderer.render(scene, camera);
    if (!reduced.matches || progress < 1) frame = requestAnimationFrame(draw);
  }
  return {
    spin() {
      const now = performance.now();
      if (now - start < 1600) return;
      cancelAnimationFrame(frame);
      start = now;
      draw(now);
    },
    show(visible: boolean) {
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    },
    dispose() {
      cancelAnimationFrame(frame);
      scene.traverse(node => { if (node instanceof T.Mesh) node.geometry.dispose(); });
      texture.dispose();
      screen.dispose();
      [white, chest, orange, dark, glass].forEach(material => material.dispose());
      renderer.dispose();
    },
  };
}
