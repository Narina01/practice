import { useDispatch, useSelector } from 'react-redux'
import PropTypes from 'prop-types'
import { useNavigate } from 'react-router-dom'
import { openModal, removePostAsync, CLOSE_MODAL } from '../../../../action'
import { Icon } from '../../../../components'
import styled from 'styled-components'
import { useServerRequest } from '../../../../components/hooks'
import { checkAccess } from '../../../../bff/utils'
import { ROLE } from '../../../../constans'
import { selectUserRole } from '../../../../selectors'

const SpecialPanelContainer = ({ className, id, publishedAt, editButton }) => {
  const dispatch = useDispatch()
  const requestServer = useServerRequest()
  const navigate = useNavigate()
  const userRole = useSelector(selectUserRole)

  const onPostRemove = id => {
    dispatch(
      openModal({
        text: 'Удалить статью?',
        onConfirm: () => {
          dispatch(removePostAsync(requestServer, id)).then(() => {
            navigate('/')
          })
          dispatch(CLOSE_MODAL)
        },
        onCancel: () => dispatch(CLOSE_MODAL),
      }),
    )
  }

  const isAdmin = checkAccess([ROLE.ADMIN], userRole)

  return (
    <div className={className}>
      <div className="published_at">
        {publishedAt && (
          <Icon inactive={true} id="fa-calendar-o" margin="0 7px 0 0" size="18px" />
        )}
        {publishedAt}
      </div>
      {isAdmin && (
        <div className="buttons">
          {editButton}
          {publishedAt && (
            <Icon
              id="fa-trash-o"
              size="21px"
              margin="0 0 0 7px"
              onClick={() => onPostRemove(id)}
            />
          )}
        </div>
      )}
    </div>
  )
}

export const SpecialPanel = styled(SpecialPanelContainer)`
  display: flex;
  justify-content: space-between;
  margin: ${({ margin }) => margin};

  & .published_at {
    display: flex;
    font-size: 18px;
  }

  & .buttons {
    display: flex;
  }
  & i {
    position: relative;
    top: -1px;
  }
`
SpecialPanel.propTypes = {
  id: PropTypes.string.isRequired,
  publishedAt: PropTypes.string.isRequired,
  editButton: PropTypes.node.isRequired,
}
