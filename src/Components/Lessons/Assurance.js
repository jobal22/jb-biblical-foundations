import React from 'react'
import { useLocation } from 'react-router-dom'
import Quizzes from '../Quizzes/Quizzes'
import { lessonQuestions } from '../../data'
import "./Lesson.css"
import logo from "../../img/Assurance.png"

function Assurance() {
    const { pathname } = useLocation();
    const endPath = pathname.split("/").pop();
    const questions = lessonQuestions;  
    
    //Filter Lesson Questions
    const filterQuestions = questions.filter(
        (question) => question.lesson === endPath
    );

  return (
    <div className='lesson-container'>
        <div className='lesson-header-container'>
            <div className='lesson-header-title'>
                <h1>Assurance</h1>
                <p className='guideTitle'>New Beliver's Guide</p>
                <p className='lesCount'>Lesson 3</p>
            </div>
            <div className='lesson-header-img'>
                <img src={logo} alt="assurance icon" />
            </div>
        </div>
        <div className='lesson-main-verse-container lmvc-assurance'>
            <div className='lesson-main-verse'>
                <div className='lesson-main-verse-box'></div>
                <p className='lesson-main-verse-p'>"For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers, nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord."<br/> Romans 8:38-39</p>
            </div>
        </div>
        <div className='lesson-main-container'>
            <div className='lesson-main-breakdown'>
                <h2>Learning Objective</h2>
                <p>This lesson will help you understand the importance of relying on the Bible.</p>
                <h2>Overview</h2>
                <p>Your salvation is very important. It cost Jesus His life to provide it, and He is powerful enough to maintain it.</p>
                <h2>Temptation</h2>
                <p>Before we talk about assurance of salvation, let’s talk about temptation. Did you know that after Jesus was baptized (Matthew 3:13-17), He was tempted by the devil (Matthew 4:1-11)? This temptation took place after Jesus had fasted for forty days and nights. While Jesus was hungry, the devil came to Him with one temptation, “If you are the Son of God.” The devil tried this trick three times on Jesus. First, the devil wanted Jesus to prove His Sonship by turning stones into bread. However, Jesus knew only the word of God could truly fill His cravings. Second, the devil wanted Jesus to prove His Sonship by testing God’s faithfulness through disobedience. Jesus knew not to disobey and test God. Finally, the devil wanted Jesus to worship him in exchange for worldly things. Jesus told the devil to leave, for He would only worship and serve God.</p>
                <p>The devil will tempt us with the same temptation, “Are you truly a child of God?” You may have already experienced this temptation and will probably experience it again. There will be days when you do not feel saved, or you may begin to doubt your salvation. Just like Jesus in Matthew 4:1-11, we must hold firm to the Word of God. This is yet another reason why we must study the Bible.</p>
                <p>When we are tempted or doubting our salvation, we must trust the word of God over our feelings. Let's examine some questions that will help us establish assurance of salvation.</p>
            </div>
            <div className="lesson-main-container-parts lmcp1">
                <h2>Assurance of Salvation</h2>
                <div className='lesson-list-container'>
                    <ol className="lesson-main-parts-order lmpo1">
                        <li className="lesson-main-parts-list lmpl1">
                            <h3>1. What does the bible say about receiving salvation?</h3>
                            <p>As discussed in the Gospel lesson, we are saved when we respond to the Gospel with repentance and faith. The Gospel is the good news that Jesus died on the cross, was buried, and rose from the grave after three days (1 Corinthians 15:3-4). He did this so our sins could be forgiven, and we could have an eternal relationship with God (Romans 4:25).</p>
                            <p>We respond to the Gospel by repenting of our sins, believing in Jesus as Savior, and confessing Jesus as Lord (Mark 1:15; Romans 10:9-10). When we repent, we turn away from, or withdraw our faith from, what is NOT Jesus. We then turn and place our faith in Jesus, who died and rose on the third day. Since we are surrendering our lives to Him, we confess Him as Lord. He has full authority over us.</p>
                            <p>These are the biblical instructions for how salvation was offered to us and how we are to respond to the Good News. If you have done as the Bible says and placed your faith in Jesus, then you are saved. This is the truth.</p>
                            <p>Receiving salvation relies on the truth of God’s word. So, when you are tempted to think that you are not saved, go back to God’s word and ask: 1. Did I place my faith in Jesus as Savior, as the Bible says? 2. Did I confess Jesus as Lord, as the Bible says? If the answer is yes, then be assured that you are saved according to God’s word. There is no other way to be saved. Remember Ephesians 2:8-9? You cannot save yourself. Salvation is God’s gift. Your deeds do not save you, and you cannot boast in anything but God.</p>
                        </li>
                        <li className="lesson-main-parts-list lmpl1">
                            <h3>2. What does the bible say about keeping salvation?</h3>
                            <p>The second part of assurance is the topic of salvation-maintenance. In other words, can I lose my salvation? When you trusted in Jesus, He began to work in and through you (Ephesians 2:10; 4:23-24). These works are evident to those around you in your local Church body. The temptation will be to think that these works maintain your salvation. However, these works are the fruit of your salvation.</p>
                            <p>In John 10:27-30, Jesus gave very comforting words for everyone who places their faith in Him. His followers listen, know, and follow Him. They have forever life and will never perish. Then, he says, “…no one will snatch them out of my hand. My Father, who has given them to me, is greater than all, and no one is able to snatch them out of the Father’s hand. I and the Father are one” (John 10:28-30). Jesus maintains our salvation, not us. We have assurance because of who Jesus is.</p>
                            <p>When talking to believers, the apostle Paul asks, “Who shall separate us from the love of Christ?” (Romans 8:35). Can anyone or anything be more powerful than God to take us away from the forever relationship we have with Him? No! If a forever relationship could end, then it would not be a “forever” relationship. Paul gives a list of things that cannot take away our salvation: tribulation, distress, persecution, famine, nakedness, danger, sword, death, life, angels, rulers, things present, things to come, powers, height, depth, nor anything else in all creation (Romans 8:35-39). Salvation is given by Jesus and maintained by Jesus. You received it and now walk in it.</p>
                        </li>
                    </ol>
                </div>
            </div>
            <div className="lesson-main-container-parts lmcp2">
                <h2>Assurance Exercise</h2>
            </div>
            <div className="lesson-main-container-parts">
                <div className='lesson-main-container-bigMoment'>
                    <div className='lmcb-first'>
                        <h3>What to do when you are tempted to doubt your salvation:</h3>
                        </div>
                    <div className='lmcb-second'>
                        <ol className='lesson-main-parts-list lmcb-moments'>
                            <li className='lesson-main-parts-list lmcp-exList-parts'><p>Ask God to show you your sin that you may repent of it.</p></li>
                            <li className='lesson-main-parts-list lmcp-exList-parts'><p>Ask God to let you be deaf to the condemnation of the devil.</p></li>
                        </ol>
                    </div>
                </div>
            </div>
            <div className="lesson-main-container-parts lmcp3">
                <h2 className='lmcp-unique-bible-header'>Bible Verses to Know</h2>
                <div className=' lmpo-bible'>
                    <ol className="lesson-main-parts-order lmpo-bible-list">
                        <li className="lesson-main-parts-list  lmpo-bible-list-border">
                            <p className='lmcp-bible-header'>Romans 8:1</p>
                            <p>"There is therefore now no condemnation for those who are in Christ Jesus."</p>
                        </li>
                        <li className="lesson-main-parts-list  lmpo-bible-list-border">
                            <p className='lmcp-bible-header'>Romans 8:38-39</p>
                            <p>"For I am sure that neither death nor life, nor angels nor rulers, nor things present nor things to come, nor powers, nor height nor depth, nor anything else in all creation, will be able to separate us from the love of God in Christ Jesus our Lord."</p>
                        </li>
                    </ol>
                </div>
            </div>
            <div className='lesson-main-quiz-container'>
                {filterQuestions.length > 0 && (
                    <Quizzes 
                    key={endPath}
                    questions={filterQuestions}
                    />
                )}
            </div>
        </div>
    </div>
  )
}

export default Assurance