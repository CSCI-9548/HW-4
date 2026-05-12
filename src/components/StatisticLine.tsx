import Button from "./Button";
import Bar from "./Bar";
import Statistic from "./Statistic";

type StatisticLineProps = {
	percent: number;
	label: string;
	count: number;
	onIncrement: () => void;
};

function StatisticLine({
	percent,
	label,
	count,
	onIncrement,
}: StatisticLineProps) {
	return (
		<div
			id="statistic-line"
			className="flex h-full flex-1 flex-col items-center justify-end gap-4"
		>
			<Bar percent={percent} />
			<Button label={label} onClick={onIncrement} />
			<Statistic count={count} />
		</div>
	);
}

export default StatisticLine;
