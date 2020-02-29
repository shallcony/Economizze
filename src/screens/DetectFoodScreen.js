import React from 'react'
import Reflux from 'reflux'
import { Camera } from 'expo-camera'
import { ActivityIndicator, TouchableOpacity, View, Text, StyleSheet, Alert } from 'react-native'
import * as theme from '../../theme'
import UserStore from '../stores/UserStore'
import { Host } from '../../Host'
import Icon from 'react-native-vector-icons/Ionicons'
import { centerOnScreen } from './../appearance/styles'

export default class DetectFoodScreen extends Reflux.Component {

    constructor(props) {
      super(props)
      this.takePicture = this.takePicture.bind(this)
      this.search = this.search.bind(this)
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

    async search() {
      const { navigate } = this.props.navigation
      navigate('SearchResult')
    }

    async takePicture() {
        let categories = []
        this.setState({ loadingPicture: true })
        const picture = await this.camera.takePictureAsync({base64:true, quality: 0.1})
        this.setState({ loading: true })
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
        if(p) {
          if(p.length > 0) {
            for (const c of p[0].classifiers[0].classes) {
              if( c.indexOf('cor ') == -1 ) {
                categories.push(c.class.toLowerCase())
              }
            }
          }
        }
        if( categories.length > 0 ) {
          this.setState({
            categories: categories,
            loading: false,
            loadingPicture: false
          })
          Alert.alert('Hora de pesquisar!', `Identificamos que este produto se encaixa nas categorias ${categories.join(', ')}, acertamos?`,
            [
              { text: 'Sim, pesquisar', onPress: () => this.search },
              {
                text: 'Não',
                style: 'cancel',
              },
            ],
            {cancelable: false}
          )
        } else {
          Alert.alert('Mas o que é isso?!', 'Este objeto não se parece com nada que já vi. Que tal tentar por outro ângulo?')
        }
    }

    render() {
        if(this.state.hasPermission === null) {
            return (
              <View style={centerOnScreen}>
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
