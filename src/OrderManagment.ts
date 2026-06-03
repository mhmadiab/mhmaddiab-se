import { ICalculator } from "./Finance";
import { IValidator} from "./Validator";

export interface Order  {
    orderId : number,
    item : string, 
    price: number

}

export class OrderManagement{
    private orders : Order[] = [];

    //this will be used to prevent Dependancy 
    constructor(private validator : IValidator , private calculator: ICalculator ){}


    public getOrders() : Order[]{
        return this.orders 
    }

    public getOrderById(orderId : number): Order | undefined{
        return this.orders.find(order => order.orderId == orderId)
        
    }

    public addOrder(item: string, price: number ): boolean {
    const orderToAdd: Order = {
        orderId : this.orders.length + 1,
        item, 
        price,
    }
    try {

        //we will use the validator from the constructor
        this.validator.validate(orderToAdd)

        this.orders.push(orderToAdd);
        return true;
    } catch (error) {
        console.log(`Error while adding new order: ${error}`);
        return false;
    }
    }

    public getTotalRevenu(){
        //this will use the calculator from the constructor
        return this.calculator.getRevenu(this.orders)
    }

    public getBuyPower(){
        //this will use the calculator from the constructor
        return this.calculator.getAverageBuyPower(this.orders)
    }


}


//the child of the parent have override the some of the functionality 
//Respeting Liskove Substitution principle where I replace the type of child by type of parent
export class PremiumOrderManagement extends OrderManagement {

    public getOrderById(orderId: number): Order | undefined {
        console.log("Premium Order Managment is being fetched");
        return super.getOrderById(orderId)
    }

    public getOrders(): Order[] {
        console.log("Premium Order Managment is being fetched");
        return super.getOrders()
    }

    public addOrder(item: string, price: number): boolean {
        console.log("Premium Order Managment is being fetched");
        return super.addOrder(item, price)
    }
}