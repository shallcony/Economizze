import React, { Component } from "react";
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { View, Text, StyleSheet, SafeAreaView, TextInput, Platform, StatusBar, ScrollView, Image, Dimensions } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import EcoProduct from '../../components/EcoProduct';
import * as theme from '../../../theme';
import EcoSearch from "../../components/EcoSearch";
import EcoCard from "../../components/EcoCard";
import EcoLocation from "../../components/EcoLocation";
import Scan from '../ScanScreen';
const { height, width } = Dimensions.get('window')

class TabHome extends Component {

    constructor(props) {
        super(props);
        this.navigateToScan = this.navigateToScan.bind(this);
        this.state = {
            fontLoaded: false,
        };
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
                                    <Text style={{ fontSize: width * 0.055, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Olá, <Text style={{ fontFamily: 'montserrat-bold' }}>Lucas.</Text></Text>
                                    <Text style={{ fontSize: width * 0.055, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>O que deseja economizar?</Text>
                                </View>
                                <View style={{ paddingHorizontal: 20, marginBottom: 10, marginTop: 15 }}>
                                    <EcoSearch
                                        placeholder="Pesquise por supermercados ou produtos"
                                        onPress={this.navigateToScan}
                                    />
                                </View>
                                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                                    <View style={{ flexDirection: 'row', paddingHorizontal: 20, }}>
                                        <Text style={{ fontFamily: 'montserrat-medium', fontSize: 13, color: '#DDE5E9', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 13, borderColor: '#DDE5E9', borderWidth: 1, marginRight: 10 }}>Tudo</Text>
                                        <Text style={{ fontFamily: 'montserrat-medium', fontSize: 13, color: '#DDE5E9', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 13, borderColor: '#DDE5E9', borderWidth: 1, marginRight: 10 }}>Alimentos</Text>
                                        <Text style={{ fontFamily: 'montserrat-medium', fontSize: 13, color: '#DDE5E9', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 13, borderColor: '#DDE5E9', borderWidth: 1, marginRight: 10 }}>Limpeza</Text>
                                        <Text style={{ fontFamily: 'montserrat-medium', fontSize: 13, color: '#DDE5E9', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 13, borderColor: '#DDE5E9', borderWidth: 1, marginRight: 10 }}>Bebidas</Text>
                                        <Text style={{ fontFamily: 'montserrat-medium', fontSize: 13, color: '#DDE5E9', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 13, borderColor: '#DDE5E9', borderWidth: 1, marginRight: 10 }}>Hortifruti</Text>
                                    </View>
                                </ScrollView>
                                <View style={{ paddingHorizontal: 20, flex: 1, marginTop: 30 }}>
                                    <Text style={{ fontSize: width * 0.042, fontFamily: 'montserrat-semibold', color: theme.colors.title, marginBottom: 10 }}>Supermercados próximo a você.</Text>
                                    <EcoCard
                                        cardImage={{ uri: "https://images.pexels.com/photos/1260305/pexels-photo-1260305.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260" }}
                                        title="Melhor Opção"
                                        location="Colinas de pituaçu"
                                    />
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
export default TabHome;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "#FBFBFB"
    }
});