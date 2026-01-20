// Getters and Setters on Private or Protected Properties

class MakeupProduct {
    name: string;
    brand: string;
    private price: number;

    constructor(name: string, brand: string, price: number) {
        this.name = name;
        this.brand = brand;
        this.price = price;
    }
    getPrice(): number {  //this is called a getter
        return this.price;
    }
//both of these are needed when setting properties to private.
    setPrice(newPrice: number) {  //this is called a setter
        if (newPrice > 0 ) {
            this.price = newPrice;
        }
    }

}

class Eyeshadow extends MakeupProduct {
    color: string;

    constructor(name: string, brand: string, color: string, price: number) {
        super(name, brand, price);
        this.color = color;
    }
}

class MakeupClasses {
    name: string;
    founder: string;
    private price: number;

    constructor (name: string, founder: string, price: number) {
        
        this.name = name;
        this.founder= founder;
        this.price = price;
    }

        getPrice(): number {  //this is called a getter
        return this.price;
    }
//both of these are needed when setting properties to private.
    setPrice(newPrice: number) {  //this is called a setter
        if (newPrice > 0 ) {
            this.price = newPrice;
        }
    }
}

const concealer = new MakeupProduct("Hydrating Concealer", "E.L.F.", 10);
const kimsMakeupIntroClass = new MakeupClasses("Beginner Makeup", "Kim", 300);
const elfEyeshadow = new Eyeshadow("Glimmering Light Palette", "E.L.F.", "gold and silver", 15);

// console.log(concealer.getPrice());
// concealer.setPrice(25);
// console.log(concealer.getPrice());

// console.log(kimsMakeupIntroClass.getPrice());
// kimsMakeupIntroClass.setPrice(199);
// console.log(kimsMakeupIntroClass.getPrice());

console.log(elfEyeshadow.getPrice());