import React , {useState} from 'react'

export default function TextForm(props){
  const [text,setText] = useState("")
  const[fword,setfword] = useState("")
  const[rword,setrword]=useState("")
  const[word,setword] =useState(0)
  const handlewords = ()=>{
   let words = text.trim().split(/\s+/)
   text.trim() === ""? setword(0):setword(words.length)
  }
  
  const handlerChange = (event)=>{
      setText(event.target.value)
      handlewords()
      }
  const handlerClick = ()=>{
    let newText = text.toUpperCase();
    setText(newText)
  }
  const handlelowClick = ()=>{
    let newText = text.toLowerCase()
    setText(newText)
  }
  const inverseClick = ()=>{
    let newText =" "
    for(let i=text.length-1;i>=0;i--){
       newText += text[i]
    }
    setText(newText)
  }
  const capitalizeWordClick=()=>{
    let lowercase = text.toLowerCase()
    let words = text.split(" ")
let newWords = words.map((word)=>{
     return word.charAt(0).toUpperCase()+word.slice(1)
    }
    );
    let newText = newWords.join(" ")
    setText(newText)
  }
  const findword = (e)=>{
    setfword(e.target.value)
  }
  const replaceword =(e)=>{
   setrword(e.target.value)
  }
  const replace = ()=>{
    let newText = text.replaceAll(fword, rword);
    setText(newText)
  }
  const copy =()=>{
    navigator.clipboard.writeText(text)
  }
  const removeExtraSpace = ()=>{
    let newText = text.split(/\s+/)
    setText(newText.join(" "))
  }
    return(
      <>
      <div className='container'>
      <h1>{props.heading}</h1>
 <div className="mb-3">
  <label htmlFor="exampleFormControlTextarea1" className="form-label">Example TextArea</label>
  <textarea  style={{backgroundColor:props.mode === 'dark'? '#042743':'white',color:props.mode === 'dark'?'white':'black'}} onChange={handlerChange} className="form-control" id="exampleFormControlTextarea1" value = {text} rows="10"></textarea>
</div>
<button onClick={handlerClick}className='btn btn-primary mx-2' >Convert to upper case</button>
<button onClick={handlelowClick}className='btn btn-primary mx-2'>Convert to lower case</button>
<button onClick={inverseClick}className='btn btn-primary mx-2'>Convert inverse case</button>
<button onClick={capitalizeWordClick}className='btn btn-primary mx-2'>Capitalize words</button>
<button onClick={copy}className='btn btn-primary mx-2'>Copy Text</button>
<button onClick={removeExtraSpace}className='btn btn-primary'>Remove Extra Spaces</button>
</div>

<div className='container' my-4>
  <h2 class="my-3">Your Text Summary</h2>
  <p>{word} Words</p>
    <p>{text.length} Characters</p>
   <p> {0.008 * text.split(" ").length} Minutes read</p>
  <h2>Preview</h2>
  <p>{text.length>0?text:"Enter your text to preview here"}</p>
</div>
<div className='container' my-4>
  <input onChange ={findword} type='text'  placeholder='find word' value={fword} /><br></br>
  <input onChange ={replaceword} type='text'  placeholder='Replace with' value={rword} />
  <button onClick={replace}className='btn btn-primary mx-4'>Replace All</button>
</div>
  </>
    );
}