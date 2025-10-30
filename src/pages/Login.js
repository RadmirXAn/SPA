import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { isAuthorized } from '../logic/businessLogic';
import { authorization } from '../logic/businessLogic';

function Login() {

  //---
  const navigate = useNavigate();
  const [login, setLogin] = useState(localStorage.getItem('login'));
  const [password, setPassword] = useState(localStorage.getItem('password'));

  //---
  if (isAuthorized()) {
    return <Navigate to={'/map/'+login} replace />; // Переход на страницу после проверки
  }

  //---
  const onChangeLogin = (event) => {
    setLogin(event.target.value);
    localStorage.setItem('login', event.target.value);
  };

  //---
  const onChangePassword = (event) => {
    setPassword(event.target.value);
    localStorage.setItem('password', event.target.value);
  };

  //---
  function onLogin() {
    authorization(
      () => {
        navigate('/map/'+login); // Переход на страницу        
      }
    );
  }

  return (
    <div>
      <h2>Авторизация</h2>
      <input type='text' placeholder='Введите ваш логин' value={login} onChange={onChangeLogin} ></input>
      <br></br>
      <input type='password' placeholder='Введите ваш пароль' value={password} onChange={onChangePassword} ></input>
      <br></br>
      <button onClick={onLogin}>Вход</button>
    </div>
  );
}

export default Login;
