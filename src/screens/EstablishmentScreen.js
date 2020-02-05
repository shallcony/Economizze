import React from 'react'
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Alert, Dimensions, Platform, ImageBackground, Image, ScrollView, TouchableOpacity } from 'react-native'
import BackButton from '../components/BackButton';
import * as theme from '../../theme';
import { Icon, Input, Item } from 'native-base';
import * as establishment from './Establishments/establishment';
import AddButton from '../components/AddButton';

const { width, height } = Dimensions.get('window');

export default class EstablishmentScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      fontLoaded: false,
      active: "product"
    }
  }

  async componentDidMount() {
    await Font.loadAsync({
      'montserrat-regular': require('../assets/fonts/Montserrat-Regular.ttf'),
      'montserrat-medium': require('../assets/fonts/Montserrat-Medium.ttf'),
      'montserrat-semibold': require('../assets/fonts/Montserrat-SemiBold.ttf'),
      'montserrat-bold': require('../assets/fonts/Montserrat-Bold.ttf'),
    });

    this.setState({ fontLoaded: true });
  }

  static navigationOptions = ({ navigation }) => ({
    headerStyle: {},
    headerTransparent: true,
    headerLeft: () => (
      <BackButton color="#FFFFFF" onPress={() => navigation.goBack(null)} />
    ),
  });

  render() {
    if (this.state.fontLoaded) {
      const { active } = this.state;
      return (
        <View style={styles.container}>
          <ImageBackground style={styles.header} source={{ uri: ('https://ei.marketwatch.com/Multimedia/2016/11/14/Photos/ZH/MW-FA143_foodpr_20161114104830_ZH.jpg?uuid=ca5a6656-aa81-11e6-95fb-001cc448aede') }}>
            <View style={styles.searchView}>
              <Item style={styles.search} regular>
                <Icon type="Ionicons" name="ios-search" style={{ color: theme.colors.caption }} />
                <Input placeholder='Pesquise produtos' placeholderTextColor="#839CA2" style={{ fontSize: 14, color: theme.colors.title, fontFamily: 'montserrat-regular' }} />
              </Item>
            </View>
          </ImageBackground>
          <View style={styles.establishmentInfo}>
            <View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
                <Text onPress={() => this.setState({ active: 'product' })} style={[styles.tabs, active === "product" ? { color: theme.colors.active, fontFamily: 'montserrat-semibold', fontSize: 14 } : null]}>Produtos</Text>
                <Text style={{ fontFamily: 'montserrat-medium', color: 'rgba(120, 132, 158, 0.1)' }}>|</Text>
                <Text onPress={() => this.setState({ active: 'photo' })} style={[styles.tabs, active === "photo" ? { color: theme.colors.active, fontFamily: 'montserrat-semibold', fontSize: 14 } : null]}>Fotos</Text>
                <Text style={{ fontFamily: 'montserrat-medium', color: 'rgba(120, 132, 158, 0.1)' }}>|</Text>
                <Text onPress={() => this.setState({ active: 'avaliation' })} style={[styles.tabs, active === "avaliation" ? { color: theme.colors.active, fontFamily: 'montserrat-semibold', fontSize: 14 } : null]}>Avaliações</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={styles.establishmentName} >{establishment.info.name}</Text>
                <Text style={{ backgroundColor: 'rgba(255, 149, 143, 0.3)', borderColor: '#FF958F', borderWidth: 1, color: '#FF958F', fontSize: 12, fontFamily: 'montserrat-medium', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 100 }}>Fechado</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                <Image source={require('../assets/images/location.png')} style={{ height: 14, width: 11, marginRight: 8 }} />
                <Text style={styles.textInfo}>{establishment.info.location}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={require('../assets/images/food.png')} style={{ height: 14.5, width: 14, marginRight: 5 }} />
                <Text style={styles.textInfo}>{establishment.info.type}</Text>
              </View>
            </View>
          </View>

          <View style={styles.productContainer}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: 'rgba(112, 112, 112, 0.05)', paddingBottom: 10 }}>
              <Text style={styles.title}>Principais produtos</Text>
              <TouchableOpacity activeOpacity={0.2}>
                <Text style={{ fontSize: 11, fontFamily: 'montserrat-regular', color: theme.colors.secundary, marginRight: 10 }}>Ver Todos(154)</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={{ marginHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, }}>
                  <View>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Arroz Tio João</Text>
                    <Text style={{ fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.secundary }}>Arroz Tio João Parboilizado 1kg</Text>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.secundary }}>R$2,47</Text>
                  </View>
                  <Image style={{ width: 60, height: 60 }} source={{ uri: ('https://www.supernossoemcasa.com.br/e-commerce/api/doc/produto/71520/img/main_image/0/71520_430.jpg?width=800&height=800') }} />
                </View>
              </View>

              <View style={{ marginHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
                  <View>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Café Maratá</Text>
                    <Text style={{ fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.secundary }}>Café Maratá a Vácuo 250g</Text>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.secundary }}>R$6,15</Text>
                  </View>
                  <Image style={{ width: 60, height: 60 }} source={{ uri: ('http://shopblob.blob.core.windows.net/1392-produtoimagem/grd-cafe-marata-250g-500x500.jpg') }} />
                </View>
              </View>

              <View style={{ marginHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
                  <View>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Guaraná Kuat</Text>
                    <Text style={{ fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.secundary }}>Refrigerante Guaraná Kuat 2L</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.secundary }}>R$2,87</Text>
                      <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.white, backgroundColor: theme.colors.active, borderRadius: 20, paddingHorizontal: 5, marginLeft: 10 }}>-15%</Text>
                    </View>
                  </View>
                  <Image style={{ width: 60, height: 60 }} source={{ uri: ('https://cdn.awsli.com.br/600x450/206/206916/produto/20075161/c771ab9472.jpg') }} />
                </View>
              </View>

              <View style={{ marginHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
                  <View>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Leite Ninho</Text>
                    <Text style={{ fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.secundary }}>Leite Ninho Semi Desnatado 1 Litro</Text>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.secundary }}>R$5,98</Text>
                  </View>
                  <Image style={{ width: 60, height: 60 }} source={{ uri: ('https://redeultramercado3.index.com.br/redeultramercado/fotos/g334689.jpg') }} />
                </View>
              </View>

              <View style={{ marginHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
                  <View>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Salgadinho Doritos</Text>
                    <Text style={{ fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.secundary }}>Salgadinho Doritos 170g</Text>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.secundary }}>R$2,47</Text>
                  </View>
                  <Image style={{ width: 60, height: 60 }} source={{ uri: ('https://redeultramercado3.index.com.br/redeultramercado/fotos/g336478.jpg') }} />
                </View>
              </View>

              <View style={{ marginHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
                  <View>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Chandelle Nestlé</Text>
                    <Text style={{ fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.secundary }}>Chandelle Nestlé Chantilly Caramelo 200g</Text>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.secundary }}>R$6,75</Text>
                  </View>
                  <Image style={{ width: 60, height: 60 }} source={{ uri: ('https://redeultramercado3.index.com.br/redeultramercado/fotos/g336622.jpg') }} />
                </View>
              </View>

              <View style={{ marginHorizontal: 15 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 }}>
                  <View>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-semibold', color: theme.colors.title }}>Crocantíssimo Plus Vita</Text>
                    <Text style={{ fontSize: 13, fontFamily: 'montserrat-regular', color: theme.colors.secundary }}>Crocantíssimo Plus Vita Queijo Cebola 45g</Text>
                    <Text style={{ fontSize: 14, fontFamily: 'montserrat-medium', color: theme.colors.secundary }}>R$1,99</Text>
                  </View>
                  <Image style={{ width: 60, height: 60 }} source={{ uri: ('https://redeultramercado3.index.com.br/redeultramercado/fotos/g336587.jpg') }} />
                </View>
              </View>

            </ScrollView>

          </View>

        </View>
      );
    } else {
      return (
        <AppLoading />
      )
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E9E9E9',
    alignContent: 'center',
  },

  header: {
    width: width,
    height: height / 4,
  },

  searchView: {
    marginTop: height / 4.6,
    zIndex: 10,
    width: width - 40,
    alignSelf: 'center'
  },

  search: {
    backgroundColor: '#FFFFFF',
    borderColor: "#FFFFFF",
    borderRadius: 8,
    zIndex: 100,
    elevation: 15
  },
  tabs: {
    fontFamily: 'montserrat-regular',
    color: theme.colors.caption,
    fontSize: 13
  },
  establishmentInfo: {
    width: width,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 40,
    marginBottom: 10,
    paddingBottom: 15,
    zIndex: -1
  },

  productContainer: {
    width: width,
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    flex: 1,
  },

  establishmentName: {
    fontSize: 28,
    fontFamily: 'montserrat-semibold',
    color: theme.colors.title,
    marginBottom: 10
  },

  title: {
    fontSize: 16,
    fontFamily: 'montserrat-bold',
    color: theme.colors.title,
    marginHorizontal: 10
  },

  textInfo: {
    fontSize: 13,
    fontFamily: 'montserrat-regular',
    color: theme.colors.secundary,
    width: width
  }
});
