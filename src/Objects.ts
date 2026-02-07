type User={
    id:string; // required
    name:string;
    email?:string; // IT is optional.
    readonly createdAt:Date // It can not be reassigned.
}

const user1 : User ={
    id:"89",
    name:"jupo",
    createdAt: new Date()
}

// user1.createdAt=new Date(); // can not assign value

type count ={[K:string]:number};
type count1 =Record<"likes" | "views" | "shares" | "random", number>;

const c1 :count ={whatever :5};
const c2 :count1 ={likes :1,views :2, shares:3, random :5};
