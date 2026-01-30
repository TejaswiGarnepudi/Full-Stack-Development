// console.log(window.document.body);
// const para=document.getElementById("para")
// console.log(para)
// para.style.background="pink"
// const container =document.getElementsByClassName("container");
// console.log(container); // will not work as getElementsByClassName returns HTMLCollection
// container[0].style.background="blue"
// container[1].style.background="pink"
// container[2].style.background="yellow"
// container[3].style.background="green"
// const btn = document.getElementsByTagName("button");
// btn[0].style.background = "red";
// btn[1].style.background = "blue";
// btn[2].style.background = "green";
// btn[3].style.background = "yellow";
// document.querySelector(".container").style.background="red"
// document.querySelector("button").style.color="pink"

// const container=document.querySelectorAll(".container");
// console.log(container)
// container.forEach((item)=>{
//     item.style.background="red"
// })

// const button=document.querySelectorAll(".button");
// console.log(button)
// container.forEach((item)=>{
//     item.style.background="red"
// })

// day7
const textvisible=document.getElementById("textvisible")
textvisible.textContent="this is visible content";
const main=document.getElementById("main")
main.innerHTML="<h1>this is visible content 1</h1>"
main.innerHTML=`<h1>This is content</h1>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quae porro sit veritatis enim unde architecto sunt quasi voluptatem obcaecati consequuntur mollitia impedit ullam eligendi vitae, sed deserunt minus similique quibusdam.</p>
        <img src="../../Image/images.jpg" alt="">`
const maindiv=document.getElementById("maindiv")
const card=document.createElement("div")
card.setAttribute("class","card")
card.innerHTML="<h1> This is the appended text</h1>"
maindiv.appendChild(card)

const alertbtn= document.querySelector("#alertbtn")

alertbtn.addEventListener('click',()=>{
    const name="adam"
    alert(`hello, ${name}`)
})
