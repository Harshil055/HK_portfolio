<script>
	// Full-page WebGL backdrop: a noise-displaced particle sphere on the home hero that
	// disperses into a slow starfield as you scroll (and on every other page).
	// Hand-written WebGL — no 3D library in the bundle.
	import { onMount } from 'svelte';

	/** True on the home page, where the particles gather into the sphere. */
	export let home = true;

	let canvas;

	const VERT = `
precision highp float;

attribute vec3 aSphere;
attribute vec3 aField;
attribute float aSeed;

uniform float uTime;
uniform float uMorph;
uniform vec2 uRot;
uniform vec3 uCenter;
uniform float uScale;
uniform float uAspect;
uniform float uPx;
uniform float uScroll;
uniform float uAlpha;
uniform vec2 uPointer;

varying vec3 vColor;
varying float vAlpha;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
	const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
	const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
	vec3 i = floor(v + dot(v, C.yyy));
	vec3 x0 = v - i + dot(i, C.xxx);
	vec3 g = step(x0.yzx, x0.xyz);
	vec3 l = 1.0 - g;
	vec3 i1 = min(g.xyz, l.zxy);
	vec3 i2 = max(g.xyz, l.zxy);
	vec3 x1 = x0 - i1 + C.xxx;
	vec3 x2 = x0 - i2 + C.yyy;
	vec3 x3 = x0 - D.yyy;
	i = mod289(i);
	vec4 p = permute(permute(permute(
		i.z + vec4(0.0, i1.z, i2.z, 1.0))
		+ i.y + vec4(0.0, i1.y, i2.y, 1.0))
		+ i.x + vec4(0.0, i1.x, i2.x, 1.0));
	float n_ = 0.142857142857;
	vec3 ns = n_ * D.wyz - D.xzx;
	vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
	vec4 x_ = floor(j * ns.z);
	vec4 y_ = floor(j - 7.0 * x_);
	vec4 x = x_ * ns.x + ns.yyyy;
	vec4 y = y_ * ns.x + ns.yyyy;
	vec4 h = 1.0 - abs(x) - abs(y);
	vec4 b0 = vec4(x.xy, y.xy);
	vec4 b1 = vec4(x.zw, y.zw);
	vec4 s0 = floor(b0) * 2.0 + 1.0;
	vec4 s1 = floor(b1) * 2.0 + 1.0;
	vec4 sh = -step(h, vec4(0.0));
	vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
	vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
	vec3 p0 = vec3(a0.xy, h.x);
	vec3 p1 = vec3(a0.zw, h.y);
	vec3 p2 = vec3(a1.xy, h.z);
	vec3 p3 = vec3(a1.zw, h.w);
	vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
	p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
	vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
	m = m * m;
	return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 rotY(vec3 v, float a) {
	float c = cos(a), s = sin(a);
	return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}

vec3 rotX(vec3 v, float a) {
	float c = cos(a), s = sin(a);
	return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z);
}

void main() {
	// Sphere: two octaves of flowing noise push the surface in and out.
	float n = snoise(aSphere * 1.25 + vec3(0.0, uTime * 0.12, uTime * 0.09));
	float n2 = snoise(aSphere * 3.1 + vec3(uTime * 0.18, 0.0, 0.0));
	vec3 sp = aSphere * (1.0 + 0.16 * n + 0.045 * n2);
	sp = rotX(rotY(sp, uRot.y), uRot.x);
	float front = smoothstep(-1.2, 1.2, sp.z);
	vec3 sphereWorld = sp * uScale + uCenter;

	// Field: a deep scatter that drifts, wraps vertically with scroll and parallaxes with the pointer.
	vec3 fp = aField;
	float depth = (fp.z + 6.0) / 7.5;
	fp.y = mod(fp.y + uScroll + 4.5, 9.0) - 4.5;
	fp.x += sin(uTime * 0.11 + aSeed * 6.283) * 0.12 + uPointer.x * 0.25 * depth;
	fp.y += cos(uTime * 0.09 + aSeed * 4.7) * 0.12 - uPointer.y * 0.15 * depth;

	// Each particle leaves the sphere at its own moment, so the shape unravels rather than cross-fades.
	float m = clamp(uMorph * 1.7 - aSeed * 0.7, 0.0, 1.0);
	m = m * m * (3.0 - 2.0 * m);
	vec3 world = mix(sphereWorld, fp, m);

	float z = 5.0 - world.z;
	gl_Position = vec4(world.x * 2.2 / uAspect, world.y * 2.2, 0.0, z);

	float size = mix(1.9, 1.5, m) * (0.55 + aSeed * 0.9);
	gl_PointSize = size * uPx * 5.0 / z;

	vec3 deep = vec3(1.0, 0.33, 0.08);
	vec3 mid = vec3(1.0, 0.54, 0.24);
	vec3 hi = vec3(1.0, 0.86, 0.62);
	float t = clamp(n * 0.5 + 0.5, 0.0, 1.0);
	vec3 sphereColor = mix(deep, hi, t * t);
	vec3 fieldColor = mix(vec3(0.76, 0.73, 0.69), mid, step(0.86, aSeed));
	vColor = mix(sphereColor, fieldColor, m);

	float twinkle = 0.75 + 0.25 * sin(uTime * 0.8 + aSeed * 40.0);
	float sphereAlpha = mix(0.1, 0.95, front);
	float fieldAlpha = 0.34 * (0.35 + 0.65 * fract(aSeed * 7.13)) * twinkle;
	vAlpha = mix(sphereAlpha, fieldAlpha, m) * uAlpha;
}
`;

	const FRAG = `
precision mediump float;

varying vec3 vColor;
varying float vAlpha;

void main() {
	vec2 c = gl_PointCoord - 0.5;
	float a = smoothstep(0.25, 0.0, dot(c, c)) * vAlpha;
	gl_FragColor = vec4(vColor * a, a);
}
`;

	onMount(() => {
		const gl = canvas.getContext('webgl', {
			alpha: true,
			antialias: false,
			premultipliedAlpha: true,
			powerPreference: 'high-performance'
		});
		if (!gl) return;

		const compile = (type, source) => {
			const shader = gl.createShader(type);
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				console.warn('Backdrop shader failed to compile:', gl.getShaderInfoLog(shader));
				return null;
			}
			return shader;
		};

		const vert = compile(gl.VERTEX_SHADER, VERT);
		const frag = compile(gl.FRAGMENT_SHADER, FRAG);
		if (!vert || !frag) return;

		const program = gl.createProgram();
		gl.attachShader(program, vert);
		gl.attachShader(program, frag);
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			console.warn('Backdrop program failed to link:', gl.getProgramInfoLog(program));
			return;
		}
		gl.useProgram(program);

		// --- Geometry: [sphere xyz, field xyz, seed] per particle ---
		const small = window.innerWidth < 768;
		const sphereCount = small ? 6500 : 15000;
		const ringCount = small ? 700 : 1700;
		const count = sphereCount + ringCount;
		const STRIDE = 7;
		const data = new Float32Array(count * STRIDE);
		const GOLDEN_ANGLE = 2.399963229728653;
		const ringTiltZ = 0.42;
		const ringTiltX = 0.32;

		for (let i = 0; i < count; i++) {
			let x, y, z;
			if (i < sphereCount) {
				// Fibonacci lattice: an even spread of points over the sphere.
				y = 1 - (2 * (i + 0.5)) / sphereCount;
				const r = Math.sqrt(1 - y * y);
				const theta = i * GOLDEN_ANGLE;
				x = Math.cos(theta) * r;
				z = Math.sin(theta) * r;
			} else {
				// A thin tilted orbit around the sphere.
				const angle = Math.random() * Math.PI * 2;
				const radius = 1.52 + Math.random() * 0.07;
				const rx = Math.cos(angle) * radius;
				const ry = (Math.random() - 0.5) * 0.03;
				const rz = Math.sin(angle) * radius;
				const x1 = rx * Math.cos(ringTiltZ) - ry * Math.sin(ringTiltZ);
				const y1 = rx * Math.sin(ringTiltZ) + ry * Math.cos(ringTiltZ);
				x = x1;
				y = y1 * Math.cos(ringTiltX) - rz * Math.sin(ringTiltX);
				z = y1 * Math.sin(ringTiltX) + rz * Math.cos(ringTiltX);
			}
			const o = i * STRIDE;
			data[o] = x;
			data[o + 1] = y;
			data[o + 2] = z;
			data[o + 3] = (Math.random() * 2 - 1) * 8;
			data[o + 4] = (Math.random() * 2 - 1) * 4.5;
			data[o + 5] = -6 + Math.random() * 7.5;
			data[o + 6] = Math.random();
		}

		const buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

		const BYTES = Float32Array.BYTES_PER_ELEMENT;
		const bind = (name, size, offset) => {
			const location = gl.getAttribLocation(program, name);
			if (location < 0) return;
			gl.enableVertexAttribArray(location);
			gl.vertexAttribPointer(location, size, gl.FLOAT, false, STRIDE * BYTES, offset * BYTES);
		};
		bind('aSphere', 3, 0);
		bind('aField', 3, 3);
		bind('aSeed', 1, 6);

		const uniform = {};
		for (const name of [
			'uTime',
			'uMorph',
			'uRot',
			'uCenter',
			'uScale',
			'uAspect',
			'uPx',
			'uScroll',
			'uAlpha',
			'uPointer'
		]) {
			uniform[name] = gl.getUniformLocation(program, name);
		}

		gl.disable(gl.DEPTH_TEST);
		gl.enable(gl.BLEND);
		gl.blendFunc(gl.ONE, gl.ONE); // additive, premultiplied
		gl.clearColor(0, 0, 0, 0);

		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

		let width = 1;
		let height = 1;
		let dpr = 1;
		let morph = home ? 0 : 1;
		let pointerX = 0;
		let pointerY = 0;
		let targetX = 0;
		let targetY = 0;
		let frame = 0;
		const started = performance.now();

		function resize() {
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = canvas.clientWidth || window.innerWidth;
			height = canvas.clientHeight || window.innerHeight;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			gl.viewport(0, 0, canvas.width, canvas.height);
		}

		function draw(now) {
			const time = reduce ? 12 : (now - started) / 1000;
			const scroll = window.scrollY / height;
			const target = home ? Math.min(1, Math.max(0, scroll / 0.8)) : 1;
			morph = reduce ? target : morph + (target - morph) * 0.07;
			pointerX += (targetX - pointerX) * 0.05;
			pointerY += (targetY - pointerY) * 0.05;

			const aspect = width / height;
			const wide = aspect > 1.15;
			const halfWidth = (5 / 2.2) * aspect;
			// Ease the sphere in on first paint.
			const intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(1, time / 1.8), 3);

			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.uniform1f(uniform.uTime, time);
			gl.uniform1f(uniform.uMorph, morph);
			gl.uniform2f(uniform.uRot, 0.28 + pointerY * 0.3, time * 0.07 + pointerX * 0.5);
			gl.uniform3f(
				uniform.uCenter,
				wide ? Math.min(halfWidth * 0.48, 2.3) : 0,
				(wide ? 0.05 : 1.15) + (home ? scroll * 1.4 : 0),
				0
			);
			gl.uniform1f(uniform.uScale, (wide ? 1.3 : 0.88) * (0.86 + 0.14 * intro));
			gl.uniform1f(uniform.uAspect, aspect);
			gl.uniform1f(uniform.uPx, dpr * Math.min(1.4, Math.max(0.75, height / 850)));
			gl.uniform1f(uniform.uScroll, scroll * 0.35);
			gl.uniform1f(uniform.uAlpha, intro * (wide ? 1 : 0.5));
			gl.uniform2f(uniform.uPointer, pointerX, pointerY);
			gl.drawArrays(gl.POINTS, 0, count);
		}

		function loop(now) {
			draw(now);
			frame = requestAnimationFrame(loop);
		}

		function onPointer(event) {
			targetX = (event.clientX / width) * 2 - 1;
			targetY = (event.clientY / height) * 2 - 1;
		}

		function redraw() {
			draw(performance.now());
		}

		function onResize() {
			resize();
			if (reduce) redraw();
		}

		resize();
		window.addEventListener('resize', onResize);

		if (reduce) {
			// One still frame, refreshed only when the page moves.
			redraw();
			window.addEventListener('scroll', redraw, { passive: true });
		} else {
			window.addEventListener('pointermove', onPointer, { passive: true });
			frame = requestAnimationFrame(loop);
		}

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('resize', onResize);
			window.removeEventListener('scroll', redraw);
			window.removeEventListener('pointermove', onPointer);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
	canvas {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		height: 100lvh;
		z-index: 0;
		pointer-events: none;
	}
</style>
