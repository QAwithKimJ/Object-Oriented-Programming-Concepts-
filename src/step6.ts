// Abstraction: Blueprint that forces child classes to implement required methods; 
// Unlike polymorphism, when using 'abstract' classes, you can't create individual instances of that class.
abstract class MakeupProduct {
    name: string;
    brand: string;

    constructor(name: string, brand: string) { 
        this.name = name;
        this.brand = brand;
    }

    // abstract method = must be implemented by subclasses, NOT INSTANCES
    abstract describe(): string;
}

class LipProduct extends MakeupProduct {
    shade: string;

    constructor(name: string, brand: string, shade: string) {
        super(name, brand);
        this.shade = shade;
    }

    describe(): string {
        return `${this.name} (${this.shade}) by ${this.brand}`;
    }
}

class FaceProduct extends MakeupProduct {
    coverage: string;

    constructor(name: string, brand: string, coverage: string) {
        super(name, brand);
        this.coverage = coverage;
    }

    describe(): string {
        return `${this.name} (${this.coverage}) by ${this.brand}`;
    }
}

const products: MakeupProduct[] = [
    new LipProduct("Lip Repair", "Carmex", "clear"),
    new FaceProduct("JetLag Serum", "Glossier", "light")
];

products.forEach(p => console.log(p.describe()));
