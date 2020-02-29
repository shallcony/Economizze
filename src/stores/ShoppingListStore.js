import { Store } from 'reflux'
import { ShoppingListActions } from './EcoActions'
import { Host } from './../../Host'

export default class ShoppingListStore extends Store {

	constructor() {
		super()
		this.state = {
			showDialog: false,
			shoppingLists: []
		}
		this.listenables = ShoppingListActions
	}

	onShowDialog() {
		this.setState({
			showDialog: true
		})
	}

	onHideDialog() {
		this.setState({
			showDialog: false
		})
	}

	async onLoadLists(accessToken) {
		const _shoppingLists = await fetch(`${Host}shopping-lists/`, {
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${accessToken}`
			}
		}).then(r => r.json())
		.catch(err => console.log(err))
		this.setState({
			shoppingLists: _shoppingLists
		})
	}

}