# How the Four Pillars of OOP Help Manage Logic in Large TypeScript Projects

## Introduction

Object-Oriented Programming (OOP) is very important in large TypeScript projects.  
When applications become bigger, managing code becomes difficult. OOP helps developers organize logic, reuse code, and reduce complexity.

The four main pillars of OOP are:
1. Inheritance
2. Polymorphism
3. Abstraction
4. Encapsulation

In this blog, I will explain how these four pillars help developers write clean and manageable TypeScript code.

## Inheritance

Inheritance allows one class to use properties and methods from another class.

    ```typescript
    class Animal {
		   move() {
		       console.log("Animal is moving");
		   }
    }
    class Dog extends Animal {
	    bark() {
	        console.log("Dog is barking");
	    }
    }
    const dog = new Dog();
    dog.move();
    dog.bark()
    ```

### Benefits
-   Reduces duplicate code
-   Makes code reusable

## Polymorphism

Polymorphism means one method can behave differently in different classes.

    ```typescript
    class Animal {
	    sound() {
	        console.log("Animal makes sound");
	    }
    }
    class Cat extends Animal {
	    sound() {
	        console.log("Cat says meow");
	    }
    }
    class Cow extends Animal {
	    sound() {
	        console.log("Cow says moo");
	    }
    }
    ```

### Benefits
-   Makes code flexible
-   Helps handle multiple objects easily
-   Improves maintainability

## Abstraction

Abstraction hides unnecessary details and shows only important features.

    ```typescript
    abstract class Payment {    
	    abstract pay(amount: number):void;
	   }
	   class BankPayment extends Payment {    
	   pay(amount:
	    number): void {        
	    console.log(`Paid ${amount} using bank payment`);    
	    }
    }
    ```


### Benefits
-   Reduces complexity
-   Keeps code clean
-   Helps teams follow a common structure

## Encapsulation

Encapsulation means protecting data inside a class. We use `private` or `protected` to control access.

    ```typescript
    class BankAccount {
	    private balance: number = 5000;
	    getBalance() {
	        return this.balance;
	    }
    }
    const account = new BankAccount();
    console.log(account.getBalance());
    ```

### Benefits 
-   Protects important data
-   Prevents accidental changes
-   Makes code more secure

## Conclusion
The four pillars of OOP are very useful in TypeScript development. They help developers manage logic, organize code, and reduce complexity in large applications.