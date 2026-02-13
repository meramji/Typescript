function lenN4<T extends { length: number }>(zN4: T): number {
    return zN4.length
}

console.log(lenN4("Hello")); // extend says the argument should have property length in type number and string has this property.
console.log(lenN4([1, 2, 3, 4])) //internally string and array has length property.
console.log(lenN4({ length: 10, tag: "ok" }));

// console.log(lenN4(123));
