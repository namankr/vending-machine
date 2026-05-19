// main.ts
import * as fs from 'fs';
import { VendingMachine } from './VendingMachine';
import { Product } from './Product';

const vm = new VendingMachine();
const lines = fs.readFileSync(process.argv[2], 'utf-8')
    .trim().split('\n');

for (const line of lines) {
    if(!line.trim()) continue;
    const parts = line.trim().split(' ');
    const cmd = parts[0];

    if (cmd === 'ADD_PRODUCT') {
        const product = new Product(
            parts[1],
            parts[2],
            parseInt(parts[3]),
            parseFloat(parts[4])
        );
        vm.addProduct(product);
    }
    if (cmd === 'INSERT_COIN') vm.insertCoin(parseFloat(parts[1]));
    if (cmd === 'SELECT') vm.selectProduct(parts[1]);
    if (cmd === 'DISPENSE') vm.dispense();
}