import React, { useState } from 'react';
import { getModel } from '../logic/businessLogic';

import '../css/HoverComponent.css';

function Map() {

  //---
  const [model, setModel] = useState(localStorage.getItem('model'));

  //---
  function Map() {
    return <img src={'/data/map/tutzing.svg'} alt="map" />;
  }

  //---
  function Point({ name, amount, x, y }) {
    return <div className="container" style={{ position: 'absolute', top: x + '%', left: y + '50%' }}>
      <div className="hoverTarget"
        style={{ transform: 'translate(-50%, -50%)', width: '15px', height: '15px', backgroundColor: 'red', borderRadius: '50%' }}
      ></div>
      <div className="showOnHover"
        style={{ backgroundColor: 'red', position: 'relative', bottom: '65px' }}>
        <div>Магазин: {name}</div>
        <div>Товара: {amount} шт.</div>
      </div>
    </div >;
  }

  //---
  function Points({ model }) {
    const points = JSON.parse(model)||[];
    return (
      <div>
        {points.map((point, index) => (
          <Point name={point.name} amount={point.amount} key={index} x={point.x} y={point.y} />
        ))}
      </div>
    );
  }

  getModel(setModel);

  return (
    <div>
      <div style={{ position: 'relative', border: '1px solid black', display: 'inline-block' }}>
        <Map />
        <Points model={model} />
      </div>
    </div>
  );
}

export default Map;
