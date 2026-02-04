let value: any = "Hello";
console.log(value.toUpperCase());

// let number: any = 56;
// console.log(number.toUpperCase()); it will give error.

let string: unknown = "Hello how are you"; // In any we can use it way we want.
if (typeof string === "string") {
    console.log(string.toUpperCase());
}

// In unknown we have to prove first the type by narrowing then we can use it.It prevet from error.

