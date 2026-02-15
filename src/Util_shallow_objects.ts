//Partial<T> in this property becomes optional.

type AddressN8 = {
    line1: string;
    city: string
}

type user10 = {
    id: string;
    name: string;
    email: string;
    address: AddressN8
}

type UserPatch10 = Partial<user10>;

const patch10: UserPatch10 = { name: "hop" };
const patch11: UserPatch10 = { address: { line1: "huo", city: "C1" } };

//Required<T> it makes all property required.

type UserAllRequestN18 = Required<user10>;
const UserAllPatch11: UserAllRequestN18 = {
    id: "23",
    name: "hio",
    email: "uywsiiw@gmail.com",
    address: {
        line1: "yuui",
        city: "C2"
    }
}

//Readonly<T>

type ReadOnlyUserN18 = Readonly<user10>;
const readOnlyUser: ReadOnlyUserN18 = {
    id: "u5",
    name: "ghuui",
    email: "jdidiods@gmail.com",
    address: {
        line1: "jdiidi",
        city: "C3"
    }
}

// readOnlyUser.name = "this";

//pick<T,k> keep only some Keys.

type PublicUserN18 = Pick<user10, "id" | "name">;
const publicUser: PublicUserN18 = { id: "uS", name: "hjui" };

//omit<T,k> Remove some keys

type userwithoutemail = Omit<user10, "email">;
const omituserwithoutemail: userwithoutemail = {
    id: "457",
    name: "yuui",
    address: {
        line1: "tyu",
        city: "C54"
    }
}

//Record <K,V>
//In Recoed union of three means in Rolek that all three conination should be present
type Rolek = "admin" | "user" | "editor";
type Rolecheck = Record<Rolek, user10>;

const dirN10: Rolecheck = {
    admin: { id: "u13", name: "yhjo", email: "hdjido@gmail.com", address: { line1: "hhj", city: "C4" } },
    user: { id: "u14", name: "yhjo", email: "hdjido@gmail.com", address: { line1: "hhj", city: "C4" } },
    editor: { id: "u17", name: "yhjo", email: "hdjido@gmail.com", address: { line1: "hhj", city: "C4" } }
}
