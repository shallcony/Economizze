import React from 'react'
import Reflux from 'reflux'
import { Camera } from 'expo-camera'
import { ActivityIndicator, TouchableOpacity, View, Text, StyleSheet, Alert } from 'react-native'
import * as theme from '../../theme'
import UserStore from '../stores/UserStore'
import { Host } from '../../Host'
import EcoProduct from '../components/EcoProduct'
import Icon from 'react-native-vector-icons/Ionicons'

export default class DetectFoodScreen extends Reflux.Component {

    constructor(props) {
        super(props)
        this.takePicture = this.takePicture.bind(this)
        this.state = {
            hasPermission: null,
            categories: []
        }
        this.store = UserStore
    }

    async componentDidMount() {
        const { status } = await Camera.requestPermissionsAsync()
        this.setState({
            hasPermission: status === 'granted'
        })
    }

    async takePicture() {
        const picture = await this.camera.takePictureAsync({base64:true, quality: 0.1})
        const p = await fetch(`${Host}shopping-list-products/detect`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                //Authorization: `Bearer ${this.state.accessToken}`
            },
            body: JSON.stringify({
                image: picture.base64
            })
        }).then(result => result.json())
        let categories = []
        if(p) {
          if(p.length > 0) {
            for (const c of p[0].classifiers[0].classes) {
                categories.push(c.class.toLowerCase())
            }
          }
        }
        this.setState({
          categories: categories
        })
        Alert.alert('Hora de pesquisar!', `Identificamos que este produto se encaixa nas categorias ${categories.join(', ')}, acertamos?`,
          [
            {text: 'Sim, pesquisar', onPress: () => console.log('pesquisando')},
            {
              text: 'Não',
              onPress: () => console.log('não pesquisar'),
              style: 'cancel',
            },
          ],
          {cancelable: false}
        )
    }

    render() {
        if(this.state.hasPermission === null) {
            return <ActivityIndicator size="large" color={theme.colors.active}/>
        }
        if(this.state.hasPermission === false) {
            return <Text>Precisamos da sua autorização para utilizar a camera :(</Text>
        }
        return (
            <Camera pictureSize="4:3" style={StyleSheet.absoluteFillObject} autoFocus={Camera.Constants.AutoFocus.on} ref={ref => {
                this.camera = ref;
              }}>
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'transparent',
                        flexDirection: 'row',
                    }}>
                    <View style={{
                      width: 175,
                      justifyContent: 'center',
                      alignItems: 'center',
                      position:'absolute',
                      bottom: 0,
                      marginBottom: 20
                    }}>
                      <TouchableOpacity
                          style={{
                          flex: 0.1,
                          alignSelf: 'flex-end',
                          alignItems: 'center',
                          }}
                          onPress={this.takePicture}>
                          <Icon type="Ionicons" name="md-search" size={35} color="white" />
                      </TouchableOpacity>
                    </View>

                </View>
            </Camera>
        )

    }

}
