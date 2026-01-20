// Classes -- the blueprint Instances -- the babies that are created from the blueprint

class MakeupProduct {
    name: string;
    brand: string;

    constructor(name: string, brand: string) {
        this.name = name;
        this.brand = brand;
    }
}

const lipstick = new MakeupProduct("Matte Lipstick", "Fenty Beauty");

console.log(lipstick.name);
console.log(lipstick.brand);