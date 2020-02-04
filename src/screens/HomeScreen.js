import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { createAppContainer, ThemeColors } from 'react-navigation';
import { createBottomTabNavigator } from 'react-navigation-tabs';
import TabHome from '../screens/Tabs/TabHome'
import TabExplorer from '../screens/Tabs/TabExplorer';
import TabSpending from '../screens/Tabs/TabSpending';
import TabSettings from '../screens/Tabs/TabSettings';
import * as theme from '../../theme';
import AddButton from '../components/AddButton'

const TabNavigator = createBottomTabNavigator({
	Home: {
		screen: TabHome,
		navigationOptions: {
		  tabBarLabel: 'INÍCIO',
		  tabBarIcon: ({ tintColor }) => (
				<Image source={require('../assets/images/market-icon.png')} style={{ height: 20, width: 20, tintColor: tintColor }} />
		  )
		} 
	  },
	  Explore: {
		screen: TabExplorer,
		navigationOptions: {
		  tabBarLabel: 'EXPLORAR',
		  tabBarIcon: ({ tintColor }) => (
				<Image source={require('../assets/images/map.png')} style={{ height: 28, width: 28, tintColor: tintColor }} />
		  )
		}
	  },
	  ScanBtn: {
		screen: () => null , // Tela vazia 
		navigationOptions: () => ({ 
			tabBarIcon: <AddButton /> // componente do botão Plus 
		}) 
	  },
	  Spending: {
		screen: TabSpending,
		navigationOptions: {
		  tabBarLabel: 'LISTA',
		  tabBarIcon: ({ tintColor }) => (
				<Image source={require('../assets/images/list.png')} style={{ height: 27, width: 27, tintColor: tintColor }} />
		  )
		}
	  },
	  Settings: {
		screen: TabSettings,
		navigationOptions: {
		  tabBarLabel: 'PERFIL',
		  tabBarIcon: ({ tintColor }) => (
				<Image source={require('../assets/images/account.png')} style={{ height: 20, width: 20, tintColor: tintColor }} />
		  )
		}
	  }  
  },
  
  {
	tabBarOptions: {
	  activeTintColor: theme.colors.active,
		inactiveTintColor: theme.colors.gray,
		showLabel: false,
		labelStyle: {
			fontSize: 10,
		},
	  style: {
		backgroundColor: 'white',
		borderTopWidth: 0,
		shadowOffset: { width: 5, height: 3 },
		shadowColor: 'black',
		shadowOpacity: 0.5,
		elevation: 5,
	  }
	}
  })

  const styles = StyleSheet.create({
	container: {
	  flex: 1,
	  backgroundColor: '#fff',
	  alignItems: 'center',
	  justifyContent: 'center',
	},
  });
  
export default TabNavigator;
