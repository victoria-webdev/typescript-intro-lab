let title: string = "The Stranger";
let author: string = "Albert Camus";
let isAvailable: boolean = true;

function getBookInfo(title: string, author: string): string {
    return `${title} — ${author}`;
}

console.log(getBookInfo(title, author));

function getAvailabilityMessage(isAvailable: boolean): string {
    if (isAvailable) {
        return "Book is available";
    } else {
        return "Book is borrowed";
    }
}

console.log(getAvailabilityMessage(isAvailable));
console.log(getAvailabilityMessage(!isAvailable));