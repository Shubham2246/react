//this is the entry point file


//this is the parent component  //main fucntion jasto


import Header from "./header"
import Footer from "./footer"
import {useState} from "react";
import SumCard from "./sumCard";

function App(){
  const [a, setA]=useState(10);
  //setA is the method used to update value  of a
  //useState is the constructor to initialize a
  const[b, setB]=useState(20);
  const[res, setRes] =useState(null);
  return<div>
          <Header/> 
          <SumCard a={a} b={b} setRes={setRes}/>
          <p>res: {res}</p>
          <Footer/>
          
    </div>
}//parent chai hunai paryo so <div> rakheko bind garna



//function eturns jsx (html+js)

export default App;


// react works in the concept of pure functio
