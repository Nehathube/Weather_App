import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
const Weather = () => {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelslike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        humidity: 47,
        weather: "haze",
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo)
    }
    return (
        <>
            <h2>Weather</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox Info={weatherInfo} />
        </>
    )
}
export default Weather;