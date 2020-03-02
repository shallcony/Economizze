import Reflux from 'reflux'

export const UserActions = Reflux.createActions(['loginAction', 'geolocationAction'])
export const EstablishmentActions = Reflux.createActions(['loadAction'])
export const SearchActions = Reflux.createActions(['searchAction'])
export const ShoppingListActions = Reflux.createActions(['showDialog', 'hideDialog', 'loadLists'])