import React from "react";
import ReactDOM from "react-dom"
import { Routes,MemoryRouter as Router, Route, Link } from "react-router-dom";
const Home=()=><h1>Home page</h1>
const Page1=()=><h1> This is PAge 1</h1>
const Page2=()=><h1>  This is PAge 2</h1>
const Page3=()=><h1> This is PAge 3</h1>
const App=()=>{
    return(
        <div>
            <Router>
                <Routes>
                  <Route exact path="/" element={<Home/>}/>
                  <Route exact path="/page1" element={<Page1/>}/>
                  <Route exact path="/page2" element={<Page2/>}/>
                  <Route exact path="/page3" element={<Page3/>}/>

                </Routes>
                <div>
                    <ul>
                        <li><Link to="/"> Home</Link></li>
                        <li><Link to="/page1">Page1 </Link></li>
                        <li><Link to="/page2"> page 2</Link></li>
                        <li><Link to="/page3">Page 3</Link></li>
                    </ul>
                </div>
            </Router>
        </div>
    )
}

const root=ReactDOM.createRoot(document.querySelector("#root"))
root.render(<App/>)