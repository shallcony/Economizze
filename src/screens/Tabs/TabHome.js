
import React from "react";
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { View, Text, StyleSheet, SafeAreaView, Platform, StatusBar, ScrollView, Dimensions, ActivityIndicator, FlatList } from "react-native";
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
import { EstablishmentActions, ShoppingListActions } from '../../stores/EcoActions'
import EcoCard from "../../components/EcoCard"
import { Host } from '../../../Host'

const { height, width } = Dimensions.get('window')

class TabHome extends Reflux.Component {

    constructor(props) {
        super(props);
        this.navigateToScan = this.navigateToScan.bind(this)
        this.updateLocation = this.updateLocation.bind(this)
        this.populateEstablishments = this.populateEstablishments.bind(this)
        this.populateRecentsProducts = this.populateRecentsProducts.bind(this)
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
        getGeoLocation()
        .then(async (l) => {
            await this.updateLocation()
            await getEstablishments(this.state.accessToken, {
                meters: this.state.user.max_distance ?? 10000,
                latitude: this.state.location.latitude,
                longitude: this.state.location.longitude
            })
            .then(result => result.json())
            .then(establishments => {
              this.populateEstablishments(establishments)
              this.populateRecentsProducts(this.state.location.latitude, this.state.location.longitude)
            })
            .catch(err => console.log(err))
        })
        .catch(async (err) => {
          if( this.state.user.last_location ) {
            await getEstablishments(this.state.accessToken, {
                meters: this.state.user.max_distance ?? 10000,
                latitude: this.state.user.last_location[1],
                longitude: this.state.user.last_location[0]
            })
            .then(result => result.json())
            .then(async (establishments) => {
              await this.populateEstablishments(establishments)
              await this.populateRecentsProducts(this.state.user.last_location[1], this.state.user.last_location[0])
            })
            .catch(err => console.log(err))
          }
        })
    }

    async populateRecentsProducts(latitude, longitude) {
        fetch(`${Host}products/recents/?meters=${this.state.user.max_distance}&latitude=${latitude}&longitude=${longitude}`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.state.accessToken}`
          }
        })
        .then(p => p.json())
        .then(products => {
          console.log(JSON.stringify(products))
          this.setState({ products: products })
        })
        .catch(err => {
          console.log(err)
          this.setState({ products: [] })
        })
    }

    populateEstablishments(establishments) {
      EstablishmentActions.loadAction(establishments)
      ShoppingListActions.loadLists(this.state.accessToken)
    }

    async updateLocation() {
      return fetch(`${Host}users/location`, {
        method: 'PUT',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.state.accessToken}`
        },
        body: JSON.stringify({
          longitude: this.state.location.longitude,
          latitude: this.state.location.latitude
        })
      }).catch(err => console.log(err))
    }

    render() {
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
                                    <Text style={SubTitle(width)}>Supermercados próximos a você.</Text>
                                    {  this.state.aroundEst === null ?
                                        <ActivityIndicator size="large" color={theme.colors.active} style={{marginTop: 25}} /> :
                                        <FlatList
                                            horizontal={true}
                                            data={this.state.aroundEst}
                                            showsHorizontalScrollIndicator={false}
                                            ItemSeparatorComponent={
                                                () => <View style={{ width: 7 }}/>
                                            }
                                            renderItem={({item}) => (
                                                <EcoCard
                                                    cardImage={{ uri: item.logo ?? "https://images.pexels.com/photos/1260305/pexels-photo-1260305.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" }}
                                                    title={item.name}
                                                    location={item.address}
                                                />
                                            )}
                                            keyExtractor={item => item._id}
                                            ListEmptyComponent={()=>
                                                (<View style={{width: width}}>
                                                    <Text style={{ color: '#BCCCD4', marginBottom: 2, fontSize: 12, fontFamily: 'montserrat-regular' }}>
                                                        Que pena, não encontramos nenhum estabelecimento próximo a você.
                                                    </Text>
                                                    <View style={{marginTop: 12}}>
                                                        <Text style={{ color: '#BCCCD4', fontSize: 13, fontFamily: 'montserrat-regular', fontWeight: 'bold' }}>
                                                        Tive uma ideia! O que acha de se tornar um super-herói dos preços baixos e ler algumas notas fiscais da sua região?
                                                        </Text>
                                                    </View>
                                                </View>)
                                            }
                                        />
                                    }
                                </View>

                                <View style={{ marginTop: 60, marginBottom: 60 }}>
                                    <Text style={{ fontSize: width * 0.042, fontFamily: 'montserrat-semibold', paddingHorizontal: 20, color: theme.colors.title }}>
                                      Produtos recentemente atualizados
                                    </Text>
                                    {
                                      /*<ScrollView style={{ marginTop: 10 }} horizontal={true} showsHorizontalScrollIndicator={false}>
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
                                        </ScrollView>*/
                                    }
                                    {
                                      this.state.products == null ?
                                      <ActivityIndicator size="large" color={theme.colors.active} style={{marginTop: 25}} />
                                        :
                                      <FlatList
                                        style={{ marginTop: 20 }}
                                        horizontal={true}
                                        showsHorizontalScrollIndicator={false}
                                        data={ this.state.products }
                                        renderItem={
                                          ({item}) => <EcoProduct product={item} />
                                        }
                                        keyExtractor={item => item._id}
                                      />
                                    }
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
