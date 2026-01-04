import { rehype } from "rehype";
import { visit } from "unist-util-visit";
import type { Element } from "hast";

export const extractSvgs = async (htmlString: string): Promise<string[]> => {
	const file = await rehype().parse(htmlString);
	const svgs: string[] = [];

	visit(file, "element", (node: Element) => {
		if (node.tagName !== "div") return;

		if (node.properties?.["dataFramerComponentType"] !== "SVG") return;

		const style = node.properties?.style;
		if (typeof style !== "string") return;

		const prefix = 'background-image: url("data:image/svg+xml,';
		const suffix = '");';

		const startIndex = style.indexOf(prefix);
		if (startIndex === -1) return;

		const svgPart = style.substring(startIndex + prefix.length);
		const endIndex = svgPart.lastIndexOf(suffix);
		if (endIndex === -1) return;

		const encodedSvg = svgPart.substring(0, endIndex);
		const decodedSvg = decodeURIComponent(encodedSvg);
		svgs.push(decodedSvg);
	});

	return svgs;
};
