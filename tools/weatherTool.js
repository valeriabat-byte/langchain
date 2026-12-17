import { tool } from 'langchain';

const WEATHER_BY_CITY = {
    bergamo: 'A Bergamo splende sempre il sole',
    torino: 'A Torino il cielo è parzialmente nuvoloso',
};

function getWeather({ city }) {
    const normalizedCity = city?.trim().toLowerCase();          //trim toglie gli spazi vuoti a inizio e fine riga
    if (!normalizedCity) {
        return 'Specifica una città valida per ottenere le condizioni meteo.';
    }

    return (
        WEATHER_BY_CITY[normalizedCity] ??                      //se il valore a sinistra è nullo, usa quello a destra
        `A ${city.trim()} oggi il tempo è sereno`
    );
};

export const getWeatherTool = tool(getWeather, {
    name: 'get_weather',
    description: 'Restituisce le condizioni meteo per una città. Utilizzalo quando un utente chiede che tempo fa in una città',
    schema: {
        type: 'object',
        properties: {
            city: {
                type: 'string',
                description: 'Nome della città, ad esempio "Torino"',
            }
        },
        required: ['city'],
    },
});
