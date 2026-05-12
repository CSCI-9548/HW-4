type ButtonProps = {
	label: string;
	onClick: () => void;
};

function Button({ label, onClick }: ButtonProps) {
	return (
		<button
			onClick={onClick}
			className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
		>
			{label}
		</button>
	);
}

export default Button;
