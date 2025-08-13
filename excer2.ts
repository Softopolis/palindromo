//ARRAYS

let matriz=[[3,1,65,3,9,13],
            [1,9,61,2,1,11],
            [65,0,6,23,2,7],
            [3,10,4,2,2,7],
            [9,14,7,5,24,1],
            [13,7,9,2,76,5]];  

function validate_columns(cant:number):boolean{
   var result: boolean=true;
    for(let x:number=0;x< cant;x++){
    if(matriz[x].length!=cant){
        result=false;
        break;
    }
    
   } 

    return result;
}

function validate_first_rows_elements_with_columns(): boolean{
    var result:boolean=true; 
    for(let x:number=0;x<matriz.length;x++){
        if(matriz[x][0]==matriz[0][x]){
            // console.log(`${matriz[x][0]} - ${matriz[0][x]}`);
            result=true;
        }else{
            result=false;
            break;
        }
     }
     return result;
}

function palindromo():boolean{
    console.log(matriz.length);
    var validar:boolean=false;
    if(matriz.length%3==0){//First condition: Its amount of rows must be divisible by three.
        
       if(validate_columns(matriz.length)){
        //second condition: the amount of columns must be equals to the amount of rows.
         if(validate_first_rows_elements_with_columns()){//The first element of each row must to be equals to the first element of each column. 
           validar=true;
         }       

       }
        //console.log(validate_columns(matriz.length));
    } 
    
    return validar;
}

console.log(palindromo());
