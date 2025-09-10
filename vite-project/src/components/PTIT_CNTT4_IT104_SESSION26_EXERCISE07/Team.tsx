import React from 'react';
import { useParams } from 'react-router-dom';

export default function Team() {
  const { teamId } = useParams();

  return (
    <div>
      <h3>Chi tiết team: {teamId}</h3>
      <p>Đây là thông tin về team <strong>{teamId}</strong>.</p>
    </div>
  );
}