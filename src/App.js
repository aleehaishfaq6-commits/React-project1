import './App.css'
import Navbar from './Components/Navbar';
import About from './Components/About'
import TextForm from './Components/TextForm'
import Alert from './Components/Alert'
import React, {useState} from 'react'
import { BrowserRouter , HashRouter, Routes, Route } from 'react-router-dom';
function App(){
  const [mode, setmode]= useState('light');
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

  const togglemode =(cls)=>{
  removeClasses()
  if(cls === 'dark'){
   document.body.classList.add('bg-'+cls)
   document.body.style.color='white'
  }
  else if(cls === 'light'){
     document.body.classList.add('bg-'+cls)
     document.body.style.color='black'
  }
  else{
    document.body.classList.add('bg-'+cls)

  }
  }
   const removeClasses = ()=> {
   document.body.classList.remove('bg-primary')
   document.body.classList.remove('bg-warning')
    document.body.classList.remove('bg-success')
     document.body.classList.remove('bg-danger')
      document.body.classList.remove('bg-dark')
       document.body.classList.remove('bg-light')
   }
   return(
  <>
  <HashRouter>
   <Navbar title="TextUtils" about="About" mode={mode} togglemode ={togglemode}/>
   <Alert alert={alert}/>
   <div className='container my-3'>
  <Routes>
    <Route exact path="/about" element={<About mode={mode}/>} />
    <Route path="/" element={<TextForm mode={mode} heading = "Try TextUtils -Word Counter,Character Counter,Remove Extra Spaces"/>} />
  </Routes>
    </div>
  </HashRouter>
  
  </>
 );
}

export default App;
