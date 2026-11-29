import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'

const planets = [
  {
    name: 'MERCURY',
    className: 'mercury',
    distance: '57.9M KM',
    radius: '2,440 KM',
    temp: '167°C',
    moons: '0',
    description: 'The smallest planet and the closest planet to the Sun.',
    speed: 5
  },
  {
    name: 'VENUS',
    className: 'venus',
    distance: '108.2M KM',
    radius: '6,052 KM',
    temp: '464°C',
    moons: '0',
    description: 'A hot world covered by thick clouds and extreme heat.',
    speed: 8
  },
  {
    name: 'EARTH',
    className: 'earth',
    distance: '149.6M KM',
    radius: '6,371 KM',
    temp: '15°C',
    moons: '1',
    description: 'Our beautiful home planet and the only known world with life.',
    speed: 11
  },
  {
    name: 'MARS',
    className: 'mars',
    distance: '227.9M KM',
    radius: '3,390 KM',
    temp: '-63°C',
    moons: '2',
    description: 'The mysterious Red Planet with a cold desert landscape.',
    speed: 14
  },
  {
    name: 'JUPITER',
    className: 'jupiter',
    distance: '778.5M KM',
    radius: '69,911 KM',
    temp: '-110°C',
    moons: '95',
    description: 'The largest planet in our solar system.',
    speed: 18
  },
  {
    name: 'SATURN',
    className: 'saturn',
    distance: '1.43B KM',
    radius: '58,232 KM',
    temp: '-140°C',
    moons: '146',
    description: 'The spectacular ringed planet of our solar system.',
    speed: 22
  },
  {
    name: 'URANUS',
    className: 'uranus',
    distance: '2.87B KM',
    radius: '25,362 KM',
    temp: '-195°C',
    moons: '28',
    description: 'An icy giant rotating almost sideways around the Sun.',
    speed: 26
  },
  {
    name: 'NEPTUNE',
    className: 'neptune',
    distance: '4.50B KM',
    radius: '24,622 KM',
    temp: '-200°C',
    moons: '16',
    description: 'A deep blue world with incredibly powerful winds.',
    speed: 30
  },
  {
    name: 'PLUTO',
    className: 'pluto',
    distance: '5.91B KM',
    radius: '1,188 KM',
    temp: '-229°C',
    moons: '5',
    description: 'A fascinating dwarf planet at the edge of our solar system.',
    speed: 35
  }
]

const orbitSizes = [
  150,
  220,
  290,
  360,
  430,
  500,
  570,
  640,
  710
]

const App = () => {

  const [selected, setSelected] = useState(2)
  const planet = planets[selected]

  return (
    <div className="space">

      {/* GALAXY BACKGROUND */}
      <div className="galaxy"></div>
      <div className="galaxy-glow"></div>

      {/* STARS */}
      <div className="stars">
        {[...Array(140)].map((_, index) => (
          <motion.span
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 67) % 100}%`
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.7, 1.5, 0.7]
            }}
            transition={{
              duration: 1.5 + (index % 4),
              repeat: Infinity,
              delay: (index % 5) * 0.4
            }}
          >
            ✦
          </motion.span>
        ))}
      </div>

      {/* SHOOTING STARS */}
      {[1, 2, 3, 4].map((item) => (
        <motion.div
          key={item}
          className="shooting-star"
          animate={{
            x: [0, 600],
            y: [0, 350],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: item * 3,
            repeatDelay: 4
          }}
        />
      ))}

      {/* HEADER */}
      <header>

        <div className="logo">
          <span>✦</span>
          COSMIC EXPLORER
          <small>9 PLANETS • 1 GALAXY • INFINITE POSSIBILITIES</small>
        </div>

        <div className="status">
          <span></span>
          SYSTEM ONLINE
        </div>

      </header>

      {/* LEFT PLANET MENU */}
      <aside className="planet-menu">

        <div className="menu-title">
          SOLAR SYSTEM
        </div>

        {planets.map((item, index) => (
          <motion.button
            key={item.name}
            className={selected === index ? 'planet-menu-item active' : 'planet-menu-item'}
            onClick={() => setSelected(index)}
            whileHover={{ x: 8 }}
          >

            <span className={`mini-planet ${item.className}`}></span>

            <span>{item.name}</span>

            {selected === index && (
              <span className="arrow">›</span>
            )}

          </motion.button>
        ))}

      </aside>

      {/* MAIN */}
      <main>

        {/* TITLE */}
        <motion.div
          className="title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p>DEEP SPACE MISSION 01</p>

          <h1>
            EXPLORE THE
            <span>UNIVERSE</span>
          </h1>

          <div className="title-line"></div>
        </motion.div>


        {/* SOLAR SYSTEM */}
        <div className="solar-system">

          {/* ORBITS + PLANETS */}
          {planets.map((item, index) => {

            const size = orbitSizes[index]

            return (
              <motion.div
                key={item.name}
                className="orbit"
                style={{
                  width: size,
                  height: size,
                  marginLeft: -size / 2,
                  marginTop: -size / 2
                }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: item.speed,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              >

                <motion.button
                  className={`orbit-planet ${item.className}`}
                  onClick={() => setSelected(index)}
                  whileHover={{ scale: 1.35 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: item.speed,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                >

                  <span className="planet-body"></span>

                  {item.className === 'saturn' && (
                    <span className="saturn-ring"></span>
                  )}

                  <span className="planet-label">
                    {item.name}
                  </span>

                </motion.button>

              </motion.div>
            )
          })}


          {/* SUN */}
          <motion.div
            className="sun"
            animate={{
              scale: [1, 1.08, 1],
              rotate: 360
            }}
            transition={{
              scale: {
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut'
              },
              rotate: {
                duration: 20,
                repeat: Infinity,
                ease: 'linear'
              }
            }}
          >
            ☀
          </motion.div>

          <div className="sun-label">
            SUN
          </div>

        </div>


        {/* RIGHT INFO PANEL */}
        <AnimatePresence mode="wait">

          <motion.div
            key={planet.name}
            className="info-panel"
            initial={{
              opacity: 0,
              x: 80,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1
            }}
            exit={{
              opacity: 0,
              x: -50
            }}
            transition={{
              duration: 0.4
            }}
          >

            <div className="panel-top">
              <div>
                <p>CURRENT TARGET</p>
                <h2>{planet.name}</h2>
              </div>

              <span className={`big-planet ${planet.className}`}>
                <span></span>
              </span>
            </div>

            <div className="panel-line"></div>

            <p className="description">
              {planet.description}
            </p>

            <div className="data">

              <div>
                <span>DISTANCE FROM SUN</span>
                <strong>{planet.distance}</strong>
              </div>

              <div>
                <span>RADIUS</span>
                <strong>{planet.radius}</strong>
              </div>

              <div>
                <span>SURFACE TEMP.</span>
                <strong>{planet.temp}</strong>
              </div>

              <div>
                <span>MOONS</span>
                <strong>{planet.moons}</strong>
              </div>

            </div>

            <motion.button
              className="explore-btn"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 35px rgba(80,150,255,.7)'
              }}
              whileTap={{
                scale: 0.95
              }}
            >
              EXPLORE PLANET
              <span>→</span>
            </motion.button>

          </motion.div>

        </AnimatePresence>


        {/* BOTTOM PLANET NAV */}
        <div className="bottom-nav">

          {planets.map((item, index) => (

            <motion.button
              key={item.name}
              className={selected === index ? 'bottom-item active' : 'bottom-item'}
              onClick={() => setSelected(index)}
              whileHover={{
                y: -8,
                scale: 1.1
              }}
            >

              <span className={`bottom-planet ${item.className}`}>
                <span></span>
              </span>

              <small>
                0{index + 1}
              </small>

              <label>
                {item.name}
              </label>

            </motion.button>

          ))}

        </div>

      </main>

      {/* FOOTER */}
      <div className="footer-left">
        <span></span>
        OUR SOLAR SYSTEM
        <small>A SMALL PART OF A VAST GALAXY</small>
      </div>

      <div className="footer-right">
        <span>−</span>
        <div className="speed-line">
          <i></i>
        </div>
        <span>+</span>
      </div>

    </div>
  )
}

export default App