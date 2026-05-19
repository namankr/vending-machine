
import { HasCoinState } from "./HasCoinState";
import { IVendingState } from "./interfaces/IVendingState";
import { VendingMachine } from "./VendingMachine";

export class IdleState implements IVendingState{
    
    dispense(machine:VendingMachine): void {
        // No checks needed — IDLE state simply rejects
        console.log('PLEASE_INSERT_COINS_FIRST');
    }

    insertCoin(amount:number, machine:VendingMachine): void {
        machine.balance +=amount;
        machine.setState(new HasCoinState());
    }
    selectProduct(id:string, machine:VendingMachine): void {
        console.log('PLEASE_INSERT_COINS_FIRST');
    }

}
