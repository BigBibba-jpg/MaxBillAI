function setup() {
  createCanvas(600, 600);
  noStroke();
}

function draw() {
  background(220);

  let mx = mouseX;
  let my = mouseY;

  let t = frameCount * 0.02;

  // global interactive rotation field
  translate(width / 2, height / 2);
  rotate(map(mx, 0, width, -0.6, 0.6));
  translate(-width / 2, -height / 2);

  drawLayer(mx, my, t);
}

/* ---------- MAIN LAYER SYSTEM ---------- */
function drawLayer(mx, my, t) {

  fill(191, 60, 136);
  drawQuad(300,600, 300,500, 0,300, mx, my, t);
  drawQuad(100,300, 200,300, 300,0, mx, my, t);
  drawQuad(0,0, 300,0, 0,100, mx, my, t);
  drawQuad(300,200, 300,300, 600,300, mx, my, t);

  fill(0, 149, 199);
  drawQuad(300,500, 300,400, 0,300, mx, my, t);
  drawQuad(300,0, 400,0, 600,300, mx, my, t);
  drawQuad(200,300, 300,300, 300,0, mx, my, t);

  fill(217, 162, 1);
  drawQuad(400,300, 500,300, 300,600, mx, my, t);
  drawQuad(300,400, 300,300, 0,300, mx, my, t);

  fill(225, 78, 11);
  drawQuad(0,300, 100,300, 300,0, mx, my, t);
  drawQuad(300,100, 300,200, 600,300, mx, my, t);
}

/* ---------- INTERACTIVE QUAD ENGINE ---------- */
function drawQuad(x1,y1,x2,y2,x3,y3,mx,my,t) {

  let p1 = interact(x1,y1,mx,my,t,0);
  let p2 = interact(x2,y2,mx,my,t,1);
  let p3 = interact(x3,y3,mx,my,t,2);

  triangle(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
}

/* ---------- INTERACTION CORE ---------- */
function interact(x, y, mx, my, t, id) {

  let d = dist(x, y, mx, my);

  // strong proximity field
  let influence = map(d, 0, 250, 1.2, 0.02);

  // directional pull
  let dx = mx - x;
  let dy = my - y;

  // independent vertex behavior
  let phase = t + id * 10;

  let wobbleX = sin(phase) * 4;
  let wobbleY = cos(phase) * 4;

  return {
    x: x + dx * influence + wobbleX,
    y: y + dy * influence + wobbleY
  };
}