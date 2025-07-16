import React from "react"
import ReactDOM from "react-dom/client"


const root=document.querySelector('#root')
const parent = React.createElement('h1',{id:"head"},"Hello from react setup",
    React.createElement('h2',{id:"child1"},"This child1 from Parent id")
)
const root1=ReactDOM.createRoot(root)
root1.render(parent)