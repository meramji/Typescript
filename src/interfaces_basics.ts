interface User333 {
    id: string;
    name: string;
    email?: string;
    readonly createdat: Date;
}
const user33: User333 = { // user33 should be have same properties as in User333.
    id: "1", name: "jkio", createdat: new Date(), email: "jsioa@gmail.com"
}

interface Admin33 extends User333 {// It should have properties of User33 and properties of itself
    permission: string[];
}

const admin333: Admin33 = {
    id: "89",
    name: "hji",
    createdat: new Date(),
    email: "ksoso@gmail.com",
    permission: ["hduj"]
}
interface WithMeta {
    meta: {
        active: boolean
    }
}
interface AdminMeta extends Admin33, WithMeta { };

const adminmeta: AdminMeta = {
    id: "89",
    name: "hji",
    createdat: new Date(),
    email: "ksoso@gmail.com",
    permission: ["hduj"],
    meta: {
        active: true
    }
}
