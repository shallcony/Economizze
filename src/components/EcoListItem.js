//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { LinearGradient } from 'expo';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as theme from '../../theme';

const { height, width } = Dimensions.get('window');

// create a component
class EcoListItem extends Component {

    constructor() {
        super();
        this.state = {
            show: false,
            fadeAnim: new Animated.Value(0),
        };
    }

    ShowHideComponent() {
        Animated.timing(                  // Animate over time
            this.state.fadeAnim,            // The animated value to drive
            {
                toValue: 1,                   // Animate to opacity: 1 (opaque)
                duration: 500,              // Make it take a while
            }
        ).start();                        // Starts the animation
    }

    render() {
        let { fadeAnim } = this.state;
        return (
            <View>
                <TouchableOpacity activeOpacity={0.85} style={{ flexDirection: 'row', backgroundColor: "#FFFFFF", width: width - 30, height: width * 0.14, alignItems: 'center', borderRadius: 5, marginBottom: 12, borderWidth: 1, borderColor: '#F5F5F5' }} onPress={this.props.onPress}>
                    <LinearGradient
                        colors={['#FE9FA1', '#FCB4B0',]}
                        start={[1, 1]}
                        end={[1, 0]}
                        style={styles.button}>
                        <Icon name="food-apple" color="#FFFFFF" size={24} />
                    </LinearGradient>
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View>
                            <Text style={{ fontFamily: 'montserrat-medium', fontSize: 15, color: theme.colors.secundary }}>Frutas</Text>
                            <Text style={{ fontFamily: 'montserrat-medium', fontSize: 12, color: theme.colors.caption }}>4 produtos</Text>
                        </View>
                        <Icon name="dots-vertical" color={theme.colors.caption} size={25} onPress={() => this.ShowHideComponent()} />
                    </View>
                </TouchableOpacity>

                {this.state.show ? (
                    <Animated.View style={{ position: 'absolute', alignSelf: 'flex-end', marginTop: 40, alignContent: 'flex-start', paddingVertical: 4, minWidth: 120, backgroundColor: '#ffffff', elevation: 2, borderRadius: 5, alignItems: 'center', opacity: this.state.show ? fadeAnim : 0 }}>
                        <Text style={{ fontFamily: 'montserrat-medium', color: theme.colors.title, padding: 3 }}>Excluir</Text>
                        <Text style={{ fontFamily: 'montserrat-medium', color: theme.colors.title, padding: 3 }}>Editar</Text>
                    </Animated.View>
                ) : null}
                <TouchableOpacity activeOpacity={0.85} style={{ flexDirection: 'row', backgroundColor: "#FFFFFF", width: width - 30, height: width * 0.14, alignItems: 'center', borderRadius: 5, marginBottom: 12, borderWidth: 1, borderColor: '#F5F5F5' }} onPress={this.props.onPress}>
                    <LinearGradient
                        colors={['#A890D3', '#F8C0EA',]}
                        start={[1, 1]}
                        end={[1, 0]}
                        style={styles.button}>
                        <Icon name="spray-bottle" color="#FFFFFF" size={24} />
                    </LinearGradient>
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View>
                            <Text style={{ fontFamily: 'montserrat-medium', fontSize: 15, color: theme.colors.secundary }}>Limpeza</Text>
                            <Text style={{ fontFamily: 'montserrat-medium', fontSize: 12, color: theme.colors.caption }}>2 produtos</Text>
                        </View>
                        <Icon name="dots-vertical" color={theme.colors.caption} size={25} />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.85} style={{ flexDirection: 'row', backgroundColor: "#FFFFFF", width: width - 30, height: width * 0.14, alignItems: 'center', borderRadius: 5, marginBottom: 12, borderWidth: 1, borderColor: '#F5F5F5' }} onPress={this.props.onPress}>
                    <LinearGradient
                        colors={['#39F6C8', '#41EB8A',]}
                        start={[1, 1]}
                        end={[1, 0]}
                        style={styles.button}>
                        <Icon name="barley" color="#FFFFFF" size={24} />
                    </LinearGradient>
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View>
                            <Text style={{ fontFamily: 'montserrat-medium', fontSize: 15, color: theme.colors.secundary }}>Hortaliças</Text>
                            <Text style={{ fontFamily: 'montserrat-medium', fontSize: 12, color: theme.colors.caption }}>7 produtos</Text>
                        </View>
                        <Icon name="dots-vertical" color={theme.colors.caption} size={25} />
                    </View>
                </TouchableOpacity>
            </View>
        );
    }
}

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#2c3e50',
    },
    button: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        marginRight: 10,
        marginLeft: 5,
        zIndex: 1,
    }
});

//make this component available to the app
export default EcoListItem;
