import React from 'react'
import { Container, Header, Left, Body, Right, Title, Subtitle, StyleProvider } from 'native-base';
import commonColor from '../../native-base-theme/variables/commonColor'
import getTheme from '../../native-base-theme/components'

export default class EcoEstablishmentHeader extends React.Component {

	constructor(props){
		super(props)
		this.state = {
			title: props.title,
			description: props.description
		}
	}
	
	render(){
		return (
			<StyleProvider style={getTheme(commonColor)}>
		        <Header>
		          <Left />
		          <Body>
		            <Title>{this.state.title}</Title>
		            <Subtitle>{this.state.description}</Subtitle>
		          </Body>
		        </Header>
		    </StyleProvider>
		);
	}

}