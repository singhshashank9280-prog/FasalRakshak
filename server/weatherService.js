// server/weatherService.js

export async function getWeather(latitude, longitude) {

    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${latitude}` +
        `&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m` +
        `&hourly=precipitation_probability` +
        `&forecast_days=1` +
        `&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Weather API failed with status ${response.status}`
        );
    }

    const data = await response.json();

    if (!data.current) {
        throw new Error("Weather data not available");
    }

    return {
        temperature:
            Number(data.current.temperature_2m ?? 0),

        humidity:
            Number(data.current.relative_humidity_2m ?? 0),

        precipitation:
            Number(data.current.precipitation ?? 0),

        windSpeed:
            Number(data.current.wind_speed_10m ?? 0),

        precipitationProbability:
            Number(
                data.hourly
                    ?.precipitation_probability?.[0] ?? 0
            )
    };
}