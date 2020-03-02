import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import BackButton from '../components/BackButton'
import { withNavigation } from 'react-navigation'
import { Camera } from 'expo-camera';
import Reflux from 'reflux'
import { Host } from '../../Host'
import { getEstablishments } from '../services/Establishments'
import { EstablishmentActions } from '../stores/EcoActions'
import UserStore from '../stores/UserStore'

class ScanScreen extends Reflux.Component {

  constructor(props) {
    super(props)
    this.state = {
      hasPermission: null,
      setHasPermission: null,
      scanned: false,
      items: null
    }
    this.handleBarCodeScanned = this.handleBarCodeScanned.bind(this)
    this.useEffect = this.useEffect.bind(this)
    this.store = UserStore
  }

  async componentDidMount() {
    await this.useEffect()
  }

  _backHome() {
    const { navigate } = this.props.navigation
    navigate('Home')
  }

  async useEffect() {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    this.setState({
      hasPermission: status === 'granted'
    })
  } 

  async handleBarCodeScanned(result) {
    this.setState({
      scanned: true
    })
    const qrCode = result.data.split("?p=")[1];
    if( result.data == undefined || result.data == '' || qrCode == undefined ) {
      Alert.alert('Ora, Ora...', 'Este QRCode não está nos informando nada. Isto é mesmo uma nota fiscal?')
    }else {
      await fetch(`${Host}scrapper/${qrCode}`, {
        method: 'POST',
      })
      .then(result => result.json())
      .catch(err => {
        Alert.alert('Ops! Algo errado por aqui!', 'Não conseguimos ler as informações contidas no seu QRCode.')
      })
      let e = await getEstablishments(this.state.accessToken, {
        meters: 10000,
          latitude: this.state.location.latitude,
          longitude: this.state.location.longitude
      })
      console.log(e)
      EstablishmentActions.loadAction(e)
      this._backHome()
    }
    
  }

  render() {
    if (this.state.hasPermission === null) {
      return <ActivityIndicator color='#38F8D2' size="large"></ActivityIndicator>
    }

    if (this.state.hasPermission === false) {
      return <Text>Sem acesso à câmera</Text>
    }

    if( this.state.scanned ) {
      return (
        <View style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <ActivityIndicator color="#38F8D2" size="large"/>
          <Text style={{fontSize: 16, textAlign: 'center', marginTop: 5}}>Carregando informações da sua nota fiscal...</Text>
        </View>
      )
    }
    
    return (
      <View
        style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'flex-end',
          backgroundColor: '#fff'
        }}>
        <BarCodeScanner
          barCodeTypes={[BarCodeScanner.Constants.BarCodeType.qr]}
          autoFocus={Camera.Constants.AutoFocus.on}
          onBarCodeScanned={this.state.scanned ? undefined : this.handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
        
          <TouchableOpacity onPress={this._backHome}>
            <View style={{
              flexDirection:'row',
              justifyContent: 'center',
              marginBottom: 13
            }}>
              <BackButton/>
              <Text style={{
                fontSize: 16,
                paddingLeft: 13
              }}>
                Voltar para a tela principal
              </Text>
            </View>      
          </TouchableOpacity>
        
      </View>
    );
  }
}

export default withNavigation(ScanScreen)