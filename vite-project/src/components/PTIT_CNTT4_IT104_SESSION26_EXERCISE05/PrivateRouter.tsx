import React from 'react'
import { Navigate } from 'react-router-dom';

export default function PrivateRouter(props:any) {
    <h1>Trang chu</h1>
    const authentic = false;
    if(!authentic){
        return <Navigate to="/login"></Navigate>
    }
    return props.element;
}
