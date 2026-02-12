type Inexample1 = { role: "abdmin"; permission: string[] };

type Inexample2 = { role: "User"; expiresat: Date };

type userexample = Inexample1 | Inexample2;

function describeuserexample(u: userexample) {
    if ("permission" in u) {
        return `admin ${u.permission.join(',')}`;
    }
    return `user ${u.expiresat.toISOString()}`;
}

console.log(describeuserexample({ role: "abdmin", permission: ["read"] }));

// avoid runtime crashes
// optional chaining

type profileN3 = {
    name: string;
    contact?: {
        email: string;
    }
}

const P1N3: profileN3 = { name: "John" };
const P2N3: profileN3 = { name: "Ben", contact: { email: "ben@gmail.com" } };

const emailN3 = P1N3.contact?.email;
const email2N3 = P2N3.contact?.email;

//?? it uses the right value if the left value is null or undefined.
//|| uses the default when the left is any falsy value (0,"",null,undefined,NaN)


const countfromserverN3: number | null = 0;
const labelfromserverN3: string | undefined = "";

const aN3 = countfromserverN3 ?? 100;
const bN3 = labelfromserverN3 || 100;

console.log(aN3);
console.log(bN3);
