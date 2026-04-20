import React, { useEffect, useState } from 'react'


function Forms() {
    const [name, setName] = useState({ firstName: "", lastName: "" })
    const [users,setUsers] = useState([])
    function handclick(e) {
        e.preventDefault()
        console.log(name)
    }
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res=>res.json())
        .then(data=>setUsers(data))
    })
    useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 1000);

  return () => {
    clearInterval(timer); 
  };
}, []);
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);
    return (
        <div>
            {users.map(user=><p>{user.id}{user.name}</p>)}
            <form action="">
                <input type="text" value={name.firstName} placeholder='Firstname' onChange={(e) => setName({ ...name, firstName: e.target.value, lastName: "" })} />
                <button onClick={handclick}>Submit</button>    <br />
                <input type="text" value={name.lastName} placeholder='Last name' onChange={(e) => setName({ ...name, lastName: e.target.value })} />
                <button onClick={handclick}>Add</button>
            </form>
            <p>{name.firstName} {name.lastName}</p>
        </div>
    )
}

export default Forms
