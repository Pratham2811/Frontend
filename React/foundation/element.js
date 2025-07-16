import React from "react"
import ReactDOM from "react-dom/client"

const jsxHeading=<h1>This Is Hello From JSX</h1>
const root=ReactDOM.createRoot(document.querySelector("#root"))

//if we write jsx in one it is valid and have no strict regulation babel understand it 
// but if we have write the jsx in multile line then we have to write it in parathesis because babel understand it from where the jsx in ending and starting 
const jsxNestedElement=(<div>
    <h1>Hello this is the child of Div</h1>
    <h2>Hello this is 2nd child</h2>
    <img src="https://images.unsplash.com/photo-1729631879398-a945986437b4?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"></img>
</div>)



const jsxTables=(<table>
    <th>Name</th>
    <th>Age</th>
    <tr>
        <td>Prathamesh</td>
        <td>19</td>
    </tr>
    <tr>
        <td>Sakshi</td>
        <td>19</td>
    </tr>
    <tr>
        <table>
            <th>Occupation</th>
            <th>Salary</th>
            <tr>
                <td>SDE</td>
                <td>200000/m</td>
            </tr>
        </table>
    </tr>
</table>)
root.render([jsxHeading,jsxNestedElement,jsxTables])
console.log(jsxTables);
