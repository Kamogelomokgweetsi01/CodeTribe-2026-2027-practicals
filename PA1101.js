const libraryName = "City Library";

class Book {
    

    constructor(name, author, genre, year){
        this.name = name;
        this.author = author;
        this.genre = genre;
        this.year = year;

    }
    displayInfo(){
        let bookInfo = `Title: ${this.name}, Author: ${this.author}, Genre: ${this.genre}, Year: ${this.year}`;
        console.log(bookInfo);
    }
} 



let Book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "Novel", 1925)
let Book2 = new Book("To Kill a Mockingbird", "Harper Lee", "Novel", 1960)
let Book3 = new Book("1984", "George Orwell", "Dystopian", 1949)