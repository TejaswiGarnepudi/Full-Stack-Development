// "use strict"
// console.log(this);

// function greet(){
//     console.log(this);
// }
// greet();

// const arrow=() => {
//     console.log(this);
// }
// arrow();

// const obj={
//     name: 'adam',
//     greet: function(){ 
//         console.log(this.name);
//     }
// }
// obj.greet();
"use strict"
c=10
console.log(c); //undeclared variable error in strict mode

function add(a,a,b){ // duplicate variable error in strict mode
    const output=a+b+a;
    console.log(output);    
}
add(1,2,3);
// // call method
// function greet3(greet,message){
//     console.log(` ${greet} ${this.name} , ${message}`) 
// }
// let person1={
//     name:"adam"
// }

// greet3.call(person1,"hello","how are you?");

// // apply method
// function greet2(greet,message){
//     console.log(` ${greet} ${this.name} , ${message}`) 
// }
// let person2={
//     name:"adam"
// }

// greet2.apply(person2,["hello","how are you?"]);

// // bind method
// function greet1(greet,message){
//     console.log(` ${greet} ${this.name} , ${message}`) 
// }
// let person={
//     name:"adam"
// }

// const bindFun = greet1.bind(person,"hello","how are you?");
// bindFun();
