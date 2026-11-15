export const INTRO_DURATION = 11500;

const TAU = 2 * Math.PI;
const CAMERA_ASCENT_START = 2300;
const LANDING_END = 3540;
const FALL_DURATION = 3115;
const BALLS_START = 8750;
const BALL_RADIUS = 3.45;
const CLUSTER = { x: 10, y: 0 };
const STAGE_STARTS = [0, LANDING_END, 4620, 6250, BALLS_START];
const CAMERAS = [
  { x: 0, span: 164 },
  { x: 0, span: 153 },
  { x: 0, span: 112 },
  { x: 8, span: 64 },
  { x: CLUSTER.x, span: 35 }
];
const UNIVERSITY = { symbol: 'U', x: 0, rx: 72, ry: 45, rgb: '179, 173, 255' };
const DEPARTMENT = { symbol: 'A', x: 0, rx: 48, ry: 29, rgb: '112, 220, 182' };
const GROUP = { symbol: 'B', x: 8, rx: 27, ry: 17, rgb: '123, 211, 246' };
const SETS = [UNIVERSITY, DEPARTMENT, GROUP];

interface Point {
  x: number;
  y: number;
}

interface Point3D extends Point {
  z: number;
}

const STARS = Array.from({ length: 18 }, (_, index) => {
  const angle = Math.PI + index * TAU / 18;
  const direction = { x: Math.cos(angle), y: Math.sin(angle) };
  const landingRadius = .76 + (index % 3) * .06;
  const limitRadius = index % 3 === 1 ? .38 : 1;
  const pointIn = (set: typeof UNIVERSITY, radius: number): Point => ({
    x: set.x + direction.x * set.rx * radius,
    y: direction.y * set.ry * radius
  });
  return {
    landing: pointIn(UNIVERSITY, landingRadius),
    department: pointIn(DEPARTMENT, .79),
    approach: pointIn(GROUP, .55),
    limit: { x: CLUSTER.x + direction.x * 7.2 * limitRadius, y: direction.y * 5.2 * limitRadius },
    altitude: 46 + (index * 23 % 45),
    lag: index * 24
  };
});

const DISTANT_STARS = Array.from({ length: 105 }, (_, index) => ({
  x: (index * 127 % 257) / 257,
  y: (index * 173 % 239) / 239,
  size: index % 13 === 0 ? 1.5 : .65,
  alpha: .10 + (index % 7) * .067
}));

function ease(progress: number): number {
  const t = Math.max(0, Math.min(1, progress));
  return t * t * (3 - 2 * t);
}

function mix(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

function move(from: Point, to: Point, progress: number): Point {
  return { x: mix(from.x, to.x, progress), y: mix(from.y, to.y, progress) };
}

export function stageAt(elapsed: number): number {
  return STAGE_STARTS.filter(start => elapsed >= start).length - 1;
}

function starPosition(star: typeof STARS[number], elapsed: number): Point {
  const time = elapsed - star.lag;
  const department = move(star.landing, star.department, ease((time - FALL_DURATION) / 1660));
  const approach = move(department, star.approach, ease((time - 4810) / 1510));
  return move(approach, star.limit, ease((time - 6360) / 1840));
}

export function drawIntro(context: CanvasRenderingContext2D, elapsed: number, stage: number): void {
  const { canvas } = context;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) {
    return;
  }

  const density = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * density);
  const pixelHeight = Math.round(height * density);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  const target = CAMERAS[stage];
  const previous = CAMERAS[Math.max(0, stage - 1)];
  const zoom = ease((elapsed - STAGE_STARTS[stage]) / 1210);
  const center = mix(previous.x, target.x, zoom);
  const span = mix(previous.span, target.span, zoom);
  const scale = Math.min(width / span, height * 1.78 / span);
  const project = ({ x, y }: Point): Point => ({
    x: width / 2 + (x - center) * scale,
    y: height / 2 - y * scale
  });
  const ascent = ease((elapsed - CAMERA_ASCENT_START) / (LANDING_END - CAMERA_ASCENT_START));
  const plane = ease((ascent - .65) / .35);

  context.setTransform(density, 0, 0, density, 0, 0);
  context.clearRect(0, 0, width, height);
  drawSky(context, width, height, 1 - plane * .91);

  if (elapsed < LANDING_END) {
    const projectFlight = flightCamera(width, height, scale, ascent);
    drawGround(context, projectFlight, 1 - plane);
    drawPlane(context, width, height, project({ x: 0, y: 0 }), scale, plane);
    drawSets(context, project, scale, plane, stage);
    for (const [index, star] of STARS.entries()) {
      drawFallingStar(context, star, elapsed, projectFlight, index);
    }
    return;
  }

  drawPlane(context, width, height, project({ x: 0, y: 0 }), scale, plane);
  drawSets(context, project, scale, plane, stage);

  const points = STARS.map(star => project(starPosition(star, elapsed)));
  if (elapsed >= BALLS_START) {
    drawClosedBalls(context, points, scale, elapsed);
  }

  for (const [index, star] of STARS.entries()) {
    drawMovingStar(context, star, elapsed, project, index);
  }
}

function drawSky(context: CanvasRenderingContext2D, width: number, height: number, opacity: number): void {
  context.fillStyle = '#b7d9ff';
  for (const star of DISTANT_STARS) {
    context.globalAlpha = star.alpha * opacity;
    context.fillRect(star.x * width, star.y * height, star.size, star.size);
  }
  context.globalAlpha = 1;
}

function drawPlane(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  origin: Point,
  scale: number,
  opacity: number
): void {
  if (!opacity) {
    return;
  }
  const step = scale * 5;
  context.globalAlpha = opacity;
  context.lineWidth = 1;
  context.beginPath();
  for (let x = origin.x % step; x < width; x += step) {
    context.moveTo(x, 0);
    context.lineTo(x, height);
  }
  for (let y = origin.y % step; y < height; y += step) {
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.strokeStyle = 'rgba(143, 200, 214, .13)';
  context.stroke();

  context.beginPath();
  context.moveTo(0, origin.y);
  context.lineTo(width, origin.y);
  context.moveTo(origin.x, 0);
  context.lineTo(origin.x, height);
  context.strokeStyle = 'rgba(143, 200, 214, .37)';
  context.stroke();
  context.fillStyle = '#9dbbc8';
  context.font = '12px ui-monospace, monospace';
  context.fillText('x', width - 18, origin.y - 8);
  context.fillText('y', origin.x + 8, 18);
  context.globalAlpha = 1;
}

function drawSets(
  context: CanvasRenderingContext2D,
  project: (point: Point) => Point,
  scale: number,
  opacity: number,
  stage: number
): void {
  if (!opacity) {
    return;
  }
  for (const [index, set] of SETS.entries()) {
    const active = index === Math.max(0, stage - 1);
    const center = project({ x: set.x, y: 0 });
    context.globalAlpha = opacity * (active ? 1 : .28);
    context.beginPath();
    context.ellipse(center.x, center.y, set.rx * scale, set.ry * scale, 0, 0, TAU);
    context.fillStyle = `rgba(${set.rgb}, .07)`;
    context.fill();
    context.strokeStyle = `rgb(${set.rgb})`;
    context.lineWidth = active ? 1.8 : 1;
    context.stroke();
    context.fillStyle = context.strokeStyle;
    context.font = '600 13px ui-monospace, monospace';
    context.fillText(set.symbol, center.x - 4, center.y - set.ry * scale + 18);
  }
  context.globalAlpha = 1;
}

function flightCamera(width: number, height: number, planeScale: number, ascent: number) {
  const elevation = mix(16 * Math.PI / 180, Math.PI / 2, ascent);
  const sin = Math.sin(elevation);
  const cos = Math.cos(elevation);
  const targetX = mix(-39, 0, ascent);
  const targetZ = mix(33, 0, ascent);
  const scale = mix(Math.min(width / 224, height / 103), planeScale, ascent);
  const perspective = 1 - ascent;
  const distance = 235;

  return ({ x, y, z }: Point3D): Point => {
    const heightFromTarget = z - targetZ;
    const depth = y * cos - heightFromTarget * sin;
    const lens = distance / (distance + depth * perspective);
    return {
      x: width / 2 + (x - targetX) * scale * lens,
      y: height / 2 - (y * sin + heightFromTarget * cos) * scale * lens
    };
  };
}

function drawGround(context: CanvasRenderingContext2D, project: (point: Point3D) => Point, opacity: number): void {
  const near = -104;
  const far = 190;
  const left = -225;
  const right = 170;
  const ground = (x: number, y: number) => project({ x, y, z: 0 });
  const back = ground(0, far);
  const front = ground(0, near);
  const gradient = context.createLinearGradient(0, back.y, 0, front.y);
  gradient.addColorStop(0, 'rgba(33, 91, 96, .28)');
  gradient.addColorStop(1, 'rgba(8, 35, 38, .94)');

  context.globalAlpha = opacity;
  context.beginPath();
  for (const point of [ground(left, near), ground(left, far), ground(right, far), ground(right, near)]) {
    context.lineTo(point.x, point.y);
  }
  context.closePath();
  context.fillStyle = gradient;
  context.fill();

  context.beginPath();
  const line = (from: Point, to: Point) => {
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
  };
  for (let x = -220; x <= right; x += 10) {
    line(ground(x, near), ground(x, far));
  }
  for (let y = -100; y <= far; y += 10) {
    line(ground(left, y), ground(right, y));
  }
  context.strokeStyle = 'rgba(133, 208, 207, .19)';
  context.lineWidth = 1;
  context.stroke();
  context.globalAlpha = 1;
}

function flightPosition(star: typeof STARS[number], elapsed: number): Point3D {
  const time = elapsed - star.lag;
  if (time >= FALL_DURATION) {
    return { ...starPosition(star, elapsed), z: 0 };
  }

  const progress = Math.max(0, time / FALL_DURATION);
  const z = star.altitude * (1 - progress ** 1.3);
  // Horizontal travel equals the drop in altitude, giving a 45° approach.
  return { x: star.landing.x - z, y: star.landing.y, z };
}

function drawFallingStar(
  context: CanvasRenderingContext2D,
  star: typeof STARS[number],
  elapsed: number,
  project: (point: Point3D) => Point,
  index: number
): void {
  const position = flightPosition(star, elapsed);
  const point = project(position);
  const impactTime = FALL_DURATION + star.lag;
  const trailFade = 1 - ease((elapsed - impactTime + 100) / 260);
  const wake = (13 + star.altitude * .24) * trailFade;
  const tail = project({ x: position.x - wake, y: position.y, z: position.z + wake });
  const length = Math.hypot(point.x - tail.x, point.y - tail.y);
  const color = index === 0 ? '#f5ffbf' : index % 3 === 0 ? '#b6d7ff' : '#bafbed';

  if (length > .2) {
    const trail = context.createLinearGradient(tail.x, tail.y, point.x, point.y);
    trail.addColorStop(0, 'transparent');
    trail.addColorStop(.78, 'rgba(123, 220, 235, .43)');
    trail.addColorStop(1, color);
    context.beginPath();
    context.moveTo(tail.x, tail.y);
    context.lineTo(point.x, point.y);
    context.strokeStyle = trail;
    context.lineWidth = 1.6;
    context.stroke();
  }
  drawStar(context, point, color, index === 0 ? 3.8 : 2.8);

  const impact = (elapsed - impactTime) / 380;
  if (impact > 0 && impact < 1) {
    context.globalAlpha = (1 - impact) * .55;
    context.beginPath();
    context.arc(point.x, point.y, 3 + impact * 16, 0, TAU);
    context.strokeStyle = color;
    context.lineWidth = 1;
    context.stroke();
    context.globalAlpha = 1;
  }
}

function drawMovingStar(
  context: CanvasRenderingContext2D,
  star: typeof STARS[number],
  elapsed: number,
  project: (point: Point) => Point,
  index: number
): void {
  const point = project(starPosition(star, elapsed));
  context.beginPath();
  for (let sample = 6; sample >= 0; sample--) {
    const trail = project(starPosition(star, elapsed - sample * 37));
    context.lineTo(trail.x, trail.y);
  }
  context.lineWidth = 1.3;
  context.strokeStyle = index === 0 ? 'rgba(239, 255, 166, .48)' : 'rgba(137, 233, 218, .37)';
  context.stroke();
  drawStar(context, point, index === 0 ? '#efffa6' : '#bafbed', index === 0 ? 3.8 : 2.8);
}

function drawStar(context: CanvasRenderingContext2D, point: Point, color: string, radius: number): void {
  context.beginPath();
  context.arc(point.x, point.y, radius, 0, TAU);
  context.fillStyle = color;
  context.shadowColor = color;
  context.shadowBlur = radius * 4;
  context.fill();
  context.shadowBlur = 0;

  const arm = radius * 2.6;
  context.globalAlpha = .5;
  context.beginPath();
  context.moveTo(point.x - arm, point.y);
  context.lineTo(point.x + arm, point.y);
  context.moveTo(point.x, point.y - arm);
  context.lineTo(point.x, point.y + arm);
  context.strokeStyle = color;
  context.lineWidth = .75;
  context.stroke();
  context.globalAlpha = 1;
}

function drawClosedBalls(
  context: CanvasRenderingContext2D,
  centers: Point[],
  scale: number,
  elapsed: number
): void {
  const expansion = ease((elapsed - BALLS_START) / 1150);
  const radius = BALL_RADIUS * scale * expansion;
  if (!radius) {
    return;
  }
  const union = ease((elapsed - BALLS_START - 720) / 750);
  context.beginPath();
  for (const center of centers) {
    context.moveTo(center.x + radius, center.y);
    context.arc(center.x, center.y, radius, 0, TAU);
  }
  context.fillStyle = `rgba(160, 243, 174, ${mix(.15, .25, union)})`;
  context.fill();
  context.lineWidth = 1;
  context.strokeStyle = `rgba(169, 245, 202, ${mix(.66, .21, union)})`;
  context.stroke();

  if (union > 0) {
    context.beginPath();
    for (const center of centers) {
      addExposedArcs(context, center, centers, radius);
    }
    context.strokeStyle = `rgba(225, 255, 163, ${union})`;
    context.lineWidth = 2.2;
    context.shadowColor = '#bcf988';
    context.shadowBlur = 12 * union;
    context.stroke();
    context.shadowBlur = 0;
  }
}

function addExposedArcs(context: CanvasRenderingContext2D, center: Point, centers: Point[], radius: number): void {
  const covered: Array<{ start: number; end: number }> = [];
  for (const other of centers) {
    if (other === center) {
      continue;
    }
    const dx = other.x - center.x;
    const dy = other.y - center.y;
    const distance = Math.hypot(dx, dy);
    if (distance >= 2 * radius) {
      continue;
    }
    // On this arc, the circle boundary lies inside the neighboring ball.
    const halfArc = Math.acos(distance / (2 * radius));
    const start = (Math.atan2(dy, dx) - halfArc + TAU) % TAU;
    const end = start + 2 * halfArc;
    covered.push({ start, end: Math.min(end, TAU) });
    if (end > TAU) {
      covered.push({ start: 0, end: end - TAU });
    }
  }

  let visibleFrom = 0;
  for (const interval of covered.sort((a, b) => a.start - b.start)) {
    if (interval.start > visibleFrom) {
      addArc(context, center, radius, visibleFrom, interval.start);
    }
    visibleFrom = Math.max(visibleFrom, interval.end);
  }
  if (visibleFrom < TAU) {
    addArc(context, center, radius, visibleFrom, TAU);
  }
}

function addArc(context: CanvasRenderingContext2D, center: Point, radius: number, start: number, end: number): void {
  context.moveTo(center.x + radius * Math.cos(start), center.y + radius * Math.sin(start));
  context.arc(center.x, center.y, radius, start, end);
}
