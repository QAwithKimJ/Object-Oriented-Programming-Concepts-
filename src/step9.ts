/* Static Properties and Methods: belongs to the CLASS not the instance.
So like how we create a super class with data and methods and then the 
children classes get it, here we'd call the parent class in order to get the data and methods.
This is good for global variable, like an aggregrate metric or count (totalProductsCreated)*/

class MakeupCounter {
    static totalProductsCreated = 0;

    static increment() {
        this.totalProductsCreated++;
    }
}

class Perfume {
    constructor() {
        MakeupCounter.increment();
    }
}

new Perfume();
new Perfume();
console.log(MakeupCounter.totalProductsCreated);