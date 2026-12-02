
import React from 'react'
import './BrandFilmSection.css'

import {
  FiAward,
  FiHome,
  FiStar,
} from 'react-icons/fi'

import { GiLotus } from 'react-icons/gi'

const highlights = [
  {
    icon: <FiAward />,
    title: 'Beautiful Spaces',
    description: 'Thoughtfully designed for modern living',
  },
  {
    icon: <FiHome />,
    title: 'Authentic Craftsmanship',
    description: 'Rooted in Indian artistry and fine details',
  },
  {
    icon: <FiStar />,
    title: 'Timeless Traditions',
    description: 'Heritage inspired décor for every home',
  },
  {
    icon: <FiHome />,
    title: 'Complete Living',
    description: 'From furniture to décor, all in one place',
  },
]

const BotanicalDecoration = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 180 330"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M28 310C75 245 67 172 139 20"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M72 218C35 215 20 187 27 158C58 166 77 187 72 218Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M72 218L39 174"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M92 160C55 155 42 127 54 99C82 113 99 135 92 160Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M92 160L65 119"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M111 105C82 91 79 62 98 39C120 62 126 87 111 105Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M111 105L101 57"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M65 260C34 249 25 226 39 204C65 220 78 240 65 260Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M65 260L45 221"
      stroke="currentColor"
      strokeWidth="1"
    />
  </svg>
)

const BrandFilmSection = () => {
  return (
    <section className="tesor-brand-film">

      {/* Decorative botanical elements */}
      <BotanicalDecoration className="brand-botanical brand-botanical-left" />
      <BotanicalDecoration className="brand-botanical brand-botanical-right" />

      <div className="brand-film-inner">

        {/* Heading */}
        <header className="brand-film-header">

          <div className="brand-film-eyebrow">
            <span />
            THE TESOR WORLD EXPERIENCE
            <span />
          </div>

          <h2 className="brand-film-title">
            <span>More Than Décor.</span>
            <em>A Way of Living.</em>
          </h2>

          <p className="brand-film-description">
            Step into the world of Tesor World and experience
            timeless design, authentic craftsmanship and
            thoughtfully curated living for modern homes.
          </p>

        </header>

        {/* Video */}
        <div className="brand-film-frame">

          <video
            className="brand-film-player"
            controls
            playsInline
            preload="metadata"
            poster="/images/home/brand-film-poster.webp"
          >
            <source
              src="/videos/video3.mp4"
              type="video/mp4"
            />
            Your browser does not support HTML video.
          </video>

        </div>

        {/* Four brand highlights */}
        <div className="brand-film-features">

          {highlights.map((item, index) => (
            <div className="brand-film-feature" key={item.title}>

              <div className="brand-film-feature-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

        {/* Bottom decoration */}
        <div className="brand-film-footer">
          <span className="brand-film-footer-line" />

          <div className="brand-film-footer-text">
            <span>HOME</span>
            <i>✦</i>
            <span>HERITAGE</span>
            <i>✦</i>
            <span>ELEGANCE</span>
          </div>

          <span className="brand-film-footer-line" />
        </div>

      </div>
    </section>
  )
}

export default BrandFilmSection
