import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom';

export default function Student() {
    const [studentName, setStudentName] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setStudentName(e.target.value);
    }
    const [name, SetName] = useSearchParams();
    const handleClick = () => {
        SetName({
            name: studentName,
            age:'18'
        })
    }
  return (
    <div>
      <h1>Trang hoc sinh</h1>
      <input type="text" placeholder='Nhap ten sinh vien' onChange={handleChange}/>
      <button onClick={handleClick}>Tim kiem</button>
      <h2>Name ms nhap : {name.get('name')}</h2>
    </div>
  )
}
