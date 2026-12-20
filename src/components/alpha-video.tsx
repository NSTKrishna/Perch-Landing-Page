"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { cn } from "@/lib/cn";
import { useRecordingsPaused } from "./recordings";

// The recordings of Perch have transparent backgrounds. Browsers do not agree on a
// transparent video format, so each clip is a plain H.264 file with two halves: the
// matte on top, the colour underneath (see scripts/make-media.mjs). This file draws the
// two halves back into one transparent picture on a canvas, frame by frame.

// ---- Drawing ---------------------------------------------------------------

const VERTEX = `
attribute vec2 corner;
varying vec2 uv;
void main() {
  uv = vec2(corner.x * 0.5 + 0.5, 0.5 - corner.y * 0.5);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D frame;
varying vec2 uv;
void main() {
  float matte = texture2D(frame, vec2(uv.x, uv.y * 0.5)).g;
  vec3 colour = texture2D(frame, vec2(uv.x, uv.y * 0.5 + 0.5)).rgb;
  // Compression leaves faint noise in pure black and pure white. Stretching the matte
  // slightly past both ends removes it, so empty areas stay completely clear.
  float alpha = clamp((matte - 0.06) / 0.88, 0.0, 1.0);
  gl_FragColor = vec4(min(colour, vec3(alpha)), alpha);
}`;

type Painter = { draw(video: HTMLVideoElement): void; dispose(): void };

function createPainter(canvas: HTMLCanvasElement): Painter | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl || gl.isContextLost()) return null;

  const shader = (type: number, source: string) => {
    const made = gl.createShader(type);
    if (!made) return null;
    gl.shaderSource(made, source);
    gl.compileShader(made);
    return made;
  };
  const vertex = shader(gl.VERTEX_SHADER, VERTEX);
  const fragment = shader(gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const corners = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(0, 0, 0, 0);

  return {
    draw(video) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(corners);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
}

/**
 * Keeps `canvas` showing the current frame of a stacked clip playing in `video`.
 * Returns true once a frame has been drawn; until then the caller shows a still.
 * Without WebGL it simply never becomes true and the still stays.
 */
export function useStackedVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  enabled = true,
) {
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !video || !canvas) return;

    let painter: Painter | null = null;
    let unusable = false;
    let lost = false;
    let shown = false;
    let lastTime = -1;
    let frame = 0;
    let firstLook = 0;
    // Older Safari and Firefox lack it; they repaint once per screen frame instead.
    const byVideoFrame = typeof video.requestVideoFrameCallback === "function";

    const paint = () => {
      if (unusable || lost || video.readyState < 2 || video.videoWidth === 0) return;
      if (!painter) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight / 2;
        painter = createPainter(canvas);
        if (!painter) {
          unusable = true;
          return;
        }
      }
      painter.draw(video);
      lastTime = video.currentTime;
      if (!shown) {
        shown = true;
        setDrawn(true);
      }
    };

    const tick = () => {
      if (byVideoFrame || video.currentTime !== lastTime) paint();
      wait();
    };
    const wait = () => {
      frame = byVideoFrame ? video.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      painter = null;
      shown = false;
      setDrawn(false);
    };
    const onRestored = () => {
      lost = false;
      paint();
    };

    video.addEventListener("loadeddata", paint);
    video.addEventListener("seeked", paint);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    firstLook = requestAnimationFrame(paint);
    wait();

    return () => {
      if (byVideoFrame) video.cancelVideoFrameCallback(frame);
      else cancelAnimationFrame(frame);
      cancelAnimationFrame(firstLook);
      video.removeEventListener("loadeddata", paint);
      video.removeEventListener("seeked", paint);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      painter?.dispose();
    };
  }, [enabled, videoRef, canvasRef]);

  return drawn;
}

// ---- A looping clip --------------------------------------------------------

type AlphaVideoProps = {
  /** The stacked clip, e.g. /media/approval.mp4 */
  src: string;
  /** Its first frame as a transparent image, shown until the clip is drawing. */
  poster: string;
  /** Size of the picture in CSS pixels at full size. */
  width: number;
  height: number;
  /** What the recording shows, for people who cannot see it. */
  label: string;
  className?: string;
};

/**
 * A recording that loops while it is on screen. It stops with the page's pause switch
 * (see recordings.tsx); with reduced motion it stays on its first frame, and is not even
 * fetched, until the visitor presses play.
 */
export function AlphaVideo({ src, poster, width, height, label, className }: AlphaVideoProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paused = useRecordingsPaused();
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const drawn = useStackedVideo(videoRef, canvasRef, near);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const approach = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          approach.disconnect();
        }
      },
      { rootMargin: "60% 0px" },
    );
    const visible = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setOnScreen(entry.intersectionRatio >= 0.3);
      },
      { threshold: [0, 0.3, 0.6] },
    );
    approach.observe(box);
    visible.observe(box);
    return () => {
      approach.disconnect();
      visible.disconnect();
    };
  }, []);

  const shouldPlay = near && onScreen && !paused;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) {
      // A refusal (low power mode, for one) leaves the still in place, which is the
      // right thing to show.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label={label}
      className={cn("relative", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <img
        src={poster}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={cn("absolute inset-0 size-full select-none", drawn && "invisible")}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn("absolute inset-0 size-full", !drawn && "invisible")}
      />
      <video
        ref={videoRef}
        src={near ? src : undefined}
        muted
        loop
        playsInline
        preload={paused ? "none" : "auto"}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 size-px opacity-0"
      />
    </div>
  );
}
