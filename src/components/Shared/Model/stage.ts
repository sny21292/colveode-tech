/**
 * The 3D stage. One WebGL renderer draws every object on the page into its own
 * 2D canvas, so any number of objects costs a single GPU context and each one
 * scrolls with the DOM instead of lagging behind it.
 *
 * Models and their keyframed loops come from brand-source/blender/build_mark.py.
 * The camera here matches the Blender camera, so a poster and its live object line up.
 */
import {
  AnimationMixer,
  EquirectangularReflectionMapping,
  Group,
  MathUtils,
  NeutralToneMapping,
  PerspectiveCamera,
  SRGBColorSpace,
  Scene,
  TextureLoader,
  Vector3,
  WebGLRenderer,
  type Texture,
} from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";

const FOV = 26;
const MAX_PX = 1800;

export type ViewOptions = {
  name: string;
  /** extra canvas around the framed square, as a fraction of its side, so moving parts are not cut off */
  bleed: number;
  /** 0..1, pulls the logo’s three shapes apart */
  spread?: () => number;
};

type View = ViewOptions & {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  scene: Scene;
  root: Group;
  pieces: Group[];
  mixer: AnimationMixer;
  camera: PerspectiveCamera;
  visible: boolean;
  w: number;
  h: number;
};

let renderer: WebGLRenderer | undefined;
let environment: Promise<Texture> | undefined;
let raf = 0;
let last = 0;
const views = new Set<View>();
const models = new Map<string, Promise<GLTF>>();
const pointer = { x: 0, y: 0 };

/** Directions the three logo shapes travel when spread, left to right. */
const SPREAD = [new Vector3(-1.5, 0.1, 1.2), new Vector3(0.5, 1.5, -1), new Vector3(0.9, -1.1, 0.8)];

function init() {
  if (renderer) return;
  renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.setScissorTest(true);
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}

/** The panorama the chrome reflects; the same picture lights the Blender renders. */
function studio() {
  return (environment ??= new TextureLoader().loadAsync("/3d/studio.webp").then((t) => {
    t.mapping = EquirectangularReflectionMapping;
    t.colorSpace = SRGBColorSpace;
    return t;
  }));
}

function load(name: string) {
  let m = models.get(name);
  if (!m) {
    m = new GLTFLoader().loadAsync(`/3d/${name}.glb`);
    models.set(name, m);
  }
  return m;
}

function draw(v: View, dt: number) {
  const r = renderer!;
  v.mixer.update(dt);

  // Turn towards the pointer, and with the page as the object travels up the screen.
  const box = v.canvas.getBoundingClientRect();
  const travel = MathUtils.clamp((box.top + box.height / 2) / window.innerHeight - 0.5, -1, 1);
  v.root.rotation.y = MathUtils.damp(v.root.rotation.y, pointer.x * 0.32 + travel * 0.55, 5, dt);
  v.root.rotation.x = MathUtils.damp(v.root.rotation.x, pointer.y * 0.16 + travel * 0.16, 5, dt);

  const spread = v.spread?.() ?? 0;
  v.pieces.forEach((p, i) => {
    p.position.copy(SPREAD[i % 3]).multiplyScalar(spread);
    p.rotation.set(spread * (0.5 - i * 0.4), spread * (i - 1) * 0.7, spread * (i - 1) * -0.35);
  });

  // Always 2x: standard screens get the extra pixels as smoother edges.
  const dpr = Math.min(2, MAX_PX / Math.max(box.width, box.height, 1));
  const w = Math.round(v.canvas.clientWidth * dpr);
  const h = Math.round(v.canvas.clientHeight * dpr);
  if (!w || !h) return;
  if (w !== v.w || h !== v.h) {
    v.canvas.width = v.w = w;
    v.canvas.height = v.h = h;
    v.camera.aspect = w / h;
    v.camera.updateProjectionMatrix();
  }
  const size = r.domElement;
  if (size.width < w || size.height < h) r.setSize(Math.max(size.width, w), Math.max(size.height, h), false);
  r.setViewport(0, 0, w, h);
  r.setScissor(0, 0, w, h);
  r.render(v.scene, v.camera);
  v.ctx.clearRect(0, 0, w, h);
  v.ctx.drawImage(size, 0, size.height - h, w, h, 0, 0, w, h);
}

function tick(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  let busy = false;
  for (const v of views) {
    if (!v.visible) continue;
    busy = true;
    draw(v, dt);
  }
  raf = busy ? requestAnimationFrame(tick) : 0;
}

function wake() {
  if (raf) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
}

/** Puts an object on a canvas. Resolves once its first frame is drawn; rejects without WebGL. */
export async function mount(canvas: HTMLCanvasElement, options: ViewOptions) {
  init();
  const [gltf, light] = await Promise.all([load(options.name), studio()]);
  const model = gltf.scene.clone(true);
  const scene = new Scene();
  scene.environment = light;
  scene.environmentIntensity = 1.6;

  const root = new Group();
  root.add(model);
  scene.add(root);

  const pieces: Group[] = [];
  if (options.spread) {
    for (const child of [...model.children]) {
      const g = new Group();
      model.add(g);
      g.add(child);
      pieces.push(g);
    }
  }

  const mixer = new AnimationMixer(model);
  for (const clip of gltf.animations) mixer.clipAction(clip).play();

  const scale = 1 + options.bleed * 2;
  const fov = 2 * MathUtils.radToDeg(Math.atan(Math.tan(MathUtils.degToRad(FOV / 2)) * scale));
  const camera = new PerspectiveCamera(fov, 1, 0.1, 60);
  camera.position.set(0, 1.1, 11);
  camera.lookAt(0, 0, 0);

  const view: View = {
    ...options,
    canvas,
    ctx: canvas.getContext("2d")!,
    scene,
    root,
    pieces,
    mixer,
    camera,
    visible: false,
    w: 0,
    h: 0,
  };
  views.add(view);
  draw(view, 0);

  const io = new IntersectionObserver(([e]) => {
    view.visible = e.isIntersecting;
    if (view.visible) wake();
  });
  io.observe(canvas);

  return {
    dispose() {
      io.disconnect();
      views.delete(view);
      mixer.stopAllAction();
    },
  };
}
