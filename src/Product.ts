export class Product {
    public id:string;
    public name:string;
    public stock:number;
    public price: number;

    constructor(id:string, name:string, stock:number, price:number){
        this.id = id;
        this.name = name;
        this.stock = stock;
        this.price = price;
    }

    reduceStock(quantity:number):void{
        this.stock -= quantity;
    }

    printStock():void{
        console.log(`STOCK ${this.id} ${this.name}: ${this.stock}`);
    }
}