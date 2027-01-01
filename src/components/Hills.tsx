"use client";
import { useEffect, useRef } from "react";

export function Hills() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      gl = canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
      });
    if (!gl) return;
    const program = gl.createProgram()!;
    function attach(type: number, src: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      gl!.attachShader(program, shader);
      gl!.deleteShader(shader);
    }
    attach(
      gl.VERTEX_SHADER,
      "attribute vec2 p; varying vec2 uv; void main(){uv=vec2(.5+.5*p.x,.5-.5*p.y); gl_Position=vec4(p,0.,1.);}",
    );
    attach(
      gl.FRAGMENT_SHADER,
      `precision mediump float;
 varying vec2 uv; uniform sampler2D a,b; uniform float t;
 void main(){
 vec3 c=mix(texture2D(a,uv),texture2D(b,uv),t).rgb;
 float m=max(c.r,c.g),opacity=1.-smoothstep(.05,.26,c.b-m);
 c.b=min(c.b,m+.02);gl_FragColor=vec4(c*opacity,opacity);
 }`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1i(gl.getUniformLocation(program, "b"), 1);
    const t = gl.getUniformLocation(program, "t");
    const frames: WebGLTexture[] = [];
    const temp = document.createElement("canvas"),
      ctx = temp.getContext("2d")!;
    temp.width = innerWidth < 850 ? 768 : 1440;
    temp.height = Math.round((temp.width * 3) / 7);
    function upload(source: CanvasImageSource) {
      ctx.drawImage(source, 0, 0, temp.width, temp.height);
      const tex = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, tex);
      for (const key of [gl!.TEXTURE_WRAP_S, gl!.TEXTURE_WRAP_T])
        gl!.texParameteri(gl!.TEXTURE_2D, key, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
      gl!.texImage2D(
        gl!.TEXTURE_2D,
        0,
        gl!.RGBA,
        gl!.RGBA,
        gl!.UNSIGNED_BYTE,
        temp,
      );
      return tex;
    }
    const video = document.createElement("video"),
      still = new Image(),
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let poster: WebGLTexture | undefined,
      raf = 0,
      callback = 0,
      last = -1,
      x = 0.5,
      y = 0.5,
      u = 0.5,
      v = 0.5,
      visible = true,
      disposed = false;
    function move(e: PointerEvent) {
      x = e.clientX / innerWidth;
      y = e.clientY / innerHeight;
    }
    let lastDraw = -100;
    function render(now: number) {
      if (!poster || disposed) return;
      const animate = !motion.matches && visible;
      if (animate && now - lastDraw < 30) {
        raf = requestAnimationFrame(render);
        return;
      }
      lastDraw = now;
      const list =
        animate && video.ended && frames.length > 1 ? frames : [poster];
      u +=
        (x +
          0.055 * Math.sin(now * 0.001) +
          0.035 * Math.sin(now * 0.0023) -
          u) *
        0.075;
      v += (y - v) * 0.075;
      const index = Math.max(0, Math.min(1, u)) * (list.length - 1);
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, list[Math.floor(index)]);
      gl!.activeTexture(gl!.TEXTURE1);
      gl!.bindTexture(gl!.TEXTURE_2D, list[Math.ceil(index)]);
      gl!.uniform1f(t, index % 1);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      canvas.style.background = "none";
      canvas.style.transform = animate
        ? "translate(" + (0.5 - u) * 2.4 + "em," + (0.5 - v) + "em)"
        : "none";
      if (animate) raf = requestAnimationFrame(render);
    }
    function sample() {
      if (disposed) return;
      if (video.currentTime - last >= 0.114 && frames.length < 42) {
        frames.push(upload(video));
        last = video.currentTime;
      }
      if (!video.ended) callback = video.requestVideoFrameCallback(sample);
    }
    function start() {
      cancelAnimationFrame(raf);
      if (!poster) return;
      if (
        !motion.matches &&
        "requestVideoFrameCallback" in video &&
        !video.getAttribute("src")
      ) {
        video.muted = true;
        video.playsInline = true;
        video.src = "/field/0.mp4";
        callback = video.requestVideoFrameCallback(sample);
        video.play().catch(() => {});
      }
      render(performance.now());
    }
    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    obs.observe(canvas);
    still.onload = () => {
      poster = upload(still);
      start();
    };
    still.src = "/field/1.webp";
    window.addEventListener("pointermove", move);
    motion.addEventListener("change", start);
    return () => {
      disposed = true;
      still.onload = null;
      obs.disconnect();
      window.removeEventListener("pointermove", move);
      motion.removeEventListener("change", start);
      cancelAnimationFrame(raf);
      video.cancelVideoFrameCallback?.(callback);
      video.pause();
      video.removeAttribute("src");
      video.load();
      frames.forEach((f) => gl.deleteTexture(f));
      if (poster) gl.deleteTexture(poster);
      gl.deleteProgram(program);
      gl.deleteBuffer(buf);
    };
  }, []);
  return (
    <canvas className="hills" ref={ref} width={1440} height={617} aria-hidden />
  );
}
