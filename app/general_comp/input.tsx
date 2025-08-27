
const Input = (props)=>{
return(

    <input className={props.className}
        id={props.id}
        type = {props.type}
        value = {props.value}
        placeholder= {props.placeholder}
        onChange={props.onChange}
    />

)
}

export default Input