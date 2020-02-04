import React from 'react'
import { createAppContainer } from 'react-navigation';
import routes from './routes';
const AppContainer = createAppContainer(routes);

export default class App extends React.Component {
  render() {
    return <AppContainer />
  }
}