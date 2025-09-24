let score = prompt("entrer la note entre 0 et 100");

switch (true) {
    case (score >= 90 && score <= 100 ) :
        console.log("votre note est A ");
        break;
    
    case (score>=80 && score<=89):
        console.log("votre note est B");
        break;
    
    case (score>=70 && score<=79):
        console.log("votre note est C");
        break;
    
    case (score>=60 && score<= 69):
        console.log("votre note est D");
        break;
    
    case (score<=60):
        console.log("votre note est F");
        break

}
