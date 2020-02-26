import React from "react";
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { View, Text, StyleSheet, SafeAreaView, Platform, StatusBar, ScrollView, Dimensions, ActivityIndicator } from "react-native";
import EcoProduct from '../../components/EcoProduct';
import * as theme from '../../../theme'
import EcoSearch from "../../components/EcoSearch";
import EcoLocation from "../../components/EcoLocation";
import { Badge, SubTitle } from '../../appearance/styles';
import UserStore from '../../stores/UserStore'
import EstablishmentStore from '../../stores/EstablishmentStore'
import Reflux from 'reflux'
import { getGeoLocation } from '../../services/GeoLocation'
import { withNavigation } from 'react-navigation';
import { getEstablishments } from '../../services/Establishments'
import { EstablishmentActions } from '../../stores/EcoActions'
import EcoCard from "../../components/EcoCard"

const { height, width } = Dimensions.get('window')

class TabHome extends Reflux.Component {

    constructor(props) {
        super(props);
        this.navigateToScan = this.navigateToScan.bind(this)
        this._loadEstablishments = this._loadEstablishments.bind(this)
        this.state = {
            fontLoaded: false
        }
        this.stores = [UserStore, EstablishmentStore]       
    }

    navigateToScan() {
        const { navigate } = this.props.navigation;
        navigate('Scan'); //Uso aquela constante para mandar à página Registry 
    }

    async componentDidMount() {
        await Font.loadAsync({
            'montserrat-regular': require('../../assets/fonts/Montserrat-Regular.ttf'),
            'montserrat-medium': require('../../assets/fonts/Montserrat-Medium.ttf'),
            'montserrat-semibold': require('../../assets/fonts/Montserrat-SemiBold.ttf'),
            'montserrat-bold': require('../../assets/fonts/Montserrat-Bold.ttf'),
        });

        this.setState({ fontLoaded: true });
        this.startHeaderHeight = 80
        if (Platform.OS == 'android') {
            this.startHeaderHeight = 100 + StatusBar.currentHeight
        }
        await getGeoLocation()       
        const establishments = await getEstablishments(this.state.accessToken, {
            meters: 10000,
            latitude: this.state.location.latitude,
            longitude: this.state.location.longitude
        })
        EstablishmentActions.loadAction(establishments)
        //this._loadEstablishments()
    }

    _loadEstablishments() {
        let estComponents = []
        if( this.state.aroundEst.length <= 0 ) {
            estComponents.push(
                <View>
                    <Text style={{ color: '#BCCCD4', marginBottom: 2, fontSize: 12, fontFamily: 'montserrat-regular' }}> 
                        Que pena, não encontramos nenhum estabelecimento próximo a você.
                    </Text>
                    <View style={{marginTop: 12}}>
                        <Text style={{ color: '#BCCCD4', fontSize: 13, fontFamily: 'montserrat-regular', fontWeight: 'bold' }}>
                           Tive uma ideia! O que acha de se tornar um super-herói dos preços baixos e ler algumas notas fiscais da sua região?
                        </Text>
                    </View>
                </View>
            )
        } else {
            for(let i = 0; i < this.state.aroundEst.length; i++) {
                estComponents.push(
                    <EcoCard key={i}
                        cardImage={{ uri: this.state.aroundEst[i].logo ?? "https://images.pexels.com/photos/1260305/pexels-photo-1260305.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" }}
                        title={this.state.aroundEst[i].name}
                        location={this.state.aroundEst[i].address}
                    />
                )
            }    
            estComponents = <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                                {estComponents}
                            </ScrollView>
        }
        this.setState({
            estComponents: estComponents,
            loadingEstablishments: false
        })
    }

    render() {
        if(this.state.loadingEstablishments) {
            this._loadEstablishments()
        }
        if (this.state.fontLoaded) {
            return (
                <SafeAreaView style={styles.container}>
                    <View style={{ flex: 1 }}>
                        <ScrollView scrollEventThrottle={16}>
                            <View style={{ marginTop: 40 }}>
                                <EcoLocation />
                            </View>
                            <View style={{ flex: 1, backgroundColor: "#FBFBFB", }}>
                                <View style={{ paddingHorizontal: 20 }}>
                                    <Text style={{ fontSize: width * 0.05, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>
                                        Olá, <Text style={{ fontFamily: 'montserrat-bold' }}>{this.state.user.name ?? 'Fulano'}</Text>
                                    </Text>
                                    <Text style={{ fontSize: width * 0.05, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>
                                        O que deseja economizar?
                                    </Text>
                                </View>
                                <View style={{ paddingHorizontal: 10, marginBottom: 10, marginTop: 15, lineHeight: 0 }}>
                                    <EcoSearch
                                        placeholder="Pesquise por supermercados ou produtos"
                                        onPress={this.navigateToScan}
                                    />
                                </View>
                                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                                    <View style={{ flexDirection: 'row', paddingHorizontal: 20, }}>
                                        <Text style={Badge}>Tudo</Text>
                                        <Text style={Badge}>Alimentos</Text>
                                        <Text style={Badge}>Limpeza</Text>
                                        <Text style={Badge}>Bebidas</Text>
                                        <Text style={Badge}>Hortifruti</Text>
                                    </View>
                                </ScrollView>
                                <View style={{ paddingHorizontal: 20, flex: 1, marginTop: 30 }}>
                                    <Text style={SubTitle(width)}>Supermercados próximo a você.</Text>
                                    {  this.state.loadingEstablishments ?
                                        <ActivityIndicator size="large" color={theme.colors.active} style={{marginTop: 25}} /> : this.state.estComponents
                                    }
                                </View>

                                <View style={{ marginTop: 60 }}>
                                    <Text style={{ fontSize: width * 0.042, fontFamily: 'montserrat-semibold', paddingHorizontal: 20, color: theme.colors.title }}>Produtos com melhores preços</Text>
                                    <ScrollView style={{ marginTop: 10 }} horizontal={true} showsHorizontalScrollIndicator={false}>
                                        <EcoProduct
                                            imageUri={{ uri: 'https://www.tiojoao.com.br/img/linhas/linha-7-graos.png' }}
                                            title="Arroz tio joão"
                                            description="Arroz Integral Tio João 500g"
                                        />
                                        <EcoProduct
                                            imageUri={{ uri: 'http://www.slcalimentos.com.br/public/upload/products/591b44f024259SITE-PACK-NAMORADO-PRETO.png' }}
                                            title="Feijão namorado"
                                            description="Feijão Preto Namorado T1, 1kg"
                                        />
                                        <EcoProduct
                                            imageUri={{ uri: 'https://matecouro.com.br/wp-content/themes/mate-couro/assets/img/home-img-sabores.png' }}
                                            title="Refrigerante Mate Ouro"
                                            description="Refrigerante 2 litros"
                                        />
                                    </ScrollView>
                                </View>

                            </View>
                        </ScrollView>

                    </View>
                </SafeAreaView>
            );
        } else {
            return (
                <AppLoading />
            )
        }
    }
}
export default withNavigation(TabHome);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "#FBFBFB"
    }
});