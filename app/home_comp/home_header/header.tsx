import Btn from '../../general_comp/btn'

const Header = () => {

    const btnStyle = {
        backgroundColor: 'inherit',
        color: 'inherit'
    }

    const isLoggedIn = false

    return (
        <>
            
            <div className="headerTitle top">
                <div className="title">
                    <h1>Universal Crypto</h1>
                    <h1>Investment</h1>
                    <h2>Company</h2>
                    <p>Your pathway to financial freedom</p>
                    <div className="buttonHeader">
                        <Btn
                            btnClassName={!isLoggedIn ? 'btn' : 'btn login'}
                            btnStyle={!isLoggedIn ? null : btnStyle}
                            btnText=<a href=''>sign up</a>
                        />
                        <Btn
                            btnClassName={isLoggedIn ? 'btn' : 'btn login'}
                            btnStyle={isLoggedIn ? null : btnStyle}
                            btnText=<a href=''>login</a>
                        />
                    </div>
                </div>
            </div>
        
            <div
                class="livecoinwatch-widget-5" lcw-base="USD"
                lcw-color-tx="#999999" lcw-marquee-1="coins"
                lcw-marquee-2="movers" lcw-marquee-items="10"
            ></div>
        </>
    )
}

export default Header