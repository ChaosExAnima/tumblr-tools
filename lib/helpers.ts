import minimist from 'minimist';

export function chunk<Type>(
	arr: Type[],
	chunkSize = 1,
	cache: Type[][] = [],
): Type[][] {
	const tmp = [...arr];
	if (chunkSize <= 0) return cache;
	while (tmp.length) {
		cache.push(tmp.splice(0, chunkSize));
	}
	return cache;
}

let args = null;

export function parseArgs(key?: string) {
	args = args || minimist(process.argv.slice(2));
	if (key) {
		return args[key];
	}
	return args;
}

export function blogNameFromArgs(): string {
	const args = parseArgs();
	if (args._.length === 0) {
		throw new Error('Blog name is not set');
	}
	return args._[0];
}
