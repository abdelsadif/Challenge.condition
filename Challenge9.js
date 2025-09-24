let N = prompt("donner un nombre : ");

switch (true){
    case (N%3==0) :
        console.log("Fizz");
    break;

    case (N%5==0) :
        console.log("Buzz");
    break;

    case (N%3==0 && N%5==0):
        console.log("FizzBuzz");
    break;

default : 
    console.log("ressayer une autre fois");

}