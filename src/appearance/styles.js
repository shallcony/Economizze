import { colors } from '../../theme'

export const Badge = {
    fontFamily: 'montserrat-medium',
    fontSize: 13,
    color: '#DDE5E9',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 13,
    borderColor: '#DDE5E9',
    borderWidth: 1,
    marginRight: 10
}

export const SmallBadge = {
    fontFamily: 'montserrat-medium',
    fontSize: 10,
    color: '#DDE5E9',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 13,
    borderColor: '#DDE5E9',
    borderWidth: 1,
    marginRight: 10,
    marginTop: 4
}

export const SubTitle = (width) => {
    return {
        fontSize: width * 0.042,
        fontFamily: 'montserrat-semibold',
        color: colors.title,
        marginBottom: 10
    }
}

export const centerOnScreen = {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
}
