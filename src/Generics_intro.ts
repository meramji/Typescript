// it is function in which the types are blanks and you fill it later.
//<T> is a placeholder.
//Ts  will try to infer what type it will be.
//It makes a function reusable .we can reuse where we want.Ts will automatically decide when we pass argument.It will infer the type.
//<T> it is generics type declaration which will tell the type will de defined later.

function id<T>(x: T): T { //<t> declares generic type and other two define the type of variable is T.
    return x;
}

console.log(id("hello"));
console.log(id(5));

function first<T>(arr: T[]): T | undefined {
    return arr[0];
}

console.log(first([1, 2, 3, 4]));
