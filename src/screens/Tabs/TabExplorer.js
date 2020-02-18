import React from 'react'
import { Container } from 'native-base'
import * as Font from 'expo-font';
import MapView, { Marker, PROVIDER_GOOGLE, UrlTile } from 'react-native-maps'
import { StyleSheet, View } from 'react-native'
import LottieView from "lottie-react-native";
import { TabNavigator } from "react-navigation"

import { withNavigation } from 'react-navigation'
import AccountScreen from '../AccountScreen';

class TabExplorer extends React.Component {

    async componentDidMount() {
        await Font.loadAsync({
            'montserrat-regular': require('../../assets/fonts/Montserrat-Regular.ttf'),
            'montserrat-medium': require('../../assets/fonts/Montserrat-Medium.ttf'),
            'montserrat-semibold': require('../../assets/fonts/Montserrat-SemiBold.ttf'),
            'montserrat-bold': require('../../assets/fonts/Montserrat-Bold.ttf'),
        });

        this.setState({ fontLoaded: true });
        // Or set a specific startFrame and endFrame with:
        // this.animation.play(30, 120);
        this.animation.play();
        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.setState({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    error: null,
                    currentLocationLoaded: true
                });
            },
            (error) => this.setState({ error: error.message }),
            { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 },
        );
    }

    resetAnimation = () => {
        this.animation.reset();
        this.animation.play();
    };

    state = {
        latitude: 37.78825,
        longitude: -122.4324,
        currentLocationLoaded: false
    }

    constructor(props) {
        super(props)
        this.openEstablishmentScreen = this.openEstablishmentScreen.bind(this);
    }

    openEstablishmentScreen(Account) {
        const { navigate } = this.props.navigation
        navigate('AccountScreen');
    }

    render() {
        if (this.state.currentLocationLoaded) {
            return (
                <Container>
                    <MapView
                        provider={PROVIDER_GOOGLE}
                        style={styles.map}
                        customMapStyle={mapStyle}
                        initialRegion={{
                            latitude: this.state.latitude,
                            longitude: this.state.longitude,
                            latitudeDelta: 0.0922,
                            longitudeDelta: 0.0421,
                        }}>


                        <Marker
                            image={require('../../assets/images/market.png')}
                            coordinate={{
                                latitude: this.state.latitude,
                                longitude: this.state.longitude,
                            }}
                            title="Mercearia do João"
                            description="Lugar de comprar barato!"
                            onPress={() => {
                                this.openEstablishmentScreen({ title: "Mercearia do João", description: "Lugar de comprar barato" })
                            }}
                        />
                    </MapView>
                </Container>
            )
        } else {
            return (
                <View style={styles.animationContainer}>
                    <LottieView
                        ref={animation => {
                            this.animation = animation;
                        }}
                        style={{
                            width: 400,
                            height: 400,
                        }}
                        source={require('../../assets/animations/find-location.json')}
                    /></View>

            )
        }

    }

}

export default withNavigation(TabExplorer);

const styles = StyleSheet.create({
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    animationContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
});

const mapStyle = [
    {
        "featureType": "administrative",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#6195a0"
            }
        ]
    },
    {
        "featureType": "administrative.province",
        "elementType": "geometry.stroke",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "landscape",
        "elementType": "geometry",
        "stylers": [
            {
                "lightness": "0"
            },
            {
                "saturation": "0"
            },
            {
                "color": "#f5f5f2"
            },
            {
                "gamma": "1"
            }
        ]
    },
    {
        "featureType": "landscape.man_made",
        "elementType": "all",
        "stylers": [
            {
                "lightness": "-3"
            },
            {
                "gamma": "1.00"
            }
        ]
    },
    {
        "featureType": "landscape.natural.terrain",
        "elementType": "all",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "poi",
        "elementType": "all",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "poi.park",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#bae5ce"
            },
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "road",
        "elementType": "all",
        "stylers": [
            {
                "saturation": -100
            },
            {
                "lightness": 45
            },
            {
                "visibility": "simplified"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "all",
        "stylers": [
            {
                "visibility": "simplified"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#fac9a9"
            },
            {
                "visibility": "simplified"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "labels.text",
        "stylers": [
            {
                "color": "#4e4e4e"
            }
        ]
    },
    {
        "featureType": "road.arterial",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#787878"
            }
        ]
    },
    {
        "featureType": "road.arterial",
        "elementType": "labels.icon",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "transit",
        "elementType": "all",
        "stylers": [
            {
                "visibility": "simplified"
            }
        ]
    },
    {
        "featureType": "transit.station.airport",
        "elementType": "labels.icon",
        "stylers": [
            {
                "hue": "#0a00ff"
            },
            {
                "saturation": "-77"
            },
            {
                "gamma": "0.57"
            },
            {
                "lightness": "0"
            }
        ]
    },
    {
        "featureType": "transit.station.rail",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "#43321e"
            }
        ]
    },
    {
        "featureType": "transit.station.rail",
        "elementType": "labels.icon",
        "stylers": [
            {
                "hue": "#ff6c00"
            },
            {
                "lightness": "4"
            },
            {
                "gamma": "0.75"
            },
            {
                "saturation": "-68"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "all",
        "stylers": [
            {
                "color": "#eaf6f8"
            },
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#c7eced"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "lightness": "-49"
            },
            {
                "saturation": "-53"
            },
            {
                "gamma": "0.79"
            }
        ]
    }
]