const anatomyWidth = 400;
const anatomyHeight = 500;

const bodyOutline = "M200 24 C159 24 137 55 138 85 C124 83 124 103 139 113 C142 130 151 145 165 153 L164 159 C153 168 133 171 114 181 C94 191 87 210 81 237 L63 316 L49 363 C44 380 47 390 55 394 C57 404 63 407 68 399 C74 403 80 394 82 381 L93 349 L122 253 C125 279 128 309 128 340 C125 367 122 398 126 437 L131 461 L175 461 Q188 456 200 439 Q212 456 225 461 L269 461 L274 437 C278 398 275 367 272 340 C272 309 275 279 278 253 L307 349 L318 381 C320 394 326 403 332 399 C337 407 343 404 345 394 C353 390 356 380 351 363 L337 316 L319 237 C313 210 306 191 286 181 C267 171 247 168 236 159 L235 153 C249 145 258 130 261 113 C276 103 276 83 262 85 C263 55 241 24 200 24 Z";
const brainOutline = "M177 79 C164 77 163 65 170 60 C170 51 179 46 188 48 C194 41 204 42 211 47 C220 45 227 49 230 57 C238 62 236 73 229 77 C222 85 211 86 203 82 C195 88 183 86 177 79 Z";
const salivaGlands = "M152 111 C147 102 154 97 161 100 C169 103 175 109 172 116 C166 123 156 120 152 111 Z M248 111 C253 102 246 97 239 100 C231 103 225 109 228 116 C234 123 244 120 248 111 Z";
const gallbladderOutline = "M173 287 C167 291 167 300 173 301 C181 302 185 293 183 285 L181 280 Q177 280 173 287 Z";

const anatomyRegions = {
  brain: [brainOutline],
  "salivary-glands": [salivaGlands],
  mouth: ["M179 120 Q200 124 221 120 Q217 141 200 142 Q184 139 179 120 Z"],
  esophagus: ["M200 140 C198 161 201 178 200 199 S199 240 202 253 Q205 267 228 273", 13],
  lungs: ["M187 191 C173 175 157 193 148 215 Q137 237 146 254 Q163 267 186 248 Q192 235 187 191 Z M213 191 C228 177 245 193 254 215 Q264 238 255 253 Q239 267 215 248 Q208 231 213 191 Z"],
  heart: ["M216 224 Q224 210 234 221 Q251 236 225 255 Q206 252 201 237 Q197 221 216 224 Z"],
  kidneys: ["M145 292 C135 285 124 298 124 313 Q123 328 133 334 Q146 338 150 325 Q144 320 151 315 Q158 302 145 292 Z M255 292 C265 285 276 298 276 313 Q277 328 267 334 Q254 338 250 325 Q256 320 249 315 Q242 302 255 292 Z"],
  pancreas: ["M214 284 Q240 290 253 298 Q265 307 251 312 L207 318 Q186 316 200 305 Z"],
  liver: ["M141 254 Q163 241 187 252 Q211 256 219 270 Q216 287 194 290 Q183 289 172 300 Q152 304 142 295 Q132 277 141 254 Z"],
  gallbladder: [gallbladderOutline],
  stomach: ["M228 255 Q244 236 262 249 Q286 265 273 293 Q265 308 248 307 Q238 306 228 318 L216 309 Q223 293 232 289 Q214 287 214 277 Q214 267 228 255 Z"],
  duodenum: ["M226 312 Q210 318 197 321 Q168 321 166 345", 15],
  "small-intestine": ["M166 345 Q189 335 223 345 Q248 354 221 364 Q201 370 172 358 Q151 367 177 379 Q203 388 230 375 Q249 385 225 396 Q203 405 180 390 Q162 385 149 402", 16],
  colon: ["M144 405 Q133 393 137 370 L140 341 Q141 328 157 328 Q198 333 238 328 Q259 326 261 343 L263 397 Q258 414 234 414 Q200 411 200 437", 21],
  rectum: ["M200 435 L200 452", 18],
  skin: ["M304 294 L328 372", 13],
  eyes: ["M158 98 Q168 89 178 98 Q168 107 158 98 Z M222 98 Q232 89 242 98 Q232 107 222 98 Z"],
  teeth: ["M186 123 Q199 125 214 123 L211 127 Q201 130 190 127 Z"],
  vessels: ["M115 210 Q103 230 97 257 Q92 285 83 311 L72 347 M92 280 Q104 299 93 322", 4],
  "arm-tissue": ["M313 338 Q321 338 325 347 L336 373 Q337 383 330 386 Q323 381 319 373 L309 347 Q306 340 313 338 Z"],
  bone: ["M225 411 C221 405 225 398 232 401 L241 406 C248 400 256 408 254 415 Q251 419 245 420 L246 448 Q246 452 249 458 L232 458 Q235 449 234 443 L233 420 Q227 420 225 411 Z"],
  "bone-marrow": ["M143 419 Q156 412 174 427", 9],
  ureters: ["M144 317 Q157 332 163 355 Q168 382 189 418 M256 317 Q243 332 237 355 Q232 382 211 418", 5.5],
  "leg-muscle": ["M146 408 Q159 398 174 409 Q185 423 176 443 Q171 452 158 453 Q142 450 140 435 Q139 419 146 408 Z"],
  muscle: ["M87 275 Q98 271 102 285 L90 333 Q82 349 73 340 Q67 334 72 317 Z M309 275 Q300 270 296 285 L309 333 Q317 349 326 340 Q331 332 326 315 Z"],
  adipose: ["M242 414 Q260 409 269 424 Q266 442 252 443 Q238 440 239 427 Z"],
};

const anatomyRoleColors = { source: "#7c3fa2", response: "#007a6c", focus: "#9b641a" };
const highlightPaths = new Map(Object.entries(anatomyRegions).map(([id, [path, width]]) => [id, { path: new Path2D(path), width }]));

// Use the drawn silhouettes as a keep-clear area for diagram labels.
function organLabelMask(ids) {
  const width = anatomyWidth / 2;
  const height = anatomyHeight / 2;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.scale(0.5, 0.5);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const id of ids) {
    const region = highlightPaths.get(id);
    if (!region) continue;
    if (!region.width) ctx.fill(region.path);
    ctx.lineWidth = (region.width ?? 0) + 10;
    ctx.stroke(region.path);
  }
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const stride = width + 1;
  const totals = new Uint32Array(stride * (height + 1));
  for (let y = 0; y < height; y += 1) {
    let row = 0;
    for (let x = 0; x < width; x += 1) {
      row += Number(pixels[(y * width + x) * 4 + 3] > 0);
      totals[(y + 1) * stride + x + 1] = totals[y * stride + x + 1] + row;
    }
  }
  return ({ left, top, right, bottom }, scale) => {
    const toIndex = (value, end, round) => Math.max(0, Math.min(end, round(value / (scale * 2))));
    const x1 = toIndex(left, width, Math.floor);
    const x2 = toIndex(right, width, Math.ceil);
    const y1 = toIndex(top, height, Math.floor);
    const y2 = toIndex(bottom, height, Math.ceil);
    return totals[y2 * stride + x2] - totals[y1 * stride + x2] - totals[y2 * stride + x1] + totals[y1 * stride + x1];
  };
}

function measurePath(points) {
  const distances = [0];
  for (let index = 1; index < points.length; index += 1) {
    const [x, y] = points[index];
    const [previousX, previousY] = points[index - 1];
    distances.push(distances[index - 1] + Math.hypot(x - previousX, y - previousY));
  }
  return distances;
}

function pointOnPath({ points, distances }, progress) {
  const distance = distances.at(-1) * progress;
  let segment = 1;
  while (segment < points.length - 1 && distances[segment] < distance) segment += 1;
  const ratio = (distance - distances[segment - 1]) / (distances[segment] - distances[segment - 1]);
  const [fromX, fromY] = points[segment - 1];
  const [toX, toY] = points[segment];
  return { x: fromX + (toX - fromX) * ratio, y: fromY + (toY - fromY) * ratio, segment };
}

function createDiagramLabel(text, controls, accessibleName) {
  const label = document.createElement("button");
  label.type = "button";
  label.className = "route-label";
  label.textContent = text;
  label.setAttribute("aria-controls", controls);
  if (accessibleName) label.setAttribute("aria-label", accessibleName);
  return label;
}

const labelDirections = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
const labelGaps = [6, 16, 30, 48, 70, 102, 147, 210];

function layoutAnatomyLabels(items, { bounds, scale, labelMask, markers }) {
  // Measure all labels before writing positions so the layout doesn't need to reflow for each label.
  const sizes = items.map(({ label }) => [label.offsetWidth / 2, label.offsetHeight / 2]);
  const reserved = [...markers];
  const meets = (box, other) => box.left < other.right + 3 && box.right > other.left - 3
    && box.top < other.bottom + 3 && box.bottom > other.top - 3;
  const fit = (value, min, max) => min <= max ? Math.max(min, Math.min(max, value)) : (min + max) / 2;

  for (const [index, { label, entry, anchors, side, avoid }] of items.entries()) {
    const [halfWidth, halfHeight] = sizes[index];
    if (!halfWidth || !halfHeight) continue;
    let best;
    const consider = (anchor, dx, dy, sideBias = 0) => {
      const x = fit(anchor.x + dx, bounds.left + halfWidth + 7, bounds.right - halfWidth - 7);
      const y = fit(anchor.y + dy, bounds.top + halfHeight + 7, bounds.bottom - halfHeight - 7);
      const box = { left: x - halfWidth, right: x + halfWidth, top: y - halfHeight, bottom: y + halfHeight };
      const covered = labelMask(box, scale);
      const collision = reserved.some((other) => meets(box, other));
      const crossed = avoid.some((point) => point.x > box.left && point.x < box.right && point.y > box.top && point.y < box.bottom);
      const cost = Math.hypot(x - anchor.x, y - anchor.y) + anchor.bias + sideBias
        + (covered ? 5000 + covered : 0) + (collision ? 2000 : 0) + (crossed ? 30 : 0);
      if (!best || cost < best.cost) best = { anchor, x, y, box, cost };
    };
    for (const anchor of anchors) {
      if (entry) consider(anchor, 0, 0);
      for (const gap of labelGaps) {
        for (const [horizontal, vertical] of labelDirections) {
          const wrongSide = side && horizontal !== 0 && horizontal !== (side === "left" ? -1 : 1);
          consider(anchor, horizontal * (halfWidth + gap), vertical * (halfHeight + gap), wrongSide ? 12 : 0);
        }
      }
    }
    reserved.push(best.box);
    const dx = best.x - best.anchor.x;
    const dy = best.y - best.anchor.y;
    const length = Math.hypot(dx, dy);
    const distanceToEdge = Math.min(halfWidth / Math.abs(dx), halfHeight / Math.abs(dy), 1) * length;
    if (entry) {
      entry.style.left = best.anchor.x + "px";
      entry.style.top = best.anchor.y + "px";
    }
    label.style.setProperty("--label-dx", dx + "px");
    label.style.setProperty("--label-dy", dy + "px");
    label.style.setProperty("--label-leader", Math.max(0, length - distanceToEdge) + "px");
    label.style.setProperty("--label-angle", Math.atan2(dy, dx) + "rad");
  }
}

function drawOrganHighlights(ctx, roleMap, progress, outlineColor) {
  ctx.save();
  for (const [id, role] of roleMap) {
    const region = highlightPaths.get(id);
    if (!region) continue;
    const { path, width } = region;
    const strength = role === "response" ? Math.min(1, 0.5 + progress * 1.6) : 1;
    const color = outlineColor ?? anatomyRoleColors[role];
    const borderWidth = outlineColor ? 5.2 : 3.6;
    ctx.strokeStyle = "#faffff";
    ctx.lineWidth = (width ?? 0) + borderWidth + (width ? 3 : 2.8);
    ctx.globalAlpha = 0.9 * strength;
    ctx.stroke(path);
    ctx.strokeStyle = color;
    ctx.lineWidth = (width ?? 0) + borderWidth;
    ctx.stroke(path);
    if (outlineColor) {
      // Keep the shared anatomy colors visible through the annotation canvas.
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      if (width) {
        ctx.lineWidth = width;
        ctx.stroke(path);
      } else {
        ctx.fill(path);
      }
      ctx.restore();
    } else if (width) {
      ctx.globalAlpha = 0.95;
      ctx.strokeStyle = role === "source" ? "#ead8f2" : role === "response" ? "#d2f4e8" : "#ffefd1";
      ctx.lineWidth = width - 1.5;
      ctx.stroke(path);
    } else {
      ctx.globalAlpha = 0.24 * strength;
      ctx.fillStyle = color;
      ctx.fill(path);
    }
  }
  ctx.restore();
}

function drawAnatomyArrow(ctx, points, color, dashed = false, width = 2.5) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.lineWidth = width + 2.5;
  ctx.strokeStyle = "#fffdf0";
  ctx.stroke();
  ctx.setLineDash(dashed ? [width * 1.2, width * 2] : []);
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.setLineDash([]);

  const [tipX, tipY] = points.at(-1);
  const [prevX, prevY] = points.at(-2);
  ctx.translate(tipX, tipY);
  ctx.rotate(Math.atan2(tipY - prevY, tipX - prevX));
  ctx.beginPath();
  ctx.moveTo(-7, -4);
  ctx.lineTo(0, 0);
  ctx.lineTo(-7, 4);
  ctx.stroke();
  ctx.restore();
}

function anatomyContext(canvas) {
  const scale = Math.min(window.devicePixelRatio || 1, 2) * 1.4;
  canvas.width = Math.round(anatomyWidth * scale);
  canvas.height = Math.round(anatomyHeight * scale);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(canvas.width / anatomyWidth, 0, 0, canvas.height / anatomyHeight, 0, 0);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  return ctx;
}

function drawAnatomy(ctx) {
  function shape(d, fill, stroke, width = 2.4) {
    const path = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(path);
    }
  }

  function oval(x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  const face = "#506778";
  const shell = ctx.createLinearGradient(80, 28, 319, 461);
  shell.addColorStop(0, "#b9e6ed55");
  shell.addColorStop(0.58, "#a1d3e141");
  shell.addColorStop(1, "#83adc858");

  oval(200, 472, 105, 9, "#557b8c15");
  shape(bodyOutline, shell, "#6c99aa", 2.8);
  shape("M148 74 C153 48 170 35 198 33 M115 193 Q98 212 92 242 M285 193 Q302 212 308 242 M134 357 Q130 396 137 446 M266 357 Q270 396 263 446", null, "#ffffffc2", 2.4);
  shape("M165 160 Q183 177 198 180 Q218 174 235 160 M113 211 Q145 204 165 187 M287 211 Q255 204 235 187", null, "#76a8b965", 1.8);
  shape("M60 387 L65 372 M70 390 L76 376 M340 387 L335 372 M330 390 L324 376", null, "#76a8b9a0", 1.7);
  shape(brainOutline, "#d5b7da", "#9674a3", 2);
  shape("M188 53 Q178 59 185 66 M198 49 Q205 56 200 63 Q194 68 202 76 M215 55 Q225 62 215 69 M178 72 Q188 69 190 76 M221 72 Q215 79 208 77", null, "#ad8bb866", 2.4);
  shape("M156 91 Q166 86 175 90 M225 90 Q234 86 244 91", null, face, 2);
  oval(168, 98, 3, 4.4, face);
  oval(232, 98, 3, 4.4, face);
  shape("M200 97 L196 111 Q200 113 205 110", null, "#668596a8", 1.7);
  shape("M136 91 Q130 96 137 105 M264 91 Q270 96 263 105", null, "#7095a5", 1.6);
  shape(salivaGlands, "#80cbd4bd", "#5d9aa8", 1.5);
  shape("M168 111 Q177 112 186 125 M232 111 Q223 112 214 125", null, "#71aeb99c", 2);
  shape(anatomyRegions.mouth[0], "#875568", "#654252", 2);
  shape("M186 123 Q199 125 214 123 L211 127 Q201 130 190 127 Z", "#fff7e6");
  shape("M191 137 Q202 130 212 136 Q204 143 194 140 Z", "#e191a5");

  // Lungs, heart and kidneys sit behind the digestive tract.
  shape(anatomyRegions.lungs[0], "#f2a6b3", "#ab687b");
  shape("M175 195 Q158 209 154 231 M228 195 Q246 208 249 229", null, "#f8cfce", 5);
  shape("M192 204 L174 222 M209 204 L227 220 M174 222 L163 226 M227 220 L239 227", null, "#bd7084", 3.2);
  shape(anatomyRegions["heart"][0], "#e87787", "#a34a67");
  shape("M211 228 Q206 228 206 234", null, "#f8b4b7", 3);
  shape(anatomyRegions["kidneys"][0], "#c981a3", "#94587e");
  shape("M131 305 Q130 315 134 321 M270 305 Q271 315 267 321", null, "#eab5c7", 3.5);

  // Digestive tract. The playback uses the same 400 × 500 coordinate space.
  shape(anatomyRegions["esophagus"][0], null, "#9f5b63", 14);
  shape(anatomyRegions["esophagus"][0], null, "#ec9e94", 9);
  shape(anatomyRegions["pancreas"][0], "#f4c674", "#aa7f50");
  shape("M213 310 L242 303", null, "#ffe9aa", 4);
  shape(anatomyRegions["liver"][0], "#c67988", "#8d4e67");
  shape(gallbladderOutline, "#a2bb6f", "#66804c", 2.2);
  shape("M179 287 Q184 297 184 307 L182 319", null, "#8ca25a", 3);
  shape("M148 261 Q170 253 182 260", null, "#e7a7ae", 4);
  shape(anatomyRegions["stomach"][0], "#f5a28b", "#ac635f");
  shape("M252 254 Q270 261 269 275", null, "#ffd2ac", 4.5);
  shape(anatomyRegions["duodenum"][0], null, "#ae6e60", 17);
  shape(anatomyRegions["duodenum"][0], null, "#f7ba98", 11.4);

  const small = anatomyRegions["small-intestine"][0];
  shape(small, null, "#ad6c64", 18);
  shape(small, null, "#ffbf9c", 12);
  shape("M182 346 Q207 341 219 350 M215 379 Q227 379 232 384 M162 366 Q167 373 179 377", null, "#ffdbba", 3);
  const colon = "M144 405 Q133 393 137 370 L140 341 Q141 328 157 328 Q198 333 238 328 Q259 326 261 343 L263 397 Q258 414 234 414 Q200 411 200 437 L200 453";
  shape(colon, null, "#655475", 25);
  shape(colon, null, "#b49bcb", 19);
  shape("M151 329 Q173 330 187 331 M218 331 Q235 327 244 330 M262 352 L262 367 M138 370 L137 389 M255 405 Q249 411 238 412 M202 430 L200 444", null, "#d9c8e7", 4);
  shape("M146 406 Q139 418 145 423", null, "#80688e", 5);
  oval(200, 454, 6.3, 4.5, "#785c82");
}

for (const canvas of document.querySelectorAll(".anatomy-base")) {
  drawAnatomy(anatomyContext(canvas));
}

function drawLessonAnatomy(ctx, illustration) {
  function outline(d, fill, stroke, width) {
    const path = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke(path);
  }

  if (illustration === "urinary") {
    outline("M135 320 Q149 371 200 427 M264 320 Q248 373 200 427 M200 432 L200 462", null, "#f9e4a4", 10);
    outline("M183 416 Q200 410 217 416 Q219 432 208 437 Q200 441 192 437 Q181 432 183 416 Z", "#ffedb0", "#ae7b27", 2.8);
    return;
  }

  if (illustration === "airway") {
    outline("M210 132 Q208 160 219 186 Q229 194 243 208 M219 186 Q196 190 167 208", null, "#d8d2f4", 9);
    return;
  }

  outline("M87 275 Q98 271 102 285 L90 333 Q82 349 73 340 Q67 334 72 317 Z M309 275 Q300 270 296 285 L309 333 Q317 349 326 340 Q331 332 326 315 Z", "#f2aa92", "#a96a5c", 2.3);
  outline("M91 281 L77 331 M97 287 L84 331 M305 282 L322 331 M301 288 L316 330", null, "#d78070", 2);
  if (illustration === "stores") {
    for (const [x, y, radius] of [[243, 422, 6], [253, 421, 6], [248, 431, 7], [258, 430, 5], [254, 439, 5]]) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = "#ffe6a3";
      ctx.fill();
      ctx.strokeStyle = "#bd9047";
      ctx.stroke();
    }
  }
}
