import React from "react";
import ReactDOM from "react-dom/client";

/*React component
There are 2 eact component 
a)Classbase component

b)FUnctional componenet 

we are using ZFUnctional component 

Functional component are the simple javascript function which returns some jsx code aor React component .
##React Element and Compnents are diffrent 
*/

//Creating React component

const HeadComponent=()=>(

   <div>
            <h1>This is the React Funtional component </h1>
            <h2>This is the React Funtional component </h2>

    </div>

);


//Above function will retun the react component and jsx code 

//Rendering the react component 

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<HeadComponent/>);
const head=HeadComponent();
console.log(head);


//Component composition => Adding orinjrct a component in to a component

const Title=()=>(
    <h1>This Is the Tag Of jsx Of the Title function and we are goin to see Componenet composition</h1>
);

const Head=()=>(
    <div>
        <h1>Below Text is from Title Componenet</h1>
        <Title/>
    </div>
);

const root2=ReactDOM.createRoot(document.querySelector("#root2"));
root2.render(<Head/>)


// as we can add component into the component we can vanialla javascript into the jsx
//we can add react element as well in jsx 

const number=2000


const elem=(
   <div>
     <h3>This the react element adding after any tag added like number of vanilla javascript</h3>
     
   </div>
)
const elem2=(
    <div>
        <h4>This also react element added in h1 tag of react component </h4>
    </div>
)
const HeadComponent2=()=>(
      <div>
           <h1>In This Seciton we are going to add the javascript to jsx using curly braces </h1>
          <h2>{number} This  number is taken from javascript variable and added to React component throught the curly braces</h2>

          {elem2} <h1>Now we adding the react elemnt to the component </h1>
          {elem}
      </div>
   

)


//adding component and the javascript to react elemrnt

const elem3=(
    <div>
        <h1>Namste React </h1>
        <h1>From Below I addded React Component and all below text is from react element </h1>
        <HeadComponent2/>
        {number}
    </div>
)
const root3=ReactDOM.createRoot(document.querySelector("#root3"))
root3.render([<HeadComponent2/>,elem3])