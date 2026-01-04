import React from "react";
import z from "zod";

type workshopConfig = {
	label: string;
	component: React.ReactNode;
};
const config: workshopConfig = {
	label: "Untitled",
	component: <></>,
};

export default function Workshop() {
	return (
		<div className="w-full h-full flex flex-col flex-1 items-center justify-center-safe">
			<div className="w-fit h-fit bg-card p-8 m-8">
				<h1 className="text-f2xl font-semibold">Workshop</h1>
				<h2 className="text-xl">{config.label}</h2>
				{config.component}
			</div>
		</div>
	);
}
