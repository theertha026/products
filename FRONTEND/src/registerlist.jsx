function RegistertList(){
     const [Users,SetUsers]=useState([])
const GetData=async()=>{
    let res=await fetch(`http://localhost:8000/Users`)
    let data=await res.json()
    SetUsers(data)

}
useEffect(()=>{
    GetData()
},[])
    return(
       
        <>
         {
            Users.map(item=><Col key={item.id}>
        <h4>{item.email}</h4>
        <h6>{item.password}</h6>
       
        </Col>)
        }
        
        </>
    )
}
export default RegistertList