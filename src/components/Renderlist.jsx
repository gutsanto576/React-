export default function Renderlist (){

 let data = [
    {name : "prasad","age":21},
    {name : "rahul","age":20}, 
    {name : "priya","age":19},
    {name : "sahil","age":15},
    {name : "avinka","age":18},
 ]
 return (
 <p>
    {data.map((item,index)=>{
        return<tr key = {index}>
<td>My name is {item.name}</td><td>am {item.age}
years old</td></tr>
    })}
 </p>
)
 }