import { Store } from 'reflux'
import { UserActions } from '../stores/EcoActions'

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

}