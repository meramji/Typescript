//Awaited <T>

type Promise1 = Awaited<Promise<number>>; // Awaited gives the type after it.Promise is giving number
type Promise2 = Awaited<Promise<Promise<string>>>; //String
type Awaited1 = Awaited<string>; // String

type PromiseUnion = Awaited<Promise<string | Number>>;

async function fetchcount() {
    return 42 as const;
}

type ResolvedFetchCountValue = Awaited<ReturnType<typeof fetchcount>>;
// Async function always return Promise.In this Promise<42>
//typeof fetchcount is a function .It returns () =>Promise<42>.
//Returntype extract typeof the function Promise <42> and awaited unwrap the type of the promise

async function getdata() {
    return Promise.all([
        Promise.resolve(1 as const),
        Promise.resolve("x" as const)
    ] as const)
}

type DataTupleWithPromise = Awaited<ReturnType<typeof getdata>>;
// Promise.all return a single promise when all promises are resolved.
// Promise.all preserves the tuple and return the soved typle type.
// Resolve is when Promise completes.If one promise fail thye Promise.all also fails.
// In as const the types as same which are written as const.It does not change.
