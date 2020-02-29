import { Store } from 'reflux'
import { SearchActions } from './EcoActions'

export default class SearchStore extends Store {

    constructor() {
        super()
        this.listenables = SearchActions
        this.state = {
            categories: [],
            text: ''
        }
    }

    onSearchAction(_categories, _text = '') {
        this.setState({
            categories: _categories,
            text: _text
        })
    }

} 