// Problem 1

function filterEvenNumbers(numbers: number[]): number[] {
    return numbers.filter(num => num % 2 === 0);
};

filterEvenNumbers([1, 2, 3, 4, 5, 6]);


// Problem 2

function reverseString(text: string):string {
    const reverseText = text.split('').reverse().join('');

    return reverseText;
}

reverseString("typescript");


// Problem 3

type StringOrNumber = string | number;

function checkType(value: StringOrNumber): "String" | "Number" {
    if (typeof value === "string") {
        return "String";
    } else {
        return "Number";
    }
}

checkType(19);


// Problem 4

function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
    return object[key];
}

const user = { id: 1, name: "John Doe", age: 21 };
getProperty(user, "name");


// Problem 5

interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

interface BookWithReadStatus extends Book {
    isRead: boolean;
}

function toggleReadStatus(book: Book, isRead: boolean = true): BookWithReadStatus {
    const newBook = {
        ...book,
        isRead
    }
    return newBook;
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
toggleReadStatus(myBook);


// Problem 6

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails():string {
        return (`Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`);
    }
}

const student = new Student("Alice", 20, "A");
student.getDetails();


// Problem 7

function getIntersection(array1: number[], array2: number[]): number[] {
    const newArray: number[] = array1.filter(item => array2.includes(item));

    return newArray;
}

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
