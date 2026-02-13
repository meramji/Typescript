function lenN4<T extends { length: number }>(zN4: T): number {
    return zN4.length
}

console.log(lenN4("Hello")); // extend says the argument should have property length in type number and string has this property.
console.log(lenN4([1, 2, 3, 4])) //internally string and array has length property.
console.log(lenN4({ length: 10, tag: "ok" }));

// console.log(lenN4(123));

//key constraints.
//<K extends keyof t> means T must  have any key of K.
// keyof just extract key

type userN6 = { id: string; name: string; age?: number };

function userN6Extract<T, K extends keyof T>(arrN4: T[], keyN4: K): Array<T[K]> {
    return arrN4.map(user => user[keyN4]); // [keyN4] means user.id.
}
// item.keyN4 is used for exact property if we known . And item[key4] is used when the value of property is stored in the variable and we do not know 
//After . js/Ts search for exact property.

const UserN6: userN6[] = [
    {
        id: "1", name: "name1", age: 22
    },
    {
        id: "2", name: "name2"
    }
]
console.log(userN6Extract(UserN6, "id"));
console.log(userN6Extract(UserN6, "age"));
