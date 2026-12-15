let limit = prompt("რამდენამდე ვითამაშოთ? (1–100)");
let playagain;


while (playagain || playagain == null) {
    limit = prompt("რამდენამდე ვითამაშოთ? (1–100)");
    while (limit > 100 || limit < 1) {
        limit = prompt("ჩაწერე რიცხვი 1-დან 100-მდე:");
    }
    if (limit === null || limit === undefined) {
        console.log("თამაში გაუქმდა");
        alert("თამაში გაუქმდა");
    }

    let fizz = 0;
    let fizzbuzz = 0;
    let buzz = 0;
    let skipped = 0;
    let numbers = 0;


    for (let i = 1; i <= limit; i++) {
        if (i % 7 === 0) {
            skipped++;
            continue;
        }else if (i % 3 === 0 && i % 5 === 0) {
            console.log("Fizzbuzz");
            fizzbuzz++;
        } else if (i % 3 === 0) {
            console.log("Fizz");
            fizz++;
        } else if (i % 5 === 0) {
            console.log("Buzz");
            buzz++;
        } else {
            console.log(i);
            numbers++;
        }

    }

    let words = fizz + fizzbuzz + buzz;

    console.log(`Fizz: ${fizz}, Buzz: ${buzz}, FizzBuzz: ${fizzbuzz}, skipped: ${skipped}`);
    alert(`თამაში დასრულდა: ${numbers} რიცხვი, ${words} სიტყვა, skipped ${skipped}`);

    playagain = confirm("კიდევ ვითამაშოთ?")
}
