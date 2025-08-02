import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import { FaCloudRain } from "react-icons/fa";
import { MdSevereCold } from "react-icons/md";
import { MdSunny } from "react-icons/md";

import Typography from '@mui/material/Typography';

const InfoBox = ({ Info }) => {
    const INIT_URL = "https://images.unsplash.com/photo-1611601901075-ad814398e8a0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const HOT_URL = "https://media.istockphoto.com/id/824845572/photo/thermometer-sun-high-degres-hot-summer-day-high-summer-temperatures.jpg?s=2048x2048&w=is&k=20&c=MEinOvXAEFy9XXcclTgQV64m_FaoT_NRz8YyWItS9zM=";
    const COLD_URL = "https://media.istockphoto.com/id/154973930/photo/snowboarder.jpg?s=1024x1024&w=is&k=20&c=ti8Sx7dZXYo39Kbd_0XIoZImO2aQldgPmNjpD9_LqmU=";
    const RAIN_URL = "https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.jpg?s=1024x1024&w=is&k=20&c=-TpnM2BbRyugF0MiWYPnEXGFWOj-a2KqQ-z-we02R1w=";

    return (
        <div className="InfoBox">

            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={Info.humidity > 80 ? RAIN_URL : Info.temp > 25 ? HOT_URL : COLD_URL}

                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {Info.city}
                        {Info.humidity > 80 ? <FaCloudRain /> : Info.temp > 25 ? <MdSunny /> : <MdSevereCold />}

                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <div> Temperature = {Info.temp}&deg;C</div>
                        <div>humidity = {Info.humidity}&deg;C</div>
                        <div>Min Temp = {Info.tempMin}&deg;C</div>
                        <div>Max Temp = {Info.tempMax}&deg;C</div>

                        <p>The Weather can described as <i>{Info.weather}</i> and feels like {Info.feelsLike}&deg;C</p>




                    </Typography>
                </CardContent>

            </Card>
        </div>
    )
}
export default InfoBox;