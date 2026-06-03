import { Order } from "OrderManagment";

//common interface used between different classes have the related functionality//
//single resposibility priniciple respected
export interface IValidator{
    validate(order : Order):void
}

//main class that gathers all the classes to be used decalred using it in same place 
export class Validator implements IValidator{

    //constructor used for the dependancy 
    //accept the list of different type classes of which implements IValidator
    constructor(private rules : IValidator[]){}


    //assign each class to initiate the validate method
    validate(order: Order): void {
        this.rules.forEach(rule => rule.validate(order))
    }

}


//the below are the classes which implements IValidator separetly in implementation but related 
// in functionalities 
//Respect Single Responsibality 

//Also respect Open close Principle by not violating the orderManagment functionality upon 
// any modification, we can freely add new validator and we can create new interface for 
// it's functionality if needed 


export class ValidateItem implements IValidator{
    private static possibleItems = [
    "Sponge",
    "Chocolate",
    "Fruit",
    "Red Velvet",
    "Birthday",
    "Carrot",
    "Marble",
    "Coffee",
    ];

    validate(order: Order): void {
        if(!ValidateItem.possibleItems.includes(order.item)){
            throw new Error(`Invalid item. Must be one of: ${ValidateItem.possibleItems.join(", ")}`);
        }
    }
}


export class ValidatePrice implements IValidator{
    validate(order: Order): void {
        if(order.price <= 0)
            throw new Error("Price must be greater than zero");
    }
}


export class ValidateMaxPrice implements IValidator{
    validate(order : Order){
        if(order.price > 100){
            throw new Error("Price must be less than hundred");
        }
    }
}