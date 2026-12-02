# TypeScript Intro Lab

A simple TypeScript project that demonstrates basic types and functions.

## What the program does

The program stores information about a book:
- title
- author
- availability status

It uses two functions:
- `getBookInfo()` — returns the book title and author.
- `getAvailabilityMessage()` — returns a message about book availability.

## How to run

Install dependencies:

```bash
npm install
```

Build the TypeScript code:

```bash
npm run build
```

Run the program:

```bash
npm start
```

## TypeScript vs JavaScript

JavaScript checks types mainly at runtime.

TypeScript adds static type checking. It can detect type errors before the program runs, during compilation.

For example, TypeScript reports an error if a string is passed to a function that expects a boolean.