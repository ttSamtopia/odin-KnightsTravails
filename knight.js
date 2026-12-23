export function getMoves(square) {
	let moves = [];
	const offsets = [
		[2, 1],
		[2, -1],
		[-2, 1],
		[-2, -1],
		[1, 2],
		[-1, 2],
		[1, -2],
		[-1, -2],
	];

	offsets.forEach((offset) => {
		moves.push([square[0] + offset[0], square[1] + offset[1]]);
	});

	moves = moves.filter((move) => {
		if (move[0] >= 0 && move[0] <= 7 && move[1] >= 0 && move[1] <= 7)
			return true;
		else return false;
	});

	return moves;
}
