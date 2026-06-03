import { OrderManagement , PremiumOrderManagement} from "./OrderManagment";
import { Finance } from "./Finance";
import { IValidator, ValidateItem, ValidateMaxPrice, ValidatePrice, Validator } from "./Validator";



const orders = [
  { orderId: 1, item: "Sponge", price: 15 },
  { orderId: 2, item: "Chocolate", price: 20 },
  { orderId: 3, item: "Fruit", price: 18 },
  { orderId: 4, item: "Red Velvet", price: 25 },
  { orderId: 5, item: "Coffee", price: 8 },
];

const  rules : IValidator[] =[
        new ValidateItem(), 
        new ValidateMaxPrice(), 
        new ValidatePrice()
]

const orderManagement = new PremiumOrderManagement(new Validator(rules) , new Finance());

orders.forEach((order)=>{
    const result = orderManagement.addOrder(order.item, order.price)
    if(result)
        console.log(`${order.orderId} has been added`)
    else
        console.log(`${order.orderId} has failed to be added`)
})


// Adding a new order directly
const newItem = "Marble";
const newPrice = 20;

orderManagement.addOrder(newItem, newPrice)

console.log("Orders after adding a new order:", orderManagement.getOrders());

// Calculate Total Revenue directly
const totalRevenue = orderManagement.getTotalRevenu()
console.log("Total Revenue:", totalRevenue);

// Calculate Average Buy Power directly
const averageBuyPower = orderManagement.getBuyPower()
console.log("Average Buy Power:", averageBuyPower.toFixed(2));

// Fetching an order directly
const fetchId = 2;
const fetchedOrder = orderManagement.getOrderById(fetchId)
console.log("Order with ID 2:", fetchedOrder);

// Attempt to fetch a non-existent order
const nonExistentId = 10;
const nonExistentOrder = orderManagement.getOrderById(nonExistentId)
console.log("Order with ID 10 (non-existent):", nonExistentOrder);