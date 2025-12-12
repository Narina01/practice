import { useSelector } from 'react-redux'
import PropTypes from 'prop-types'
import { selectUserRole } from '../../selectors'
import { checkAccess } from '../../bff/utils'
import { Error } from '../error/error'
import { ERROR } from '../../bff/constans'
import { PROP_TYPE } from '../../bff/constans'

export const PrivateContent = ({ children, access, serverError = null }) => {
  const userRole = useSelector(selectUserRole)

  const accessError = checkAccess(access, userRole) ? null : ERROR.ACCESS_DENIED
  const error = serverError || accessError

  return error ? <Error error={error} /> : children
}

PrivateContent.propTypes = {
  children: PropTypes.node.isRequired,
  access: PropTypes.arrayOf(PROP_TYPE.ROLE_ID).isRequired,
  serverError: PROP_TYPE.ERROR,
}
