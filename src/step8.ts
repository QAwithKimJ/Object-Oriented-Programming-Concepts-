/* Access Modifiers
These control who can access what during coding 
public - by default, accessible everywhere 
private - only inside the class
protected - class + subclasses
readonly - cannot be modified
*/

class MakeupTool {
    name: string;
    protected brand: string;
    private cost: number;
    readonly id: string;

    constructor(name: string, brand: string, cost: number, id: string) {
        this.name = name;
        this.brand = brand;
        this.cost = cost;
        this.id = id;
    }

    getCost() {
        return this.cost;
    }   
}

const brush = new MakeupTool("Powder Brush", "Morphe", 25, "BR123");

// console.log(brush.name);
// console.log(brush.getCost());
//console.log(brush.id); //this is okay because its readonly so we can see it, just can't change it
//brush.id = "AR4353";  -- This will result in a Typescript error because it's not assignable since it's readonly