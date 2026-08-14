import React , {useState} from 'react'

export default function TextForm(props){
  const [text,setText] = useState("")
  const[fword,setfword] = useState("")
  const[rword,setrword]=useState("")
  const handlerChange = (event)=>{
      setText(event.target.value)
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
      <h1 className='mb-4'>{props.heading}</h1>
 <div className="mb-3">
  <label htmlFor="exampleFormControlTextarea1" className="form-label">Example TextArea</label>
   <textarea  style={{backgroundColor:props.mode === 'dark'?'#13466e':'white', color:props.mode === 'light'?'black':'white'}}className="form-control" onChange={handlerChange}  id="exampleFormControlTextarea1" value = {text} rows="10"></textarea></div>
<button disabled={text.length === 0} onClick={handlerClick}className='btn btn-primary mx-2 my-2' >Convert to upper case</button>
<button disabled={text.length === 0} onClick={handlelowClick}className='btn btn-primary mx-2 my-2'>Convert to lower case</button>
<button disabled={text.length === 0} onClick={inverseClick}className='btn btn-primary mx-2 my-2'>Convert inverse case</button>
<button disabled={text.length === 0}  onClick={capitalizeWordClick}className='btn btn-primary mx-2 my-2'>Capitalize words</button>
<button disabled={text.length === 0} onClick={copy}className='btn btn-primary mx-2 my-2'>Copy Text</button>
<button disabled={text.length === 0} onClick={removeExtraSpace}className='btn btn-primary'>Remove Extra Spaces</button>
</div>

<div className="container my-4" >
  <h2 className="my-3">Your Text Summary</h2>
  <p>{text.split(/\s+/).filter((element)=>{return element.length!=0}).length} Words</p>
    <p>{text.length} Characters</p>
   <p> {0.008 * text.split(" ").filter((el)=>{
    return el.length!==0
   }).length} Minutes read</p>
  <h2>Preview</h2>
  <p>{text.length>0?text:"Nothing to preview here"}</p>
</div>
<div className='container' my-4>
  <input onChange ={findword} type='text'  placeholder='find word' value={fword} /><br></br>
  <input onChange ={replaceword} type='text'  placeholder='Replace with' value={rword} />
  <button onClick={replace}className='btn btn-primary mx-4 my-4'>Replace All</button>
</div>
  </>
    );
}