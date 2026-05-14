import React from "react";

const Card = ({ props }) => {
  return (
    <div className="card">
      <div>
        <img src={props.image} alt="recipe" />
      </div>

      <div className="card-content">
        <h2>{props.name}</h2>
        <p>⭐ {props.rating}</p>
      </div>
    </div>
  );
};

export default Card;