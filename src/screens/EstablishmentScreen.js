import React from 'react'
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import { StyleSheet, View, Text, Dimensions, ImageBackground, Image, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native'
import BackButton from '../components/BackButton';
import * as theme from '../../theme';
import { Icon, Input, Item, } from 'native-base';
import Constants from 'expo-constants';
import EcoProduct from '../components/productList';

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
      'spartan-regular': require('../assets/fonts/Spartan-Regular.ttf'),
      'spartan-medium': require('../assets/fonts/Spartan-Medium.ttf'),
      'spartan-semibold': require('../assets/fonts/Spartan-SemiBold.ttf'),
      'spartan-bold': require('../assets/fonts/Spartan-Bold.ttf'),
      'spartan-extrabold': require('../assets/fonts/Spartan-ExtraBold.ttf'),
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
        <SafeAreaView style={styles.container}> 
        <ScrollView>
          <View >
          <Image
            style={{height: 280, borderBottomLeftRadius: 60, alignSelf: 'center'}}
            resizeMode='contain'
            source={require('../assets/images/Establishment.jpg')}
          />
          </View>

          <View style={styles.header}>
            <View style={styles.info}>
            <Text style={{fontFamily: 'spartan-bold', fontSize: 18, color: theme.colors.title}}>Atakadão Atakarejo</Text>
            <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 6}}>
              <View style={{flexDirection: 'row', alignItems: 'center', paddingRight: 12}}>
                <Icon style={{color: '#FFD97D', paddingRight: 5, fontSize: 14}} type='FontAwesome5' name="star" solid />
                <Text style={{fontFamily: 'spartan-bold', color: '#FFD97D', fontSize: 12}}>3.9</Text>
              </View>

              <Icon style={{paddingRight: 5, paddingRight: 12, color: theme.colors.caption, fontSize: 5}} type='FontAwesome5' name="circle" solid />

              <View style={{flexDirection: 'row',}}>
                <Icon style={{paddingRight: 5, color: '#9BA6B4', fontSize: 16}} type='MaterialCommunityIcons' name="map-marker-radius" />
                <Text style={{fontFamily: 'spartan-medium', color: '#9BA6B4', fontSize: 12}}>1.4 Quilômetro</Text>
              </View>
            </View>

            <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 12}}>
              <View style={{backgroundColor: '#E6FFF6', paddingVertical: 5, width: 80, alignItems: 'center', borderRadius: 6,}}>
                <Text style={{fontFamily: 'spartan-medium', fontSize: 12, color: theme.colors.active,}}>Aberto</Text>
              </View>
              <Text style={{fontFamily: 'spartan-medium', fontSize: 12, color: theme.colors.caption, textDecorationLine: 'underline', marginLeft: 20}}>24 avaliações</Text>
            </View>
            
          </View> 
          <Image style={{width: 55, height: 55, borderRadius: 12, alignSelf: 'center', alignSelf: 'flex-end'}} resizeMode='contain' source={require('../assets/images/Establishment-logo.jpg')}/>       
          </View>

          <ScrollView showsHorizontalScrollIndicator={false} horizontal={true} style={{flexDirection: 'row', paddingLeft: 20, marginTop: 20}}>
            <Text style={{paddingRight: 20, color: theme.colors.active, fontFamily: 'spartan-semibold', fontSize: 12}}>Destaque</Text>
            <Text style={{paddingRight: 20, color: theme.colors.caption, fontFamily: 'spartan-regular', fontSize: 12}}>Bebidas</Text>
            <Text style={{paddingRight: 20, color: theme.colors.caption, fontFamily: 'spartan-regular', fontSize: 12}}>Saudáveis</Text>
            <Text style={{paddingRight: 20, color: theme.colors.caption, fontFamily: 'spartan-regular', fontSize: 12}}>Limpeza</Text>
            <Text style={{paddingRight: 20, color: theme.colors.caption, fontFamily: 'spartan-regular', fontSize: 12}}>Frios</Text>
            <Text style={{paddingRight: 20, color: theme.colors.caption, fontFamily: 'spartan-regular', fontSize: 12}}>Frios</Text>
          </ScrollView>

          <View style={{paddingHorizontal: 20, marginTop: 10}}>
            <EcoProduct title="Achocolatado Nestlé" category="Bebidas, Bebida Láctea" source={{uri: 'https://www.nestle.com.br/images/default-source/produtos/chocolate-em-po-dois-frades.png?sfvrsn=9feb5d4b_2'}} />
            <EcoProduct title="Leite Piracanjuba" category="Bebidas, Bebida Láctea" source={{uri: 'https://piracanjuba.com.br/content/produtos/imagens/0000000004/004_1421.png'}} />
            <EcoProduct title="Desinfetante Ype" category="Limpeza, Desinfetante" source={{uri: 'https://www.ype.ind.br/uploads/produtos/Tx_Maciez%20Liquido%201L.png'}} />
            <EcoProduct title="Água de coco DUCOCO" category="Limpeza, Desinfetante" source={{uri: 'https://www.paodeacucar.com/img/uploads/1/309/607309.png?type=product'}} />
            <EcoProduct title="Cerveja HEINEKEN 330ml" category="Limpeza, Desinfetante" source={{uri: 'https://i.dlpng.com/static/png/450294_preview.png'}} />
            <EcoProduct title="Desinfetante Ype" category="Limpeza, Desinfetante" source={{uri: 'https://www.pegpaosantos.com.br/wp-content/uploads/2018/09/P%C3%83O-FRANCES-30G-300x200.png'}} />
          </View>

        </ScrollView>
        </SafeAreaView>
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
    width: width - 20,
    backgroundColor: '#fff',
    alignSelf: 'flex-end',
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
    justifyContent: 'space-between',
    zIndex: 1000,
    marginTop: -80,
    padding: 20,
    flexDirection: 'row'
  },
  info: {

  }
});
