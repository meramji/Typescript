type UserN7 = {
    id: string;
    name: string;
    email?: string
}

function getuserPropN7<T, K extends keyof T>(objN7: T, keyN7: K): T[K] {
    return objN7[keyN7];
}

const uN7: UserN7 = {
    id: "u1",
    name: "hyo"
}

const idValN7 = getuserPropN7(uN7, "id");


function setUserPropN7<T, K extends keyof T>(objN7: T, keyN7: K, NewVal: T[K]): void {
    objN7[keyN7] = NewVal;
}

setUserPropN7(uN7, "name", "john");

// console.log(uN7);
