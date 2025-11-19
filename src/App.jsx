import React from 'react'
import MenuItem from './components/MenuItem'
import { mainCourses, desserts } from './data/menuData'

export default function App() {
  const totalItems = mainCourses.length + desserts.length
  const currentYear = new Date().getFullYear()

  return (
    <div className="app">
      <header className="header">
        <h1>Spice & Serve</h1>
        <p className="tagline">Delicious Food, Made Fresh Daily</p>
      </header>

      <main className="content">
        <section className="menu-section">
          <h2>Main Courses</h2>
          <div className="grid">
            {mainCourses.map(item => (
              <MenuItem
                key={item.id}
                name={item.name}
                category={item.category}
                price={item.price}
                description={item.description}
                isVegetarian={item.isVegetarian}
              />
            ))}
          </div>
        </section>

        <section className="menu-section">
          <h2>Desserts</h2>
          <div className="grid">
            {desserts.map(item => (
              <MenuItem
                key={item.id}
                name={item.name}
                category={item.category}
                price={item.price}
                description={item.description}
                isVegetarian={item.isVegetarian}
              />
            ))}
          </div>
        </section>

        <aside className="restaurant-info">
          <h3>Restaurant Info</h3>
          <p>Total items: {totalItems}</p>
          <p>Open Daily: 11 AM - 10 PM</p>
          <p>Contact: +91-98765-43210</p>
        </aside>
      </main>

      <footer className="footer">
        <p>Spice & Serve • contact@spiceandserve.com • © {currentYear} Spice & Serve</p>
      </footer>
    </div>
  )
}
