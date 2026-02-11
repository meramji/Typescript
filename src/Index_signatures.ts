type NumberDict = { [K: string]: number };

const counters: NumberDict = {};

counters["Likes"] = 1;
counters["comments"] = 2;
counters["shares"] = 100;

// console.log(counters);

type metrices = Record<'likes' | 'views' | 'shares', number>;// Tight and safer

const gop: metrices = { likes: 1, views: 100, shares: 898 };


type loosemap = Record<string, number | undefined>;
const lm: loosemap = {};
lm["x"] = undefined; // Record create an object in which before value is key anf after , it is value.
lm["y"] = 100;
