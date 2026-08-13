import './App.css'
import Navbar from './Components/Navbar';
// import About from './Components/About'
import TextForm from './Components/TextForm'
import Alert from './Components/Alert'
import React, {useState} from 'react'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App(){
  const [mode, setmode]= useState('light');
  const [gmode, setgmode]=useState(null)
   const [omode, setomode]=useState(null)
  const [alert,setalert]=useState(null);
  const showalert=(message,type)=>{
    setalert({
      msg:message,
      type:type
    });
    setTimeout(()=>{
   setalert(null)
    },1500)
  }
const greenmode = ()=>{
  if(gmode === null){
  setgmode('green')
  document.body.style.backgroundColor="#04523b"
  document.body.style.color ='white'
  document.title ="TextUtils-Green"
  showalert("Green mode has been enabled","success")
  }
  else{
    setgmode(null)
    document.body.style.backgroundColor='white'
    document.body.style.color ='black'
    document.title ="TextUtils-Home"
  }
}
const orangemode = ()=>{
  if(omode === null){
  setomode('orange')
  document.body.style.backgroundColor="#d56b2e"
  document.body.style.color ='black'
  document.title ="TextUtils-Orange"
  showalert("orange mode has been enabled","success")
  }
  else{
    setomode(null)
    document.body.style.backgroundColor='white'
    document.body.style.color ='black'
    document.title ="TextUtils-Home"
  }
}
  const togglemode =()=>{
    if(mode === 'light'){
      setmode('dark')
      document.body.style.backgroundColor='#042743'
      document.body.style.color ='white'
      showalert("Dark mode has been enabled","success")
      document.title ="TextUtils-Dark"

    }
    else{
      setmode('light')
       document.body.style.backgroundColor='white'
          document.body.style.color ='black'
          document.title ="TextUtils-Light"
          showalert("Light mode has been enabled","success")
    }
  }
   
   return(
  <>
  {/* <Router> */}
   <Navbar title="TextUtils" about="About" mode={mode} togglemode ={togglemode} gmode = {gmode} greenmode={greenmode} omode={omode} orangemode={orangemode}/>
   <Alert alert={alert}/>
   <div className='container my-3'>
    <TextForm/>
  {/* <Routes> */}
    {/* <Route exact path="/about" element={<About />} /> */}
    {/* <Route path="/" element={<TextForm />} /> */}
  {/* </Routes> */}
    </div>
  {/* </Router> */}
  
  </>
 );
}

export default App;
