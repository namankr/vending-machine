import { IVendingState } from "./interfaces/IVendingState";
import { Product } from "./Product";
import { VendingMachine } from "./VendingMachine";
import { IdleState } from "./IdleState";

export class ProductSelectedState implements IVendingState{
    private selectedProduct: Product;

    constructor(selectedProduct: Product) {
        this.selectedProduct = selectedProduct;
    }

    insertCoin():void{
        console.log('PRODUCT_SELECTED_CLICK_DISPENSE_TO_PICK_UP_YOUR_ITEM');
    }
    selectProduct():void{
        console.log('PRODUCT_ALREADY_SELECTED');
    }
    // Correct — check balance and stock
    dispense(machine:VendingMachine):void{
    if (machine.balance < this.selectedProduct.price) {
        console.log(`INSUFFICIENT_BALANCE. 
                     Need: ${this.selectedProduct.price}, 
                     Have: ${machine.balance}`);
        return;
    }
    if (this.selectedProduct.stock <= 0) {
        console.log('OUT_OF_STOCK');
        machine.setState(new IdleState());
        return;
    }
    // deduct balance
    machine.balance -= this.selectedProduct.price;
    // reduce stock
    this.selectedProduct.reduceStock(1);
    console.log(`DISPENSED ${this.selectedProduct.name}`);
    console.log(`CHANGE ${machine.balance}`);
    this.selectedProduct.printStock();
    // reset
    machine.balance = 0;
    machine.setState(new IdleState());
    }
} 