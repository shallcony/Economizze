import { createAppContainer } from 'react-navigation';
import { createBottomTabNavigator } from 'react-navigation-tabs';
import { createStackNavigator } from 'react-navigation-stack';
import LoginScreen from './src/screens/LoginScreen';
import SplashScreen from './src/screens/SplashScreen';
import RegistryScreen from './src/screens/RegistryScreen';
import ForgotPassScreen from './src/screens/ForgotPassScreen';
import ScanScreen from './src/screens/ScanScreen';
import HomeScreen from './src/screens/HomeScreen';
import EstablishmentScreen from './src/screens/EstablishmentScreen';
import * as theme from './theme'

const Routes = createStackNavigator(
    {
        Establishment: {
            screen: EstablishmentScreen
        },
        Home: {
            screen: HomeScreen,
            navigationOptions: {
                headerShown: false
            }
        },
        Splash: {
            screen: SplashScreen
        },
        Login: {
            screen: LoginScreen
        },
        Registry: {
            screen: RegistryScreen
        },
        ForgotPass: {
            screen: ForgotPassScreen
        },
        Scan: {
            navigationOptions: {
                headerShown: false
            },
            screen: ScanScreen,
        },
    },
    {
        initialRouteName: 'Registry'
    }
);

export default createAppContainer(Routes);
