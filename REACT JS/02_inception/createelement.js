/*const heading = React.createElement("h1", { id: "name" }, "My Name is Madane Prathamesh");

const root1 = document.querySelector("#root");  // Correctly select the DOM element
const root = ReactDOM.createRoot(root1);        // Pass the DOM element, not a string

root.render(heading);                           // Render the element
 
console.log(heading);//have in object form

ReactElement(object)=>HTML(Browser reads vai Virtual DOM)

*/



// neste elements 
const root1=document.querySelector("#root")
const parent=React.createElement("div",
    {id:"parent"},
    React.createElement("div",{id:"child"},
    React.createElement("h1",{},"Hello This is nested Element Creation")
))
const root2=ReactDOM.createRoot(document.querySelector("#root"))

root2.render(parent)

//creating childs and siblings
const root3=document.getElementById('root1');
const parent1=React.createElement("div",
    {id:"paretnt1"},[
    React.createElement("h1",{id:"child1"},
        [React.createElement("h4",{id:"child1-child1"},"I am the child1 of child1"),
            React.createElement("h5",{id:"child2-child1"},"I am the child2 of child 1")
        ]
    ),
    React.createElement("h1",{id:"child2"},"I am chlid number 2")]
)

const root4=ReactDOM.createRoot(root3)
root4.render(parent1)
const h1=document.getElementById("h1")
h1.innerHTML+=root4.render(parent1)