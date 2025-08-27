import bodyStyle from '../home_comp/home_body/home_body.module.css'

const ScrollAnimation = () => {
      const divs = Array.from(document.querySelectorAll('div'))
      const content = Array.from(document.querySelectorAll('#content'))
      const content1 = Array.from(document.querySelectorAll('#one'))
      let divsChild = content

      divs.forEach(i => {
        const childDiv = i.children
        const [div, ...rest] = childDiv
        divsChild.push(div)
      })

      const parentDivs = divs.filter(x => !divsChild.includes(x))
      parentDivs.splice(0, 3)
      parentDivs.splice(1, 2, ...content1)

      const animateScroll = () => {
        const windowsHeight = window.innerHeight  
        const windowPoint = windowsHeight + (windowsHeight * (10/100))
        
        parentDivs.forEach(div => {
          const bodyHeight = div.getBoundingClientRect().top

          if (bodyHeight <= windowPoint  && bodyHeight >= -div.offsetHeight) {
            div.classList.add(bodyStyle.divAnimate)
          }else {
          div.classList.remove(bodyStyle.divAnimate);
          }
        })
      }

      window.addEventListener('scroll', animateScroll)

}

export default ScrollAnimation