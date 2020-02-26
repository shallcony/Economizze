import { Host } from '../../Host'


export let getEstablishments = async (accessToken, coordinates) => {
    const url = `${Host}establishments/near?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&meters=${coordinates.meters}`
    return await fetch(url, {
        headers: {
            Accept: 'application/json',
            'Content-Type':'application/json',
            'Authorization': `Bearer ${accessToken}`
        }
    })
    .then(r => r.json())
}