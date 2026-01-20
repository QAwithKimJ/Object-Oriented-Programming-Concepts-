/* Interfaces -- can be used as an alternate to extending classes. 
 A child class IS-A lot of things, but when using extend, only ONE class can be extended.
 So we can set up Interfaces instead. 
 Interfaces also use the 'CAN-DO' policy (like extends uses IS-A/HAS-A)
 Interfaces can also be used in conjunction with extending classes (ex. Foundation class extends Makeup
 Product, but implements Refillable interface)
 */

interface Refillable {
    refillsLeft: number;
    refill(): void;
}

interface Returnable {
    isReturned: boolean;
    markAsReturned(): void;
}

class LipProduct implements Refillable, Returnable {
    name: string;
    brand: string;
    refillsLeft: number = 0;
    isReturned: boolean = false;

    constructor(name: string, brand: string, refills: number, isReturned: boolean) {
        this.name = name;
        this.brand = brand;
        this.refillsLeft = refills;
    }

    refill(): void {
        this.refillsLeft++;
        console.log(`Refilled! Now have ${this.refillsLeft} refills`);
    }

    markAsReturned(): void {
        this.isReturned = true;
        console.log(`${this.name} marked as returned`);
    }
}

const products: LipProduct[] = [
    new LipProduct("Yummy Blur", "Maybelline", 3, false),
    new LipProduct("Color Balm", "Maybelline", 1, false)
];

products.forEach(p => {
    p.refill(),
    p.markAsReturned();
})
