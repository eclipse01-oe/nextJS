'use client'
import { useEffect } from "react"
import Footer from "./general_comp/footer"
import Navbar from "./general_comp/navbar"
import Header from "./home_comp/home_header/header"
import Card from './home_comp/home_body/card'
import Page_info from './home_comp/home_body/card_content'
import Img from './general_comp/img'
import bodyStyle from './home_comp/home_body/home_body.module.css'
import ScrollAnimation from './general_comp/scroll_anim'

export default function Home() {

  useEffect(ScrollAnimation, [])

  const cardCon = (PI)=>{
    return <Card className={bodyStyle.container}
      key={PI.id}
      id = {PI.id}
      content = <>
        <Img src={PI.img}/>
        <h1>{PI.h1}</h1> 
        <p>{PI.p}</p>
      </>
    />
  }
  
  return (
    <>
      <Navbar />
      <Header />
      <div className={bodyStyle.content} id="content">
        {Page_info.map(cardCon)}
      </div>
      <Footer />
    </>
  )
}
