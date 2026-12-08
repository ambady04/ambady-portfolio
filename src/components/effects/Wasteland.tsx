"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";

const vertex = /* glsl */ `
attribute vec2 position;
void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Red storm clouds above three parallax layers of a ruined skyline.
const fragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uResolution;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p *= 2.03;
        a *= 0.5;
    }
    return v;
}

float skyline(float x, float scale, float base, float amp) {
    float cell = floor(x * scale);
    float tower = hash(vec2(cell, scale));
    float spike = step(0.82, hash(vec2(cell, scale + 3.0))) * amp * 0.8
        * step(abs(fract(x * scale) - 0.5), 0.06);
    return base + amp * tower * tower + spike;
}

void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    float x = uv.x * uResolution.x / uResolution.y;
    float t = uTime * 0.025;

    vec2 q = vec2(x * 1.4 + t, uv.y * 3.2);
    float clouds = fbm(q + fbm(q * 1.7 - t));
    float horizon = exp(-pow((uv.y - 0.5) * 2.6, 2.0));

    vec3 color = vec3(0.02, 0.004, 0.004);
    color += vec3(0.85, 0.05, 0.02) * smoothstep(0.38, 0.86, clouds) * (0.25 + horizon);
    color += vec3(0.30, 0.02, 0.01) * horizon;

    float far = skyline(x + t * 0.2, 16.0, 0.26, 0.22);
    float mid = skyline(x + 7.3 + t * 0.4, 10.0, 0.16, 0.22);
    float near = skyline(x + 3.1 + t * 0.8, 6.0, 0.05, 0.20);
    color = mix(color, vec3(0.16, 0.012, 0.01), step(uv.y, far));
    color = mix(color, vec3(0.08, 0.006, 0.006), step(uv.y, mid));
    color = mix(color, vec3(0.02, 0.003, 0.003), step(uv.y, near));

    color *= smoothstep(0.0, 0.18, uv.y);
    gl_FragColor = vec4(color, 1.0);
}
`;

export default function Wasteland() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const host = ref.current;
        if (!host) return;

        let renderer: InstanceType<typeof Renderer>;
        try {
            renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 1.5) });
        } catch {
            return; // No WebGL: the CSS gradient behind the canvas stays.
        }
        const { gl } = renderer;
        if (!gl) return;

        const program = new Program(gl, {
            vertex,
            fragment,
            uniforms: { uTime: { value: 0 }, uResolution: { value: [1, 1] } },
        });
        const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
        gl.canvas.style.display = "block";
        host.appendChild(gl.canvas);

        const render = (time: number) => {
            program.uniforms.uTime.value = time / 1000;
            renderer.render({ scene: mesh });
        };

        const resize = () => {
            renderer.setSize(host.clientWidth, host.clientHeight);
            program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
            render(performance.now());
        };
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        resize();

        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frame = 0;
        const loop = (time: number) => {
            render(time);
            frame = requestAnimationFrame(loop);
        };
        // Only animate while the hero is on screen.
        const visibility = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
        });
        visibility.observe(host);

        return () => {
            cancelAnimationFrame(frame);
            visibility.disconnect();
            resizeObserver.disconnect();
            gl.canvas.remove();
        };
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#5a0b06,#050303_70%)]"
        />
    );
}
