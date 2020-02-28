import React from 'react'
import Reflux from 'reflux'
import { Camera } from 'expo-camera'
import { ActivityIndicator, TouchableOpacity, View, Text, StyleSheet, Alert } from 'react-native'
import * as theme from '../../theme'
import UserStore from '../stores/UserStore'
import { Host } from '../../Host'
import Icon from 'react-native-vector-icons/Ionicons'

export default class DetectFoodScreen extends Reflux.Component {

    constructor(props) {
        super(props)
        this.takePicture = this.takePicture.bind(this)
        this.state = {
            hasPermission: null,
            categories: [],
            loading: false,
            loadingPicture: false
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
        this.setState({
          loadingPicture: true
        })
        const picture = await this.camera.takePictureAsync({base64:true, quality: 0.1})
        this.setState({
          loading: true
        })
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
        .catch(err => {
          this.setState({
            loading: false
          })
        })
        console.log('Caregou')
        let categories = []
        if(p) {
          if(p.length > 0) {
            for (const c of p[0].classifiers[0].classes) {
                categories.push(c.class.toLowerCase())
            }
          }
        }
        
        this.setState({
          categories: categories,
          loading: false,
          loadingPicture: false
        })
        console.log('para com o loading! ' + this.state.loading)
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
            return (
              <View
                    style={{
                        flex: 1,
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                      <ActivityIndicator size="large" color={theme.colors.active}/>
              </View>
            )
              
        }
        if( this.state.hasPermission === false ) {
            return (
              <View
                style={{
                  flex: 1,
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center'
              }}>
                <Text>Precisamos da sua autorização para utilizar a camera :(</Text>
              </View>
            )
        }
        if(this.state.loading) {
          return (
            <View style={{flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems: 'stretch'}}>
              <ActivityIndicator size="large" color={theme.colors.active}/>
              <Text style={{marginTop: 10, textAlign:'center'}}>Um instante, estamos identificando o seu objeto.</Text>
            </View>
          )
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
                        position: 'absolute',
                        bottom: 0
                    }}>
                    <View style={{
                      flex: 1,
                      alignItems: 'center',
                      marginBottom: 20,
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}>
                      <TouchableOpacity
                          style={{backgroundColor: theme.colors.active, borderRadius: 35, width: 60, height: 60, alignItems: 'center', justifyContent: 'center'}}
                          onPress={this.takePicture}>
                          {
                            this.state.loadingPicture ? <ActivityIndicator size="small" color='white'/> : <Icon type="Ionicons" name="md-search" size={35} color="white" />
                          }
                      </TouchableOpacity>
                    </View>

                </View>
            </Camera>
        )

    }

}
