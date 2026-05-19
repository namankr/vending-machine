import {IVendingState} from './interfaces/IVendingState'
import { ProductSelectedState } from './ProductSelectedState';
import { VendingMachine } from './VendingMachine';

export class HasCoinState implements IVendingState{
    
    insertCoin(amount:number, machine:VendingMachine):void{
        machine.balance += amount;  // add to existing balance
        console.log(`coin inserted. balance: ${amount}`); 
    }
    selectProduct(id:string, machine:VendingMachine):void{
        const product = machine.getProduct(id);
        if (!product) {
            console.log(`PRODUCT_NOT_FOUND: ${id}`);
            return;
        }
        machine.setState(new ProductSelectedState(product));
    }

    dispense(machine:VendingMachine):void{
        console.log('SELECT_PRODUCT_FIRST');
    }

} 