const Img = (props) => {
  return (
  <>
  <img 
      style={props.style}
      src={props.src}
      className={props.className}
    />
  </>)
}

const ImgDiv = (props)=>{
  return(
    <>
      <div 
      className={props.divClassName}
      style={props.divStyle}
      >
        <p>{props.pText}</p>
        <Img 
          style={props.Imgstyle}
          src={props.Imgsrc}
          className={props.ImgclassName}
        />
      </div>
    </>
  )
}

export default Img
export {ImgDiv}