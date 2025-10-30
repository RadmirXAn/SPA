import React, { useState } from 'react';
import { useParams } from "react-router";
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { unauthorization } from '../logic/businessLogic';
import { isAuthorized } from '../logic/businessLogic';

function MapBar() {

  //---
  const navigate = useNavigate();
  const [login] = useState(localStorage.getItem('login'));
  const { user } = useParams();

  //---
  if (!isAuthorized()) {
    return <Navigate to="/login" replace />; // Переход на страницу после проверки
  }

  if(user!==login){
    return <Navigate to={'/map/'+login} replace />; // Переход на страницу после проверки
  }

  //---
  function onLogout() {
    unauthorization();
    navigate('/login'); // Переход на страницу
  }

  return (
    <div>
      <h2>Карта</h2>
      <button onClick={onLogout}>Выход</button>
      <br />
      <br />
      <Outlet />
    </div>
  );
}

export default MapBar;
