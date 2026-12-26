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

export function knightMoves(start, end) {
	const queue = [[start]];
	const visited = [`${start[0]},${start[1]}`];
	let head = 0;

	while (head < queue.length) {
		const path = queue[head++];
		const square = path[path.length - 1];

		if (square[0] === end[0] && square[1] === end[1]) {
			console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
			path.forEach((step) => {
				console.log(`[${step[0]},${step[1]}]`);
			});
			return path;
		}

		const moves = getMoves(square);
		moves.forEach((move) => {
			if (!visited.includes(`${move[0]},${move[1]}`)) {
				queue.push(path.concat([move]));
				visited.push(`${move[0]},${move[1]}`);
			}
		});
	}
}
