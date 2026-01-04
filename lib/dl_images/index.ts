import { join } from "node:path";
import { cwd } from "node:process";
import { mkdir, writeFile } from "node:fs/promises";

const parseSrcSet = (srcSet: string) => {
	const items = srcSet.split(",");
	const links = items
		.map((item) => {
			const link = item.split(" ");
			if (!link) return null;
			if (!link[0] || !link[1]) return null;
			return { url: link[0], size: link[1] };
		})
		.filter((item) => item !== null);
	return links;
};

const parseContentType = (contentType: string) => {
	const parts = contentType.split("/");
	if (parts[0] !== "image") throw new Error("Requesting non image");
	if (!parts[1]) throw new Error("No image type set");
	return parts[1];
};

const fetchImage = async (link: string) => {
	const result = await fetch(link);
	const image = await result.bytes();
	const contentType = result.headers.get("content-type");
	if (!contentType) throw new Error("No Content Type");
	return { bytes: image, type: contentType };
};

type DownloadJob = {
	project: string;
	name: string;
	srcSet: string;
};

const sleep = async (timeout: number): Promise<void> => {
	await Promise.resolve(setTimeout(() => {}, timeout));
};

const main = async (args: DownloadJob) => {
	await mkdir(join(cwd(), "public", args.project, args.name), {
		recursive: true,
	});
	const links = parseSrcSet(args.srcSet);
	for (const link of links) {
		const image = await fetchImage(link.url);
		const contentType = parseContentType(image.type);
		await writeFile(
			join(
				cwd(),
				"public",
				args.project,
				args.name,
				`${link.size}.${contentType}`
			),
			image.bytes,
			"utf8"
		);
		console.log(`Saved ${args.name} / ${link.size}`);
		sleep(2000);
	}
};

const gigaDoordash = {
	project: "giga.ai",
	name: "doordash-case",
	srcSet:
		"https://framerusercontent.com/images/CMSehIg25fZdZaxossQ9pXfXTI.jpg?scale-down-to=512&width=8192&height=5464 512w,https://framerusercontent.com/images/CMSehIg25fZdZaxossQ9pXfXTI.jpg?scale-down-to=1024&width=8192&height=5464 1024w,https://framerusercontent.com/images/CMSehIg25fZdZaxossQ9pXfXTI.jpg?scale-down-to=2048&width=8192&height=5464 2048w,https://framerusercontent.com/images/CMSehIg25fZdZaxossQ9pXfXTI.jpg?scale-down-to=4096&width=8192&height=5464 4096w,https://framerusercontent.com/images/CMSehIg25fZdZaxossQ9pXfXTI.jpg?width=8192&height=5464 8192w",
};

main(gigaDoordash);
