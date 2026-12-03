export interface WeatherCondition {
    text: string;
    icon: string;
}

export interface WeatherLocation {
    name: string;
    localtime: string;
}

export interface CurrentConditions {
    temp_c: number;
    condition: WeatherCondition;
    feelslike_c: number;
    wind_kph: number;
    humidity: number;
    uv: number;
}

export interface ForecastHour {
    time: string;
    temp_c: number;
    condition: WeatherCondition;
    chance_of_rain: number;
}

export interface ForecastDay {
    date: string;
    day: {
        mintemp_c: number;
        maxtemp_c: number;
        daily_chance_of_rain: number;
        condition: WeatherCondition;
    };
}

export interface WeatherApiResponse {
    location: WeatherLocation;
    current: CurrentConditions;
    forecast: {
        forecastday: Array<ForecastDay & { hour: ForecastHour[] }>;
    };
}

export const getWeatherData = async (city: string): Promise<WeatherApiResponse> => {
    const response = await fetch(`/api/weather?${new URLSearchParams({ city })}`);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(data?.error ?? `Request failed (${response.status})`);
    }

    return data as WeatherApiResponse;
}