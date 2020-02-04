import React from 'react'
import { Text } from 'native-base'
import EcoEstablishmentHeader from '../../components/Establishments/EcoEstablishmentHeader'

export default class HomeScreen extends React.Component {

	state = {
		establishment: {
			title: 'Carregando...',
			description: 'Carregando...'
		}
	}

	static navigationOptions = ({ navigation }) => {
	    return {
	    	header: <EcoEstablishmentHeader 
	    				title={navigation.getParam('establishment').title}
	    				description={navigation.getParam('establishment').description}
	    			 />,
	    }
	};
	
	render(){
		return (
			<Text>Olá mundo!</Text>
		)
	}

}