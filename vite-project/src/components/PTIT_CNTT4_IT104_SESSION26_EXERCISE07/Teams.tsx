import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function Teams() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Teams</h2>
      <ul>
        <li><Link to="team-a">Team A</Link></li>
        <li><Link to="team-b">Team B</Link></li>
        <li><Link to="team-c">Team C</Link></li>
      </ul>

      <Outlet />
    </div>
  );
}