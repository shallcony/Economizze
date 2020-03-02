import { Store } from 'reflux'
import { UserActions } from './EcoActions'
import { Host } from '../../Host'

export default class UserStore extends Store {

    constructor() {
        super()
        this.state = {
            user: {},
            accessToken: '',
            location: '',
            humanLocation: ''
        }
        this.listenables = UserActions;
        this.getAccessToken = this.getAccessToken.bind(this)
    }

    onLoginAction(user, accessToken) {
        this.setState({
            user: user,
            accessToken: accessToken
        })
    }

    onGeolocationAction(humanLocation, location) {
        this.setState({
            humanLocation: humanLocation,
            location: location
        })
    }

    getAccessToken() {
        return this.state.accessToken
    }

}
