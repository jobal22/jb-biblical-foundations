import React from 'react'
import profile from "../img/Jobal-photo1.png"
import epi from "../img/meta-img.png"
import './About.css'

function About() {
  return (
    <div className="about-container">
      <div className='about-detail'>
        <h1>ABOUT</h1>
        <img src={epi} className='about-img' alt="epaphras meta logo"/>
        <h2>Biblical Training that Helps Believers Stand Mature and Fully Assured in All the Will of God.</h2>
        <p>You may have glanced over Epaphras as you read the Bible, but he is a character worth paying attention to. In Paul’s letters, he paints a wonderful picture of Epaphras as a devoted follower of Christ. Epaphras is someone worth imitating as he imitated Christ through teaching, purpose, and suffering.</p>
        <h3>Teacher:</h3>
        <p>Epaphras taught the depths of the Gospel to the believers in Colassae. These believers heard and understood the grace of God in truth because Epaphras faithfully taught them (Colossians 1:6-7)</p>
        <h3>Purpose:</h3>
        <p>Epaphras struggled in prayer for the church in Colassae because he desired for them to stand mature and fully assured in all the will of God (Colossians 4:12).</p>
        <h3>Worthy of the Call:</h3>
        <p>Epaphras was counted worthy to suffer for the name of Christ as he was Paul’s fellow prisoner (Philemon 1:23).</p>
      </div>
      <hr className='about-hr' />
      <div className='ac-img-container'>
        <img src={profile} alt='jobal' />
      </div>
      <div className='ac-text-container'>
          <h2 className='ac-text-title'>Dr. Jobal Baldwin</h2>
          <h2>Testimony</h2>
          <p>At the end of 2009, a missions pastor shared the Gospel with me. God allowed me to hear the Gospel, and I chose to repent, believe, and confess Jesus as Lord and Savior. Christ forgave me of my sins and gave me His life. At that moment, I knew my life belonged to God, and it would never be the same. The missions pastor encouraged me towards seminary training after hearing my heart for missions. I was baptized in May 2010. This Gospel speaks of a problem, a solution, and an invitation. The problem is sin. All have sinned against God and are separated from Him. The solution is Jesus' death on the cross for our sins, and His resurrection from the grave on the third day. The invitation is to repent of our sins, believe that Jesus died on the cross and rose from the grave, and confess Jesus as Lord.</p>
          <hr className='aboutBetween abFirst'/>
          <h2>Education</h2>
          <ul className='ac-text-list-container'>
            <li>
              <h3>PH.D. (Evangelism and Church Revitalization)</h3>
              <p>Southwestern Baptist Theological Seminary</p>
            </li>
            <li>
              <h3>M.Div. (International Church Planting)</h3>
              <p>Southwestern Baptist Theological Seminary</p>
            </li>
            <li>
              <h3>B.S. (Toxicology)</h3>
              <p>University of Louisiana in Monroe</p>
            </li>
          </ul>
          <hr className='aboutBetween'/>
          <h2>Certificates & Licenses</h2>
          <ul className='ac-text-list-container'>
            <li>
              <h3>Full Stack Web Developer</h3>
              <p>Thinkful</p>
            </li>
            <li>
              <h3>Mortgage Loan Officer</h3>
              <p>NMLS #2906269</p>
              <a className='certLic-link' href="https://www.drjonathanbaldwin.com/" target='_blank'><p>www.DrJonathanBaldwin.com</p></a>
              <p>NEXA LENDING</p>
            </li>
          </ul>
      </div>
  </div>
  )
}

export default About