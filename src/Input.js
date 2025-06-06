export default function Input({type,value,name,onclick})
{
    console.log(type,value,name,onclick)
    return(
        <input type={type} value={value} onChange={onchange}/>
    )
}