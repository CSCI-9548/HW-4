type BarProps = {
	percent: number;
};

function Bar({ percent }: BarProps) {
	return (
		<div className="flex h-full min-w-8 items-end justify-center overflow-hidden rounded-lg border-2 bg-amber-200">
			<div className="w-full bg-black" style={{ height: `${percent}%` }}></div>
		</div>
	);
}

export default Bar;
