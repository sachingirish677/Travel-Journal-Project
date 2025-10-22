import location from "../assets/placeholder.png"
import japan from "../assets/Japan.jpg"

const names = ["sachin", "aparna", "nehha"]

const capitalise = names.map(name =>  `<p>${name}<p>`
)

console.log(capitalise);

export default function Entry() {
    return (
        <>
            <article className="journal-entry">
                <div className="main-image-container">
                    <img className="main-image" src={japan} alt="location" />
                    </div>
                    <div>
                <span className="Country">
              Japan
                    <img className="mapicon" src={location} alt="location" />
                </span>
            
                <a href="https://www.google.com/maps/place/Japan/@31.6356943,115.7079797,4z/data=!3m1!4b1!4m6!3m5!1s0x34674e0fd77f192f:0xf54275d47c665244!8m2!3d36.204824!4d138.252924!16zL20vMDNfM2Q?entry=ttu&g_ep=EgoyMDI1MTAwNi4wIKXMDSoASAFQAw%3D%3D">View in Maps</a>
                <h2 className="placename">Mount Fuji</h2>
                <p clmassName="date">12 Jan,2021-24 Jan,2021</p>
                    <p className="description">Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.</p>
                </div>
       
            </article>

        </>
    )
}
