import { IVendingState } from "./interfaces/IVendingState";
import { Product } from "./Product";
import { IdleState } from "./IdleState";


export class VendingMachine {
    private _balance: number = 0;
    private product:Product[] = [];
    private currentState: IVendingState;

    constructor() {
        this.currentState = new IdleState();
    }

    setState(currentState:IVendingState): void {
        this.currentState=currentState;
    }

    getProduct(id: string): Product | undefined {
        return this.product.find(p => String(p.id) === id);
    }

    public get balance(): number {
        return this._balance;
    }
    public set balance(value: number) {
        this._balance = value;
    }

    insertCoin(amount: number): void {
        // set state
        this.currentState.insertCoin(amount, this);
    }

    selectProduct(id: string): void {
        this.currentState.selectProduct(id, this);
     }
    
    dispense(): void {
        this.currentState.dispense(this);  // passes itself
    }

    addProduct(product: Product): void {
        this.product.push(product);
    }
}