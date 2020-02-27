import React from 'react'
import Reflux from 'reflux'
import { Camera } from 'expo-camera'
import { ActivityIndicator, TouchableOpacity, View, Text, StyleSheet } from 'react-native'
import * as theme from '../../theme'
import UserStore from '../stores/UserStore'
import { Host } from '../../Host'
import EcoProduct from '../components/EcoProduct'

export default class DetectFoodScreen extends Reflux.Component {

    constructor(props) {
        super(props)
        this.takePicture = this.takePicture.bind(this)
        this.state = {
            hasPermission: null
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
        fetch(`${Host}shopping-list-products/detect`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                //Authorization: `Bearer ${this.state.accessToken}`
            },
            body: JSON.stringify({
                image: picture.base64
            })
        }).then(result => result.json())
        //.then(json => console.log(json))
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
                    <TouchableOpacity
                        style={{
                        flex: 0.1,
                        alignSelf: 'flex-end',
                        alignItems: 'center',
                        }}
                        onPress={this.takePicture}>
                        <Text style={{ fontSize: 18, marginBottom: 10, color: 'white' }}> Tirar foto </Text>
                    </TouchableOpacity>
                </View>
            </Camera>
        )
        
    }

}