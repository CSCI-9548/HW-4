import { useState } from "react";
import StatisticLine from "./components/StatisticLine";

function App() {
	type Drink = "horror" | "adventure" | "puzzle";

	const [counts, setCounts] = useState<Record<Drink, number>>({
		horror: 0,
		adventure: 0,
		puzzle: 0,
	});

	const handleIncrement = (id: Drink) => {
		setCounts((prevCounts) => ({
			...prevCounts,
			[id]: prevCounts[id] + 1,
		}));
	};

	const calcPercent = (count: number): number => {
		if (counts.horror === 0 && counts.adventure === 0 && counts.puzzle === 0) {
			return 0;
		} else {
			return Math.floor(
				(count / (counts.horror + counts.adventure + counts.puzzle)) * 100,
			);
		}
	};

	return (
		<main className="flex h-screen flex-col p-8">
			<h1 className="text-center text-xl font-extrabold">
				Pick a Video Game Genre:
			</h1>
			<div
				id="stats"
				className="flex h-full w-full flex-1 items-stretch gap-10 py-8 align-bottom"
			>
				<StatisticLine
					percent={calcPercent(counts.horror)}
					label="horror"
					count={counts.horror}
					onIncrement={() => handleIncrement("horror")}
				/>
				<StatisticLine
					percent={calcPercent(counts.adventure)}
					label="adventure"
					count={counts.adventure}
					onIncrement={() => handleIncrement("adventure")}
				/>
				<StatisticLine
					percent={calcPercent(counts.puzzle)}
					label="puzzle"
					count={counts.puzzle}
					onIncrement={() => handleIncrement("puzzle")}
				/>
			</div>
		</main>
	);
}

export default App;
