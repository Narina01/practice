import { useSelector } from 'react-redux'
import { selectUserRole } from '../../selectors'
import { checkAccess } from '../../bff/utils'
import { Error } from '../error/error'
import { ERROR } from '../../bff/constans'

export const PrivateContent = ({ children, access, serverError = null }) => {
  const userRole = useSelector(selectUserRole)

  const accessError = checkAccess(access, userRole) ? null : ERROR.ACCESS_DENIED
  const error = serverError || accessError

  return error ? <Error error={error} /> : children
}
