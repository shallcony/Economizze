import { Store } from 'reflux'
import { EstablishmentActions } from '../stores/EcoActions'


export default class EstablishmentStore extends Store {

    constructor() {
        super()
        this.state = {
            aroundEst: null,
            //estComponents: [],
            //loadingEstablishments: true
        }
        this.listenables = EstablishmentActions
    }

    onLoadAction(establishments) {
        this.setState({
            aroundEst: establishments,
            //loadingEstablishments: true
        })
    }

}
