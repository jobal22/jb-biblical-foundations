import React from 'react'
import { Link } from "react-router-dom";
import Discipleship from './Discipleship'
import mainLogo from '../img/JB-logo2.png'

import "./HomePage.css"

function HomePage() {
  return (
    <div className='hpContainer'>
        <section className='hpWelcome'>
            <h2 className='hpWelcome-note'>Biblical Training that Helps Believers Stand Mature and Fully Assured in All the Will of God.</h2>
        </section>
        <section>
            <Discipleship />
        </section>
    </div>
  )
}

export default HomePage