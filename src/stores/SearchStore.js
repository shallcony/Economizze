import { Store } from 'reflux'
import { SearchActions } from './EcoActions'

export default class SearchStore extends Store {

    constructor() {
        super()
        this.state = {
            categories: [],
            text: ''
        }
        this.listenable = SearchActions
    }

    onSearchAction(_categories, _text = '') {
        this.setState({
            categories: _categories,
            text: _text
        })
    }

} 