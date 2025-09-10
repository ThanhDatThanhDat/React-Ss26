import React from 'react'
import { useParams } from 'react-router-dom'

export default function ProductDetail() {
    const param = useParams()
  return (
    <div>
      <h1>Name = {param.name}</h1>
    </div>
  )
}
