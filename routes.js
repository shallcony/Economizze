import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';
import LoginScreen from './src/screens/LoginScreen';
import SplashScreen from './src/screens/SplashScreen';
import RegistryScreen from './src/screens/RegistryScreen';
import ForgotPassScreen from './src/screens/ForgotPassScreen';
import ScanScreen from './src/screens/ScanScreen';
import HomeScreen from './src/screens/HomeScreen';
import AccountScreen from './src/screens/AccountScreen';
import EstablishmentScreen from './src/screens/EstablishmentScreen';
import ProductScreen from './src/screens/ProductScreen';
import DetectFoodScreen from './src/screens/DetectFoodScreen'
import SearchResult from './src/screens/SearchResult'
import ShoppingListScreen from './src/screens/ShoppingListScreen';
import TermsScreen from './src/screens/TermsScreen';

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
            navigationOptions: {
                headerShown: false
            },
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
        Account: {
            screen: AccountScreen
        },
        Establishment: {
            navigationOptions: {
                headerShown: false
            },
            screen: EstablishmentScreen
        },
        Product: {
            navigationOptions: {
                headerShown: false
            },
            screen: ProductScreen
        },
        Scan: {
            navigationOptions: {
                headerShown: false
            },
            screen: ScanScreen,
        },
        DetectFood: {
            navigationOptions: {
                headerShown: false
            },
            screen: DetectFoodScreen,
        },
        SearchResult: {
            screen: SearchResult
        },
        ShoppingListSingle: {
            navigationOptions: {
                headerShown: false
            },
            screen: ShoppingListScreen
        },
        Terms: {
            screen: TermsScreen
        }
    },
    {
        initialRouteName: 'Splash'
    }
);

export default createAppContainer(Routes);
