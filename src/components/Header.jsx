import React from 'react'
import parrot from '/assets/parrot.png'

export default function Header() {
  return (
    <header className="header" role="banner">
      <div className="header__inner">
        <img
          src={parrot}
          alt="PollyGlot parrot mascot"
          className="header__parrot"
        />
        <div className="header__text">
          <h1 className="header__title">PollyGlot</h1>
          <p className="header__tagline">Perfect Translation Every Time</p>
        </div>
      </div>
    </header>
  )
}
