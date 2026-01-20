// Polymorphism -- same method in all classes, but different behavior

class MakeupProduct {
    name: string;
    brand: string;

    constructor(name: string, brand: string) {
        this.name = name;
        this.brand = brand;
    }

    describe(): string{
        return `${this.name} by ${this.brand}`;
    }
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


 const products: MakeupProduct[]  = [
    new LipProduct("Matte Liquid Lippie", "Essence", "Wine Red"),
    new FaceProduct("Super Stay Foundation", "Maybelline", "medium-to-buildable"),
 ];

 products.forEach(p => console.log(p.describe()));
