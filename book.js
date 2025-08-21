function book(title,author,pages,read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    
    this.info = function (){
        return this.title+" By "+this.author+this.pages+this.read;
    };
};

const book1 = new book("Book1","Dendup",104,true);
console.log(book1.info());
