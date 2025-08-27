'use client'
import { useEffect } from 'react'
import navstyle from './navbar.module.css'
import Input from './input'
import Navul from './navul'
import Img from './img'

const Navbar = (p) => {
    
    const changeTheme = (a) => {
        const darkTheme = a.target.checked
        const checkbox = document.getElementById('themeChanger')
        const body = document.body        

        if (darkTheme) {
            body.style.background = 'black'
            body.style.color = 'white'
            checkbox.checked = true
        } else if (!darkTheme) {
            body.style.background = 'initial'
            body.style.color = 'initial'
            checkbox.checked = false
        }
        window.localStorage.setItem('theme', darkTheme ? 'dark' : 'light')
    }

    useEffect(
        () => {
            const theme = window.localStorage.getItem('theme')
            const body = document.body
            const checkbox = document.getElementById('themeChanger')

            if (theme === 'dark') {
                body.style.background = 'black'
                body.style.color = 'white'
                checkbox.checked = true
            } else if (theme === 'light') {
                body.style.background = 'initial'
                body.style.color = 'initial'
                checkbox.checked = false
            }
            
        }, []
    )

    return (

        <nav id={navstyle.nav}>

            <div className={navstyle.nav_img}>
                <Img
                    src='/photos/IMG_20240520_075653_470.jpg'
                    className = {navstyle.nav_img}
                />
            </div>


            <div className={navstyle.toggleDiv}>
                <div className={navstyle.toggle}>
                    <Input
                        type='checkbox' 
                        id='themeChanger' 
                        onChange = {changeTheme} 
                        className={navstyle.toggleCheck}
                    />
                    <span className={navstyle.toggleSpan}/>
                </div>
            </div>
            
            <label className={navstyle.collapseBar} >
                    <Input
                        type='checkbox' 
                        id={navstyle.menuCheck}
                        // onChange = {collapseBar} 
                        // className={style}
                    />
                <span
                    id={navstyle.barMenu}
                ></span>
            </label>

            <div className={navstyle.list}>
                <span id={navstyle.cancel}>❌</span>
                <Navul
                    liSrc1={p.liSrc1} liSrc2={p.liSrc2} liSrc3={p.liSrc3} liSrc4={p.liSrc4}
                    liClassName1={p.liClassName1} liClassName2={p.liClassName1}
                    liClassName3={p.liClassName1} liClassName4={p.liClassName4}
                    liId1={p.liId1} liId2={p.liId2} liId3={p.liId3} liId4={p.liId4}
                    liText1={p.liText1} liText2={p.liText2} liText3={p.liText3} liText4={p.liText4}
                />

            </div>

        </nav>

    )
}
export default Navbar