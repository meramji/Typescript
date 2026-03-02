class temperature {
    #c = 0;

    //Setter are special function used to assign the values.
    //Getter are the  special function used to read the value.
    //#c is a private property it can be accessed inside the methods of class.

    //remperature.celcius is for get
    //temperature.celius= 20 is for set it is called in this way.

    constructor(celcius: number) {
        this.celcius = celcius;
    }

    get celcius(): number {
        return this.#c;
    }

    set celcius(value: number) {
        if (Number.isNaN(value)) throw new Error('not a number! please check input');
        this.#c = value;
    }

    get fahrenheit(): number {
        return (this.#c * 9) / 5 + 32;
    }

    set fahrenheit(f: number) {
        this.celcius = ((f - 32) * 5) / 9;
    }
}

const t = new temperature(25);
console.log(t.fahrenheit = 78);