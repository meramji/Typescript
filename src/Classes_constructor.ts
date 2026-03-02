class userN15 {
    id: string; // First we should declare properties here then we can use in constructor.
    name: string;
    email?: string;
    CreatedAt: Date = new Date()

    constructor(id: string, name: string, email?: string) {
        //assign all required fields here.
        this.id = id;
        this.name = name;
        if (email) this.email = email;
    }
}
const result4 = new userN15("1", "hiui");
// console.log(result4);
const result5 = new userN15("2", "hui", "hopi@gmail.com");
