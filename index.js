//React 
//JS Library for creatibng UI

//The official page for react is react.dev.


//JSX - JavaScript Extension Syntax

//It lets us write HTML directly inside JS.


//Set up Local Environment

//Create-React-App v/s Vite

//npm create vite@latest

//npm run dev    //to start the server


//Re-write App

//import "./App.css";

/* 
function App() {
    return <h1>Hello World!</h1>;
}

export default App;
*/

//Our 1st Component
//Component is a reusable & independent piece of code.

//Creating a component

/* 
function Title(){
    return(
        <h1>Hello World!</h1>
    );
}
*/

//Rendering a component
//<Title> </Title>     <Title/>


//Import-Export

//Import
//import Title from "./Title.jsx";

//Default Export
//export default Title;

//Named Export
//export { Title };

//import { Title } from "/Title.jsx"

//In summary, named exports are useful when you want to export multiple values and import them with their specific names, while default exports are handy for exporting a single value and giving it a custom name when importing. The choice between the two depends on the structure and requirements of your codebase.


//Writing Markup in JSX

// 1. Return a single root element.
// 2. Close all the tags.
// 3. camelCase most of the things.


//React Fragment
//Fragment let you group a list of children without adding extra nodes to the DOM.

// <>.....</>


//JSX with Curly Braces
//It lets you write pure javascript in the curly braces.

/*
function Title() {
    return <p>2 * 2 = {2 * 2}</p>;
}
*/    

/*
function Title(){
    let msg = "hello world!"
    return <p>message says {msg}</p>
}
*/   


//Structuring Components


//Style Components

/*
import "./Product.css";

export default function Product() {
    return (
        <div className="Product">
           <h4>Product Title</h4>
           <p>Product Description</p>
        </div>
    );
}

.Product {
    border : 1px solid white;
    margin-bottom : 5px;
    border-radius : 14px;
}
*/