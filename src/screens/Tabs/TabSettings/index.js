import React, { Component } from "react";
import { AppLoading } from 'expo'
import * as Font from 'expo-font'

import { 
    Container, Header, HeaderView, HeaderTitle, Avatar 
} from './styles';

import ContributionCard from '../../../components/ContributionCard/index';
import MenuItem from '../../../components/EcoMenu/index';
import Title from '../../../components/Title';

import avatar from '../../../assets/images/male-avatar.png';

export default class TabSettings extends Component {

    constructor(props){
        super(props);
        this.navigateToScan = this.navigateToScan.bind(this);
        this.navigateToAccount = this.navigateToAccount.bind(this);
    }

    navigateToScan(){
        const { navigate } = this.props.navigation;
        navigate('Scan'); //Uso aquela constante para mandar à página Registry 
      }

      navigateToAccount(){
        const { navigate } = this.props.navigation;
        navigate('Account'); //Uso aquela constante para mandar à página Registry 
      }

    async componentDidMount() {
        await Font.loadAsync({
          'montserrat-regular': require('../../../assets/fonts/Montserrat-Regular.ttf'),
          'montserrat-medium': require('../../../assets/fonts/Montserrat-Medium.ttf'),
          'montserrat-semibold': require('../../../assets/fonts/Montserrat-SemiBold.ttf'),
          'montserrat-bold': require('../../../assets/fonts/Montserrat-Bold.ttf'),
        });
    
        this.setState({ fontLoaded: true });
      }
      render() {
        return (
            <Container>
                <Header>
                    <HeaderView>
                        <HeaderTitle>Configurações</HeaderTitle>
                        <Avatar source={avatar} />
                    </HeaderView>
                </Header>

                <Title
                    smallSpacing
                    MenuTitle="Contribua"
                 />

                <ContributionCard onPress={this.navigateToScan} />
                
                <Title
                    MenuTitle="Minha Conta"
                 />
                <MenuItem
                    onPress={this.navigateToAccount}
                    title="Informações da conta"
                    MenuDescription="Modificar informações da conta"
                />
                <MenuItem 
                    title="Sair do aplicativo"
                    MenuDescription="Entre e saia quando quiser"
                />

                <Title
                    MenuTitle="Sobre"
                 />
                <MenuItem
                    title="Termos e condições"
                    MenuDescription="Tudo o que você deve saber"
                />
                <MenuItem 
                    title="Versão"
                    MenuDescription="1.0"
                />
            </Container>
        );
     }
}