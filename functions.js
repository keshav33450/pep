console.log("functions in js")
function add(a,b){
    return a+b
}function addd() {
    console.log("adding function")
}

add()
let addresult = add(2,3)
console.log(addresult)
var a =1
var b =2
let adddd =function(a,b){
    return a+b
}
console.log(adddd(a, b))
let result = (a,b) => {return a+b}
console.log(result(a, b))
 console.log("inner & outer function in js")
    function outer(){
        a=10
        b=20
        result = a+b
        if(a>=b){
            console.log("a is greater than or equal to b")
        }
        console.log("outer function")
        function inner(){
            a=5
            b=10
            result = a+b
            console.log("values inside inner function",result)
        }
        console.log("values inside outer function",result)
        inner()
    }
    