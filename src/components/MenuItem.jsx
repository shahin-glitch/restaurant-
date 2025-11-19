import React from 'react'

export default function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <article className="menu-card" aria-label={name}>
      <div className="menu-card-header">
        <h3 className="menu-name">{name}</h3>
        <span className="menu-price">₹{price}</span>
      </div>

      <p className="menu-category">{category}</p>
      <p className="menu-description">{description}</p>

      {isVegetarian ? (
        <span className="veg-badge" aria-hidden="true">Vegetarian</span>
      ) : null}
    </article>
  )
}
