import { VendingMachine } from "../VendingMachine";

export interface IVendingState{
    insertCoin(amount: number, machine: VendingMachine): void;
    selectProduct(id: string, machine: VendingMachine): void;
    dispense(machine: VendingMachine): void;
}