function SumAllNumbers(...g: number[]): number { // ...g is rest parameter it just collect data aand makes an array.
    return g.reduce((s, n) => s + n, 0);
}

console.log(SumAllNumbers(1, 2, 3, 4));

//Tuple rest

function make(...args: [start: number, end: number, step?: number]): number[] {
    const [start, end, step = 1] = args;
    const out: number[] = [];

    for (let n = start; n <= end; n += step)out.push(n);
    return out;
}

console.log(make(1, 5));
console.log(make(4, 7, 3));

function draw(x: number, y: number) {
    console.log(x, y);
}

const points = [10, 20] as const;
draw(...points); // spread array into itand as const is required for confirming there are two values only