import * as Permissions from 'expo-permissions'
import { googleMapsKey } from '../../Host'
import * as Location from 'expo-location'
import { UserActions } from '../stores/EcoActions'
import { Alert } from 'react-native'

export const getGeoLocation = async() => {
    let { status } = await Permissions.askAsync(Permissions.LOCATION);
    if (status !== 'granted') {
        Alert.alert(
            'Não precisa se esconder',
            'Para conseguirmos localizar os produtos mais baratos precisamos saber onde você está. Ative o seu GPS :)'
        )
    }
    const location = await Location.getCurrentPositionAsync({});
    const mapUrl = 'https://maps.googleapis.com/maps/api/geocode/json?address=' + location.coords.latitude + ','
    + location.coords.longitude + '&key=' + googleMapsKey;
    await fetch(mapUrl)
    .then((response) => response.json())
    .then(async (geoResult) => {
        const street_number = geoResult.results[0].address_components[0].short_name
        const route = geoResult.results[0].address_components[1].short_name
        const sublocality = geoResult.results[0].address_components[2].short_name
        await UserActions.geolocationAction(`${route} ${street_number}, ${sublocality}`, location.coords)
        return {address: `${route} ${street_number}, ${sublocality}`}
    })
}
