"use client";

import { useEffect, useRef } from "react";

type TechTextProps = {
  text: string;
  fontWeight?: number;
  fontSize?: number;
  reveal?: "letter" | "word" | "none";
  dashLength?: number;
  dashGap?: number;
  specks?: number;
  intro?: "none" | "fade" | "rise";
  introDuration?: number;
  clickKick?: boolean;
  guides?: boolean;
  fontFamily?: string;
  letterSpacing?: number;
  accentColor?: string;
  reach?: number;
  softness?: number;
  lineStyle?: "dashed" | "solid";
  strokeWidth?: number;
  speed?: number;
  bounce?: number;
  selection?: boolean;
  labels?: boolean;
  color?: string;
  align?: "left" | "center" | "right";
  draggable?: boolean;
  sweep?: boolean;
  className?: string;
};

type Dash = { x: number; y: number; letter: number; seed: number };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export default function TechText({
  text,
  fontWeight = 600,
  fontSize = 150,
  reveal = "letter",
  dashLength = 4,
  dashGap = 2,
  specks = 15,
  intro = "none",
  introDuration = 2,
  clickKick = false,
  guides = false,
  fontFamily = "",
  letterSpacing = 0,
  accentColor = "currentColor",
  reach = 200,
  softness = 0.7,
  lineStyle = "dashed",
  strokeWidth = 1.5,
  speed = 1,
  bounce = 0.4,
  selection = true,
  labels = false,
  color = "currentColor",
  align = "center",
  draggable = false,
  sweep = false,
  className,
}: TechTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef({ active: false, x: 0, y: 0, startX: 0, startY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !host || !ctx) return;

    const mask = document.createElement("canvas");
    const maskContext = mask.getContext("2d", { willReadFrequently: true });
    if (!maskContext) return;

    let width = 0, height = 0, pixelRatio = 1, effectiveSize = fontSize;
    let dashes: Dash[] = [];
    let glyphs: Array<{ char: string; x: number; width: number }> = [];
    let startedAt = performance.now();
    let frame = 0;
    let introFinished = false;
    let pointer = { x: -1000, y: -1000, active: false };
    let kick = { x: 0, y: 0, time: -10000 };
    let textOffset = { x: 0, y: 0 };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const activeReveal = reduceMotion ? "none" : reveal;
    let colorValue = "#f5f5f5", accentValue = "#fff0a6";

    const resolveColor = (value: string, fallback: string) => {
      if (value !== "currentColor") return value;
      return getComputedStyle(canvas).color || fallback;
    };

    const prepare = () => {
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      mask.width = Math.round(width * pixelRatio);
      mask.height = Math.round(height * pixelRatio);
      maskContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const family = fontFamily || getComputedStyle(canvas).fontFamily || "sans-serif";
      let size = fontSize;
      const measure = (fontSizeToMeasure: number) => {
        maskContext.font = `${fontWeight} ${fontSizeToMeasure}px ${family}`;
        const letterWidths = Array.from(text, (char) => char === " " ? fontSizeToMeasure * 0.34 : maskContext.measureText(char).width);
        return letterWidths.reduce((sum, item) => sum + item, 0) + Math.max(0, text.length - 1) * fontSizeToMeasure * letterSpacing;
      };
      const textWidth = measure(size);
      if (textWidth > width * 0.94) size *= (width * 0.94) / textWidth;
      effectiveSize = size;
      const totalWidth = measure(effectiveSize);
      maskContext.font = `${fontWeight} ${effectiveSize}px ${family}`;
      maskContext.clearRect(0, 0, width, height);
      maskContext.fillStyle = "#fff";
      maskContext.textBaseline = "middle";
      const xStart = align === "left" ? width * 0.03 : align === "right" ? width - totalWidth - width * 0.03 : (width - totalWidth) / 2;
      const baseline = height / 2 + effectiveSize * (intro === "rise" ? 0.12 : 0);
      glyphs = [];
      let cursor = xStart;
      for (const char of Array.from(text)) {
        const charWidth = char === " " ? effectiveSize * 0.34 : maskContext.measureText(char).width;
        glyphs.push({ char, x: cursor, width: charWidth });
        if (char !== " ") maskContext.fillText(char, cursor, baseline);
        cursor += charWidth + effectiveSize * letterSpacing;
      }

      const image = maskContext.getImageData(0, 0, mask.width, mask.height).data;
      dashes = [];
      const step = Math.max(2, dashLength + dashGap);
      let glyphIndex = 0;
      for (let py = effectiveSize * 0.08; py < height - effectiveSize * 0.08; py += step) {
        for (let px = xStart; px < xStart + totalWidth; px += step) {
          const sampleX = Math.floor(px * pixelRatio), sampleY = Math.floor(py * pixelRatio);
          if (sampleX < 0 || sampleY < 0 || sampleX >= mask.width || sampleY >= mask.height) continue;
          const alpha = image[(sampleY * mask.width + sampleX) * 4 + 3];
          if (alpha < 96) continue;
          while (glyphIndex < glyphs.length - 1 && px > glyphs[glyphIndex].x + glyphs[glyphIndex].width + effectiveSize * letterSpacing) glyphIndex++;
          dashes.push({ x: px, y: py, letter: glyphIndex, seed: Math.sin(px * 12.9898 + py * 78.233) * 43758.5453 % 1 });
        }
      }
      colorValue = resolveColor(color, "#f5f5f5");
      accentValue = resolveColor(accentColor, "#fff0a6");
      startedAt = performance.now();
      introFinished = reduceMotion || introDuration <= 0;
      render(startedAt);
    };

    const render = (now: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const elapsed = Math.max(0, (now - startedAt) / 1000 * Math.max(0.1, speed));
      const charCount = Math.max(1, glyphs.length);
      const letterDelay = reveal === "letter" ? Math.max(0, introDuration * 0.58 / charCount) : reveal === "word" ? introDuration * 0.16 : 0;
      const letterDuration = Math.max(0.08, introDuration * (reveal === "none" ? 1 : 0.5));
      const kickAge = (now - kick.time) / 1000;
      const kickPower = kickAge >= 0 && kickAge < 1.1 ? Math.sin(Math.PI * kickAge / 1.1) * bounce * 18 : 0;
      const pointerRadius = Math.max(1, reach);

      for (const dash of dashes) {
        const letterProgress = activeReveal === "none" ? 1 : clamp((elapsed - dash.letter * letterDelay) / letterDuration, 0, 1);
        if (letterProgress <= 0) continue;
        const pointX = dash.x + textOffset.x, pointY = dash.y + textOffset.y;
        const dx = pointX - pointer.x, dy = pointY - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const influence = pointer.active && distance < pointerRadius ? Math.pow(1 - distance / pointerRadius, 1 / Math.max(0.05, softness)) : 0;
        const kickDx = pointX - kick.x, kickDy = pointY - kick.y;
        const kickDistance = Math.max(1, Math.sqrt(kickDx * kickDx + kickDy * kickDy));
        const kickInfluence = kickPower ? Math.pow(clamp(1 - kickDistance / pointerRadius, 0, 1), 2) * kickPower : 0;
        const wiggle = influence * Math.sin(now / 135 + dash.seed * 20) * 3;
        const drawX = pointX + (influence * dx / Math.max(1, distance) * 12) + (kickInfluence * kickDx / kickDistance) + wiggle;
        const drawY = pointY + (influence * dy / Math.max(1, distance) * 12) + (kickInfluence * kickDy / kickDistance);
        const alpha = intro === "fade" ? letterProgress : 0.56 + letterProgress * 0.44;
        const sweepX = width * clamp(elapsed / Math.max(0.1, introDuration), 0, 1);
        const highlighted = influence > 0.18 || (sweep && !introFinished && Math.abs(drawX - sweepX) < 9) || Math.abs(dash.seed) > 0.997;
        ctx.globalAlpha = alpha * (highlighted ? 1 : 0.78);
        ctx.strokeStyle = highlighted ? accentValue : colorValue;
        ctx.lineWidth = highlighted ? strokeWidth * 1.4 : strokeWidth;
        ctx.lineCap = "round";
        ctx.beginPath();
        if (lineStyle === "dashed") {
          ctx.moveTo(drawX - dashLength / 2, drawY);
          ctx.lineTo(drawX + dashLength / 2, drawY + Math.sin(dash.seed * 15) * 0.5);
        } else {
          ctx.arc(drawX, drawY, Math.max(0.6, strokeWidth / 2), 0, Math.PI * 2);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      for (let index = 0; index < specks; index++) {
        const seed = index * 2.399963;
        const speckX = ((Math.sin(seed * 13.7) * 0.5 + 0.5) * width);
        const speckY = ((Math.sin(seed * 7.3 + 1.2) * 0.5 + 0.5) * height);
        const nearText = Math.abs(speckY - height / 2) < effectiveSize * 0.64 && speckX > width * 0.08 && speckX < width * 0.92;
        if (nearText) continue;
        ctx.globalAlpha = 0.28 + (index % 3) * 0.12;
        ctx.fillStyle = index % 4 === 0 ? accentValue : colorValue;
        ctx.beginPath();
        ctx.arc(speckX, speckY, index % 5 === 0 ? 1.5 : 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (labels && effectiveSize > 52) {
        ctx.font = `500 ${Math.max(7, effectiveSize * 0.065)}px ${fontFamily || "sans-serif"}`;
        ctx.fillStyle = accentValue;
        ctx.globalAlpha = 0.45;
        glyphs.forEach(({ char, x }) => { if (char !== " ") ctx.fillText(char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"), x + textOffset.x, height / 2 + effectiveSize * 0.55 + textOffset.y); });
        ctx.globalAlpha = 1;
      }
      if (guides) {
        ctx.strokeStyle = "rgba(255,240,166,.22)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, height / 2); ctx.lineTo(width, height / 2); ctx.stroke();
      }
      if (!introFinished && elapsed >= introDuration) introFinished = true;
      const animating = (!reduceMotion && !introFinished) || (!reduceMotion && pointer.active) || (!reduceMotion && Boolean(kickPower)) || (!reduceMotion && dragRef.current.active);
      if (animating) frame = requestAnimationFrame(render);
      else frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, active: true };
      if (dragRef.current.active && draggable) {
        textOffset = { x: event.clientX - dragRef.current.startX, y: event.clientY - dragRef.current.startY };
      }
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onPointerLeave = () => {
      pointer.active = false;
      if (dragRef.current.active) {
        dragRef.current.active = false;
        textOffset = { x: 0, y: 0 };
      }
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (reduceMotion) return;
      if (draggable) {
        dragRef.current = { active: true, x: textOffset.x, y: textOffset.y, startX: event.clientX - textOffset.x, startY: event.clientY - textOffset.y };
        canvas.setPointerCapture(event.pointerId);
      }
      if (clickKick) {
        const bounds = canvas.getBoundingClientRect();
        kick = { x: event.clientX - bounds.left - textOffset.x, y: event.clientY - bounds.top - textOffset.y, time: performance.now() };
      }
      if (!frame) frame = requestAnimationFrame(render);
    };
    const observer = new ResizeObserver(prepare);
    observer.observe(host);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("pointerdown", onPointerDown);
    prepare();

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [text, fontWeight, fontSize, reveal, dashLength, dashGap, specks, intro, introDuration, clickKick, guides, fontFamily, letterSpacing, accentColor, reach, softness, lineStyle, strokeWidth, speed, bounce, labels, color, align, draggable, sweep]);

  return <canvas
    ref={canvasRef}
    aria-hidden="true"
    className={className}
    style={{ display: "block", width: "100%", height: "100%", touchAction: "pan-y", userSelect: selection ? "text" : "none", cursor: draggable ? "grab" : clickKick ? "pointer" : "default" }}
  />;
}
