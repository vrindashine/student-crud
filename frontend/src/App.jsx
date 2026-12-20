import { useState,useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [count, setCount] = useState(0)
  const [students,setStudents]=useState([])
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [editId,setEditId]=useState(null)
  useEffect(()=>{
    const fetchStudents=async()=>{
      const response=await axios.get("http://localhost:5000/api/students")
      setStudents(response.data.students)
    }
    fetchStudents()
  },[])
  const handleSubmit = async(e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/students",{name,email})
   
    const response=await axios.get("http://localhost:5000/api/students")
    setStudents(response.data.students)
     setName("")
    setEmail("")
};
const handleEdit=(student)=>{
  setEditId(student._id)
  setName(student.name)
  setEmail(student.email)
}
const handleUpdate=async()=>{
  await axios.put(`http://localhost:5000/api/students/${editId}`,{name,email})
  const response = await axios.get("http://localhost:5000/api/students")
  setStudents(response.data.students)
  setName("")
  setEmail("")
  setEditId(null)
}
const handleDelete=async(id)=>{
  await axios.delete(`http://localhost:5000/api/students/${id}`)
  const response=await axios.get("http://localhost:5000/api/students")
  setStudents(response.data.students)
}
  return (
   <div className='container'>
    <h1 className='heading'>Student management</h1>
    <p className='subtitle'>Manage your student records easily</p>
    {
      students.map((student)=>(
        <div className="student-card" key={student._id}>
          <h3>{student.name}</h3>
          <p>{student.email}</p>
          <button className="edit-btn" onClick={()=>{handleEdit(student)}}>Edit</button>
          <button className="delete-btn" onClick={()=>{handleDelete(student._id)}}>Delete</button>
          
        </div>
      ))
    }
    <form className='student-form' onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
      <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Enter email'/>
      <button type='submit' className="add-btn">Add Student</button>
      <button type='button' className="update-btn" onClick={handleUpdate}>Update student</button>
    </form>
   </div>

  )
}

export default App
