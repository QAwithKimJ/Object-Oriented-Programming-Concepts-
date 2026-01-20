/* Method Overloading: different from Polymorphism where it's the same method but different 
ways actions depending on the class that's using it.
Method overloading basically sets up "signatures" (or different parameters) when calling the method, 
meaning that there are multiple ways that someone use the method - by passing one or multiple parameters.
Same method, just can include different parameters depending on the use case.
We outline the signatures inside of the class, and then write a 3rd piece of code, called implementation
code that passes ALL acceptable parameters (making some optional), and then assigns what to do with the
parameters given.
*/

class MakeupOrder {
    //overload signature #1
    checkout(total: number): string;

    //overload signature #2
    checkout(total: number, discountCode: string): string;

    //Implementation Code with ALL parameters, marking optional ones
    checkout(total: number, discountCode?: string): string {
    if (discountCode) {
        //use SAVE20 as a paramter when calling the checkout method.
        const discount: number = total * 0.2; 
        const finalTotal: number = total - discount;
        return `Total: ${finalTotal} (Applied code: ${discountCode})`
    }
        else {
            return `Total: ${total} (No Discount)`
        }
    }
}


const newOrder = new MakeupOrder;
console.log(newOrder.checkout(50, "SAVE 20"));
