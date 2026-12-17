import { tool } from 'langchain';

function getWeather({ city }) {
    return 'A Bergamo splende sempre il sole'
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
