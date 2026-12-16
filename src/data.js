import gospel from "./img/Gospel.png"
import testimony from "./img/Testimony.png"
import assurance from "./img/Assurance.png"
import baptism from "./img/Baptism.png"
import evangelism from './img/Evangelism.png'
import bible from "./img/Bible.png"
import prayer from "./img/Prayer.png"
import church from "./img/Church.png"

export const tableContent = [
    {
        id: 1,
        title: "The Gospel",
        preview: `This lesson will help you examine your heart
                against the facts of Scripture to ask yourself,
                “Am I really saved?”`,
        img: gospel,
        tag: "gospel",
    },
    {
        id: 2,
        title: "Testimony",
        preview: 'By the end of this lesson, you will have a working copy of your testimony and the ability to share a shortened and extended version.',
        img: testimony,
        tag: "testimony",
    },
    {
        id: 3,
        title: "Assurance",
        preview: `This lesson will help you understand the
                importance of relying on the Bible.`,
        img: assurance,
        tag: "assurance",
    },
    {
        id: 4,
        title: "Baptism",
        preview: 'This lesson focuses on the purpose that baptism plays in your walk with Christ.',
        img: baptism,
        tag: "baptism",
    },
    {
        id: 5,
        title: "Evangelism",
        preview: `This lesson will equip you with basic tools to
                share the Gospel and the understanding of the
                importance of evangelizing the lost.`,
        img: evangelism,
        tag: "evangelism",
    },
    {
        id: 6,
        title: "Bible",
        preview: `The Bible lesson will give you the basics for
                understanding the diﬀerent categories of the
                Bible and how to begin studying it.`,
        img: bible,
        tag: "bible",
    },
    {
        id: 7,
        title: "Prayer",
        preview: `By the end of this lesson, you will have a
                deeper understanding of what it means to
                spend time with God through prayer.`,
        img: prayer,
        tag: "prayer",
    },
    {
        id: 8,
        title: "Church",
        preview: `This lesson will help you understand what the Church is and how to fellowship with other believers.`,
        img: church,
        tag: "church",
    },
];

export const lessonQuestions = [
    {
        id: 1,
        type: "multiple-choice",
        lesson: "",
        question: "How many birds do you own?",
        answers: ["Red", "Black", "Triangle", "3"],
        correctAnswer: 2
    },
    {
        id: 2,
        type: "multiple-choice",
        lesson: "",
        question: "Do you even?",
        answers: ["No", "No", "Triangle", "Yes"],
        correctAnswer: 3
    },
    {
        id: 3,
        type: "multiple-choice",
        lesson: "",
        question: "You Can't?",
        answers: ["Red", "Black", "Triangle", "3"],
        correctAnswer: 1
    },
    {
        id: 4,
        type: "multiple-choice",
        lesson: "",
        question: "Testimony Question?",
        answers: ["Red", "Black", "Triangle", "3"],
        correctAnswer: 1
    },
    {
        id: 5,
        type: "textarea",
        lesson: "",
        question: "What are your thoughts?",
        placeholder: "Write your thoughts...",
        correctAnswer: 1
    }
];
