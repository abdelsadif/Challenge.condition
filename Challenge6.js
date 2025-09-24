let Ann = prompt("entrer une année : ");

if (Ann % 4 == 0 && Ann % 100 !== 0){
    console.log("c'est une année bissextil ");
}

else{
    console.log("ce n'est pas une année bissextile ");
}
