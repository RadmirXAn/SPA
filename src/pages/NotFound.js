import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthorized } from '../logic/businessLogic';

function NotFound() {

  if (isAuthorized()) {
    return <Navigate to="/map" replace />; // Переход на страницу после проверки
  }

  return <Navigate to="/login" replace />; // Переход по умолчанию

}

export default NotFound;
