/** @format */
"use client";

import React, { useSyncExternalStore } from "react";
import { Playfair_Display } from "next/font/google";
import { getCompletedYears, getJubileeDaysLeft } from "@/lib/jubilee";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({ subsets: ["latin"], weight: "800" });

const SILVER =
	"bg-[linear-gradient(100deg,#c3cad3,#f8fafc_30%,#d3d9e0_55%,#ffffff_75%,#bcc4ce)] text-[#4a0d14]";

const subscribe = () => () => {};
const getSnapshot = () => getJubileeDaysLeft();
const getYearsSnapshot = () => getCompletedYears();
// Pages are cached, so the date is only evaluated in the visitor's browser.
const getServerSnapshot = () => null;

const useJubileeDaysLeft = () =>
	useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

const Numeral = ({
	value = 25,
	className,
}: {
	value?: number;
	className?: string;
}) => (
	<span className={cn(playfair.className, "lining-nums leading-none", className)}>
		{value}
	</span>
);

/** Full-width silver band shown under the homepage menu. */
export const JubileeBand = () => {
	const daysLeft = useJubileeDaysLeft();
	if (daysLeft === null) return null;

	return (
		<div
			className={cn(
				"flex items-center justify-center gap-2.5 whitespace-nowrap px-3 py-1.5 shadow-md md:gap-4 md:py-2",
				SILVER
			)}
		>
			<Numeral className="text-2xl md:text-4xl" />
			<span className="text-sm font-bold md:text-lg">
				{daysLeft > 0 ? (
					<>
						<span className="hidden sm:inline">Celebrating our </span>
						Silver Jubilee Year
					</>
				) : (
					"Years of Excellence"
				)}
			</span>
			<span className="border-l border-gray-500 pl-2.5 text-xs font-semibold text-gray-700 md:pl-4 md:text-sm">
				{daysLeft > 0
					? `${daysLeft} ${daysLeft === 1 ? "day" : "days"} to go`
					: "Silver Jubilee"}
			</span>
		</div>
	);
};

/** Footer plate: marks the jubilee, then permanently counts the school's years. */
export const JubileePlate = ({ className }: { className?: string }) => {
	const daysLeft = useJubileeDaysLeft();
	const years = useSyncExternalStore(
		subscribe,
		getYearsSnapshot,
		getServerSnapshot
	);
	if (years === null) return null;

	const inJubilee = daysLeft !== null;

	return (
		<div
			className={cn(
				"flex w-fit items-center gap-3 rounded-lg px-4 py-2.5 shadow-md",
				SILVER,
				className
			)}
		>
			<Numeral value={inJubilee ? 25 : years} className="text-4xl" />
			<div className="border-l border-gray-500 pl-3 leading-tight">
				<p className="text-sm font-bold">
					{inJubilee && daysLeft > 0
						? "Silver Jubilee Year"
						: "Years of Excellence"}
				</p>
				<p className="text-xs font-semibold text-gray-700">
					{inJubilee ? "2002 – 2027" : "Since 2002"}
				</p>
			</div>
		</div>
	);
};
