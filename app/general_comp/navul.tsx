import navstyle from './navbar.module.css'
import Img from './img'


const Navul = (props) => {
    return(
    <ul className={navstyle.navUl}>

        <li id={navstyle.navLi}>
            <a href="home/user1">
                <Img src={props.liSrc1}
                />
                <p className={props.liClassName1} id={props.liId1}>{props.liText1}</p>
            </a>
        </li>

        <li id={navstyle.navLi}>
            <a href="home/user2">
                <Img src={props.liSrc2}
                />
                <p className={props.liClassName2} id={props.liId2}>{props.liText2}</p>
            </a>
        </li>

        <li id={navstyle.navLi}>
            <a href="home/user3">
                <Img src={props.liSrc3}
                />
                <p className={props.liClassName3} id={props.liId3}>{props.liText3}</p>
            </a>
        </li>

        <li id={navstyle.navLi}>
            <a href="home/user4">
                <Img src={props.liSrc4}
                />
                <p className={props.liClassName4} id={props.liId4}>{props.liText4}</p>
            </a>
        </li>

        </ul>
    )
}

export default Navul