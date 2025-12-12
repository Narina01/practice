import PropTypes from 'prop-types'
import { ROLE } from '../../constans/role'

const ROLE_ID = PropTypes.oneOfType([
  PropTypes.oneOf(Object.values(ROLE)),
  PropTypes.oneOf(Object.values(ROLE).map(String)),
])

export const PROP_TYPE = {
  ROLE_ID,
  ROLE: PropTypes.shape({
    id: ROLE_ID,
    name: PropTypes.string.isRequired,
  }),
  ERROR: PropTypes.oneOfType([PropTypes.string, PropTypes.exact(null)]),
  COMMENT: PropTypes.shape({
    id: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    publishedAt: PropTypes.string.isRequired,
  }),
  POST: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    publishedAt: PropTypes.string.isRequired,
  }),
}
