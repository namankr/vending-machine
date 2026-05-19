# Vending Machine

A simple command-driven Vending Machine built with TypeScript, implemented using the **State design pattern**.

The simulator reads commands from an input file, manages products and balance, and transitions between states (`Idle`, `HasCoin`, `ProductSelected`).

## States

- `IdleState` – no coin inserted yet.
- `HasCoinState` – coin inserted, waiting for product selection.
- `ProductSelectedState` – product chosen, waiting for dispense.

## Commands

Use one command per line in your input file.

- `ADD_PRODUCT <ID> <NAME> <PRICE> <QUANTITY>`
- `INSERT_COIN <AMOUNT>`
- `SELECT <PRODUCT_ID>`
- `DISPENSE`

### Example

```text
ADD_PRODUCT P01 Coke 1.50 5
ADD_PRODUCT P02 Chips 2.00 3
INSERT_COIN 2.00
SELECT P01
DISPENSE
```

## Project Structure

```text
src/
	main.ts
	VendingMachine.ts
	Product.ts
	VendingState.ts
	IdleState.ts
	HasCoinState.ts
	ProductSelectedState.ts
	interfaces/
		IVendingState.ts
test/
input.txt
```

## Prerequisites

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run the Program

1. Add commands to `input.txt` (or create your own input file).
2. Run:

```bash
npx ts-node src/main.ts input.txt
```

## Run Tests

```bash
npm test -- --runInBand
```

## Build

```bash
npm run build
```
