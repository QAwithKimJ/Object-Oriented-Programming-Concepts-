// Methods

class MakeupProduct {
    name: string;
    brand: string;

    constructor(name: string, brand: string) {
        this.name = name;
        this.brand = brand;
    }

    describe(): string {
        return `${this.name} by ${this.brand}`;
    }
}

const foundation = new MakeupProduct("Hydrating Foundation", "NARS");
console.log(foundation.describe());