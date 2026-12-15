"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { getGsap } from "@/lib/gsap";

interface HeroMonogramSculptureProps {
	videoSrc?: string;
}

interface Point2D {
	x: number;
	y: number;
}

function createRoundedPolygonShape(
	points: readonly Point2D[],
	cornerRadius: number,
): THREE.Shape {
	const shape = new THREE.Shape();
	const count = points.length;

	for (let i = 0; i < count; i += 1) {
		const prev = points[(i - 1 + count) % count];
		const curr = points[i];
		const next = points[(i + 1) % count];
		if (!prev || !curr || !next) {
			continue;
		}

		const v1x = prev.x - curr.x;
		const v1y = prev.y - curr.y;
		const len1 = Math.hypot(v1x, v1y);

		const v2x = next.x - curr.x;
		const v2y = next.y - curr.y;
		const len2 = Math.hypot(v2x, v2y);

		const r = Math.min(cornerRadius, len1 * 0.35, len2 * 0.35);

		const startX = curr.x + (v1x / len1) * r;
		const startY = curr.y + (v1y / len1) * r;
		const endX = curr.x + (v2x / len2) * r;
		const endY = curr.y + (v2y / len2) * r;

		if (i === 0) {
			shape.moveTo(startX, startY);
		} else {
			shape.lineTo(startX, startY);
		}
		shape.quadraticCurveTo(curr.x, curr.y, endX, endY);
	}

	shape.closePath();
	return shape;
}

function StaticSculptureFallback() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 640 460"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className="h-[220px] w-auto max-w-[82vw] drop-shadow-[0_36px_72px_rgba(0,0,0,0.88)] sm:h-[280px] lg:h-[62vh] lg:max-w-[84vw]"
		>
			<defs>
				<linearGradient
					id="m-fallback-depth"
					x1="90"
					y1="40"
					x2="490"
					y2="410"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0%" stopColor="#4A3F45" />
					<stop offset="45%" stopColor="#1B1619" />
					<stop offset="100%" stopColor="#3B0B26" />
				</linearGradient>
				<linearGradient
					id="m-fallback-face"
					x1="80"
					y1="40"
					x2="480"
					y2="400"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0%" stopColor="#5C5258" />
					<stop offset="28%" stopColor="#2A2327" />
					<stop offset="72%" stopColor="#171315" />
					<stop offset="100%" stopColor="#42102B" />
				</linearGradient>
				<linearGradient
					id="m-fallback-specular"
					x1="80"
					y1="40"
					x2="340"
					y2="290"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
					<stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.06" />
					<stop offset="100%" stopColor="#FF0090" stopOpacity="0.12" />
				</linearGradient>
				<radialGradient
					id="m-fallback-sphere"
					cx="36%"
					cy="30%"
					r="70%"
					fx="34%"
					fy="28%"
				>
					<stop offset="0%" stopColor="#FF8AD0" />
					<stop offset="32%" stopColor="#FF0090" />
					<stop offset="78%" stopColor="#8F0051" />
					<stop offset="100%" stopColor="#260416" />
				</radialGradient>
			</defs>

			<path
				d="M78 394V82C78 65 92 52 108 52H164C178 52 190 60 196 73L276 238L356 73C362 60 374 52 388 52H444C460 52 474 65 474 82V394C474 410 460 424 444 424H396C380 424 366 410 366 394V242L312 346C306 358 294 365 276 365C258 365 246 358 240 346L186 242V394C186 410 172 424 156 424H108C92 424 78 410 78 394Z"
				transform="translate(18, 12)"
				fill="url(#m-fallback-depth)"
			/>
			<path
				d="M78 394V82C78 65 92 52 108 52H164C178 52 190 60 196 73L276 238L356 73C362 60 374 52 388 52H444C460 52 474 65 474 82V394C474 410 460 424 444 424H396C380 424 366 410 366 394V242L312 346C306 358 294 365 276 365C258 365 246 358 240 346L186 242V394C186 410 172 424 156 424H108C92 424 78 410 78 394Z"
				fill="url(#m-fallback-face)"
			/>
			<path
				d="M78 394V82C78 65 92 52 108 52H164C178 52 190 60 196 73L276 238L356 73C362 60 374 52 388 52H444C460 52 474 65 474 82V394C474 410 460 424 444 424H396C380 424 366 410 366 394V242L312 346C306 358 294 365 276 365C258 365 246 358 240 346L186 242V394C186 410 172 424 156 424H108C92 424 78 410 78 394Z"
				fill="url(#m-fallback-specular)"
			/>
			<circle cx="546" cy="368" r="52" fill="url(#m-fallback-sphere)" />
		</svg>
	);
}

export function HeroMonogramSculpture({
	videoSrc,
}: HeroMonogramSculptureProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [webglReady, setWebglReady] = useState(false);

	useEffect(() => {
		if (videoSrc) {
			return;
		}
		const container = containerRef.current;
		const canvas = canvasRef.current;
		if (!container || !canvas) {
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({
				canvas,
				alpha: true,
				antialias: true,
				powerPreference: "high-performance",
			});
		} catch {
			return;
		}

		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.24;
		renderer.outputColorSpace = THREE.SRGBColorSpace;

		const scene = new THREE.Scene();

		// Studio reflections via procedural RoomEnvironment
		const pmremGenerator = new THREE.PMREMGenerator(renderer);
		const roomEnvironment = new RoomEnvironment();
		const envTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
		scene.environment = envTarget.texture;
		roomEnvironment.dispose();

		const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
		camera.position.set(0, 0.1, 7.6);

		// Sculptural "M" extruded geometry with soft studio bevels
		const mPoints: Point2D[] = [
			{ x: -1.32, y: -1.18 },
			{ x: -1.32, y: 1.18 },
			{ x: -0.66, y: 1.18 },
			{ x: 0.0, y: -0.14 },
			{ x: 0.66, y: 1.18 },
			{ x: 1.32, y: 1.18 },
			{ x: 1.32, y: -1.18 },
			{ x: 0.72, y: -1.18 },
			{ x: 0.72, y: 0.14 },
			{ x: 0.18, y: -0.94 },
			{ x: -0.18, y: -0.94 },
			{ x: -0.72, y: 0.14 },
			{ x: -0.72, y: -1.18 },
		];

		const mShape = createRoundedPolygonShape(mPoints, 0.09);
		const mGeometry = new THREE.ExtrudeGeometry(mShape, {
			depth: 0.56,
			bevelEnabled: true,
			bevelThickness: 0.19,
			bevelSize: 0.11,
			bevelOffset: 0,
			bevelSegments: 16,
			curveSegments: 24,
		});
		mGeometry.center();
		mGeometry.computeVertexNormals();

		// Lacquered dark metallic obsidian material with clearcoat studio reflection
		const mMaterial = new THREE.MeshPhysicalMaterial({
			color: new THREE.Color("#2a2228"),
			metalness: 0.78,
			roughness: 0.17,
			clearcoat: 1.0,
			clearcoatRoughness: 0.07,
			reflectivity: 1.0,
			envMapIntensity: 1.55,
		});

		const mMesh = new THREE.Mesh(mGeometry, mMaterial);
		mMesh.position.set(-0.34, 0.06, 0);

		// Sculptural glossy sphere "." in deep signature #FF0090 lacquer
		const dotGeometry = new THREE.SphereGeometry(0.37, 64, 64);
		const dotMaterial = new THREE.MeshPhysicalMaterial({
			color: new THREE.Color("#d90077"),
			emissive: new THREE.Color("#260015"),
			emissiveIntensity: 0.2,
			metalness: 0.34,
			roughness: 0.14,
			clearcoat: 1.0,
			clearcoatRoughness: 0.05,
			envMapIntensity: 1.25,
		});
		const dotMesh = new THREE.Mesh(dotGeometry, dotMaterial);
		dotMesh.position.set(1.62, -0.74, 0.14);

		const sculptureGroup = new THREE.Group();
		sculptureGroup.add(mMesh);
		sculptureGroup.add(dotMesh);
		sculptureGroup.scale.setScalar(0.92);

		// Subtle 3/4 initial presentation angle so bevels and extrusion depth read immediately
		const baseRotX = 0.08;
		const baseRotY = -0.26;
		const basePosY = 0.24;
		sculptureGroup.position.set(-0.08, basePosY, 0);
		sculptureGroup.rotation.set(baseRotX, baseRotY, 0);
		scene.add(sculptureGroup);

		// 3-point studio lighting + signature #FF0090 rim light
		const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
		scene.add(ambientLight);

		const keyLight = new THREE.DirectionalLight(0xfff6fa, 2.8);
		keyLight.position.set(-4.2, 5.8, 6.4);
		scene.add(keyLight);

		const fillLight = new THREE.DirectionalLight(0xdce6ff, 1.15);
		fillLight.position.set(5.5, 2.4, 4.5);
		scene.add(fillLight);

		const magentaRimRight = new THREE.PointLight(0xff0090, 26, 18, 1.7);
		magentaRimRight.position.set(3.8, -1.6, 2.8);
		scene.add(magentaRimRight);

		const magentaRimBack = new THREE.PointLight(0xff2aa4, 18, 16, 1.8);
		magentaRimBack.position.set(-3.2, -2.8, -1.8);
		scene.add(magentaRimBack);

		const topEdgeLight = new THREE.PointLight(0xffffff, 12, 14, 1.8);
		topEdgeLight.position.set(0.6, 4.4, 2.4);
		scene.add(topEdgeLight);

		const resize = () => {
			const rect = container.getBoundingClientRect();
			const width = Math.max(1, Math.floor(rect.width));
			const height = Math.max(1, Math.floor(rect.height));
			camera.aspect = width / height;

			// Keep sculpture well-framed on both narrow mobile and wide desktop viewports
			const isCompact = width < 640;
			camera.position.z = isCompact ? 7.9 : 6.9;
			camera.updateProjectionMatrix();
			renderer.setSize(width, height, false);
		};

		resize();
		renderer.render(scene, camera);
		setWebglReady(true);

		const resizeObserver = new ResizeObserver(resize);
		resizeObserver.observe(container);

		// Smooth cursor tilt via gsap.quickTo
		const { gsap } = getGsap();
		const tilt = { rx: 0, ry: 0 };
		const toRx = gsap.quickTo(tilt, "rx", {
			duration: 0.75,
			ease: "power3.out",
		});
		const toRy = gsap.quickTo(tilt, "ry", {
			duration: 0.75,
			ease: "power3.out",
		});

		const handlePointerMove = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") {
				return;
			}
			const nx = event.clientX / window.innerWidth - 0.5;
			const ny = event.clientY / window.innerHeight - 0.5;
			toRy(nx * 0.52);
			toRx(ny * 0.34);
		};

		const handlePointerLeave = () => {
			toRx(0);
			toRy(0);
		};

		window.addEventListener("pointermove", handlePointerMove, {
			passive: true,
		});
		document.addEventListener("pointerleave", handlePointerLeave);

		let isVisible = true;
		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				isVisible = entries[0]?.isIntersecting ?? true;
			},
			{ threshold: 0.02 },
		);
		intersectionObserver.observe(container);

		let rafId = 0;
		const startTime = performance.now();

		const renderFrame = (now: number) => {
			rafId = window.requestAnimationFrame(renderFrame);
			if (!isVisible || document.hidden) {
				return;
			}

			const t = (now - startTime) * 0.001;
			sculptureGroup.position.y = basePosY + Math.sin(t * 1.15) * 0.08;
			sculptureGroup.rotation.x =
				baseRotX + tilt.rx + Math.sin(t * 0.65) * 0.035;
			sculptureGroup.rotation.y =
				baseRotY + tilt.ry + Math.cos(t * 0.52) * 0.075;
			dotMesh.position.y = -0.74 + Math.sin(t * 1.5 + 0.8) * 0.045;

			renderer.render(scene, camera);
		};

		rafId = window.requestAnimationFrame(renderFrame);

		return () => {
			window.cancelAnimationFrame(rafId);
			window.removeEventListener("pointermove", handlePointerMove);
			document.removeEventListener("pointerleave", handlePointerLeave);
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			mGeometry.dispose();
			mMaterial.dispose();
			dotGeometry.dispose();
			dotMaterial.dispose();
			envTarget.dispose();
			pmremGenerator.dispose();
			renderer.dispose();
		};
	}, [videoSrc]);

	if (videoSrc) {
		return (
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
			>
				<video
					autoPlay
					loop
					muted
					playsInline
					className="h-[68vh] w-auto max-w-[85vw] object-contain opacity-95"
				>
					<source src={videoSrc} type="video/mp4" />
				</video>
			</div>
		);
	}

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none relative my-auto flex h-[240px] w-full items-center justify-center overflow-visible select-none sm:h-[300px] lg:absolute lg:inset-0 lg:my-0 lg:h-full"
		>
			{/* Ambient studio magenta backlight */}
			<div
				className="absolute h-[36vh] w-[36vh] max-w-[84vw] rounded-full opacity-35 blur-[96px] lg:h-[52vh] lg:w-[52vh] lg:max-w-[80vw] lg:blur-[120px]"
				style={{
					background:
						"radial-gradient(circle at 54% 48%, rgba(255, 0, 144, 0.68) 0%, rgba(164, 0, 92, 0.24) 44%, rgba(13, 11, 10, 0) 74%)",
				}}
			/>

			<div
				ref={containerRef}
				className="relative flex h-full w-full max-w-[920px] items-center justify-center lg:h-[74svh] lg:-translate-y-[4svh]"
			>
				<canvas
					ref={canvasRef}
					className={`h-full w-full transition-opacity duration-500 ${
						webglReady ? "opacity-100" : "opacity-0"
					}`}
				/>

				{!webglReady ? (
					<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
						<StaticSculptureFallback />
					</div>
				) : null}
			</div>
		</div>
	);
}
