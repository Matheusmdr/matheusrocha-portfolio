import { ImageResponse } from "next/og";

export const alt = "Matheus Rocha | Desenvolvedor Full Stack";
export const size = {
	width: 1200,
	height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				backgroundColor: "#0D0B0A",
				color: "#FFFFFF",
				padding: "64px 72px",
				fontFamily: "sans-serif",
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
				}}
			>
				<div
					style={{
						fontSize: "34px",
						fontWeight: 700,
						color: "#FF0090",
						letterSpacing: "-0.04em",
					}}
				>
					Matheus.
				</div>
				<div
					style={{
						fontSize: "20px",
						color: "rgba(255, 255, 255, 0.7)",
					}}
				>
					github.com/Matheusmdr
				</div>
			</div>

			<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
				<div
					style={{
						fontSize: "120px",
						fontWeight: 700,
						lineHeight: 0.9,
						letterSpacing: "-0.06em",
						color: "#FFFFFF",
					}}
				>
					Olá.
				</div>
				<div
					style={{
						fontSize: "34px",
						fontWeight: 500,
						lineHeight: 1.25,
						color: "rgba(255, 255, 255, 0.85)",
						maxWidth: "920px",
					}}
				>
					Desenvolvedor Full Stack com foco em Front-end, produtos web e
					sistemas em produção.
				</div>
			</div>

			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					borderTop: "1px solid rgba(255, 255, 255, 0.16)",
					paddingTop: "24px",
					fontSize: "20px",
					color: "rgba(255, 255, 255, 0.65)",
				}}
			>
				<div>React · Next.js · TypeScript · Laravel · Python</div>
				<div>Presidente Prudente, SP · Brasil</div>
			</div>
		</div>,
		size,
	);
}
