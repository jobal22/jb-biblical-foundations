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
            {/* <img src={mainLogo} alt="main JB logo" />
            <div className='hpWelcome-text'>
                <h2>Welcome</h2>
                <p><b>JB Biblical Foundations</b> is designed to help disciples grow in their relationship with Christ through eight New Believer's Guide lessons.  </p>
            </div> */}
        </section>
        <section>
            <Discipleship />
        </section>
    </div>
  )
}

export default HomePage