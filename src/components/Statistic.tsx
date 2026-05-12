type StatisticProps = {
	count: number;
};

function Statistic({ count }: StatisticProps) {
	return <p className="text-center">{count}</p>;
}

export default Statistic;
