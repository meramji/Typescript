function describetypeof(x: unknown) {
    if (typeof x === "string") {
        return "string";
    }
    if (typeof x === "number") {
        return 10;
    }
    if (typeof x === "boolean") {
        return true;
    }

    if (typeof x === "symbol") {
        return "symbol";
    }

    if (typeof x === "undefined") {
        return "undefined";
    }
    if (typeof x === "function") {
        return () => { };
    }
    if (x === null) return null;
    return "object";
}

console.log(
    describetypeof("hi"),
    describetypeof(23),
    describetypeof(true),
    describetypeof(10n),
    describetypeof(Symbol("hui")),
    describetypeof(undefined),
    describetypeof(() => { }),
    describetypeof(null),
    describetypeof({}),
)

function info(z: unknown) {
    if (Array.isArray(z)) {
        return z;
    }
    if (z instanceof Date) {
        return new Date();
    }

    if (z instanceof Error) {
        return new Error("jdfiu");
    }
    return "other";
}

console.log(
    info([1, 2, 3, 4, 5]),
    info(new Date()),
    info(new Error("oops ! Eroor Occured")),
    info({ x: 1 })
)
