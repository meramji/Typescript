function ExtractUserInfo(id: string, isExtrainfo = false) {
    return {
        id,
        name: "hop",
        log: isExtrainfo ? "details" : (undefined as string | undefined)
    }
}

type getUserReturnInfo = ReturnType<typeof ExtractUserInfo>;
type GetUserParamsInfo = Parameters<typeof ExtractUserInfo>;

const argsinfo: GetUserParamsInfo = ["u1", true];
const resultinfo: getUserReturnInfo = ExtractUserInfo(...argsinfo);

class Person1 {
    constructor(public name: string, public age: number) { }

    greet() {
        return `Hi I am ${this.name}`;
    }
}

type PersonInstanceN1 = InstanceType<typeof Person1>;
type PersonConstructorArgsN1 = ConstructorParameters<typeof Person1>;

const resultInfo1: PersonConstructorArgsN1 = ["sangam", 29];
const abc: PersonInstanceN1 = new Person1(...resultInfo1);

console.log(abc.greet());
