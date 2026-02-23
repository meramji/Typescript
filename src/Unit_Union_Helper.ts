//Exclude<U,V> it removes from U those member which we want does not want.We write the member which we did not want in V

type EventType1 = "click" | "submit" | "hover" | "keydown" | "keyup";
type EventType2 = Exclude<EventType1, "keydown">;

function handleEvent1(e: EventType2) {
    console.log(e);
}

handleEvent1("submit");


//Extract <U,V> keep the member from U which we want .We write the member which we did not write in V.

type Action1 = "create" | "update" | "delete" | "read";
type Action2 = Extract<Action1, "create" | "update" | "delete">;

function handleEvent2(e: Action2) {
    console.log(e);
}

handleEvent2("update");


//NonNullable

type MaybeNumber = number | null | undefined;
type cleanNumber = NonNullable<MaybeNumber>;

function square(num: cleanNumber) {
    return num * 2;
}

square(10);
// square(null);
