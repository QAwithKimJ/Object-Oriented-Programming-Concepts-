// Inheritance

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

class LipProduct extends MakeupProduct {
    shade: string;

    constructor(name: string, brand: string, shade: string) {
        super(name, brand);
        this.shade = shade;
    }
}

const lip = new LipProduct("Gloss Bomb", "Fenty Beauty", "Rose Nude");

console.log(lip.describe());
console.log(lip.shade);