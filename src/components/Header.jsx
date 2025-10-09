import globe from"../assets/globe2.png"

export default function Header() {
    return (<>
       <header>
       <img src={globe} alt="image" />
            <h1>My Travel Journel</h1>
            </header>
    </>)
}