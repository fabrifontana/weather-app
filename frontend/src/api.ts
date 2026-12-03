export const getWeatherData = async (city: string) => {
    const response = await fetch(`/api/weather?${new URLSearchParams({ city })}`);
    const data = await response.json();
    return data;
}