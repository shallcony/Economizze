import React from 'react'
import CardSale from '../../components/CardSale'
import SmallSale from '../../components/SmallSale'
import { Text, Button, Container } from 'native-base'
import { UserContext } from '../HomeScreen'
import { apiHost } from '../../App'
import productService from '../../services/products'

export default class TabMain extends React.Component {

	token = '';


	state = {
		fullyLoadedProducts: false,
		loadedProducts: false,
		loadedSales: false,
	}

	constructor(props){
        super(props)
        //this.loadProducts = this.loadProducts.bind(this)
	}

	/*
		Carrega os produtos
	*/
	loadProducts(token){
		let pComponents= []
		productService.getProducts(token)
		.then(response => response.json())
		.then(products => {
			console.log('Iniciando loop dos produtos')
			for(i in products){
				//this.setState({ pComponents: this.state.pComponents+ })
				pComponents.push(
					<Text key={products[i].id}>{products[i].title}</Text>
				);
			}
			this.setState({ loadedProducts: true, pComponents: pComponents})
			console.log('Concluído');
		})
		if(this.state.loadedProducts){
			console.log(pComponents)
    		return (
    			{pComponents}
	        )	
    	}
    	return (
    		<Text>Carregando...</Text>
    	)
	}

    render(){
    	return(
    		<UserContext.Consumer>
    			
	            	{(value) => !this.state.loadedProducts? this.loadProducts(value.token): this.state.pComponents}
	            
	        </UserContext.Consumer>
    	)
    }

    loadSales(){
    	//fetch('https://')
    }

}