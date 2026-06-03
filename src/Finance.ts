import { Order } from "OrderManagment";

export interface ICalculator {
    getRevenu(orders : Order[] ) : number;
    getAverageBuyPower(orders : Order[] ) : number
}

export class Finance implements ICalculator{
    getRevenu(orders: Order[]): number {
        return orders.reduce((total, order) => total + order.price, 0);
    }

    getAverageBuyPower(orders : Order[]){
        return orders.length === 0 ? 0 : this.getRevenu(orders) / orders.length;
    }
}