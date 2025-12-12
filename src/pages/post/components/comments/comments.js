import { useState } from 'react'
import PropTypes from 'prop-types'
import { useDispatch, useSelector } from 'react-redux'
import { Comment } from './components'
import { useServerRequest } from '../../../../components/hooks'
import { selectUserId, selectUserRole } from '../../../../selectors'
import { addCommentAsync } from '../../../../action'
import styled from 'styled-components'
import { Icon } from '../../../../components'
import { ROLE } from '../../../../constans'
import { PROP_TYPE } from '../../../../bff/constans'

const CommentsContainer = ({ className, comments, postId }) => {
  const [newComment, setNewComment] = useState('')
  const userId = useSelector(selectUserId)
  const dispatch = useDispatch()
  const requestServer = useServerRequest()
  const userRole = useSelector(selectUserRole)

  const onNewCommentAdd = (postId, userId, content) => {
    dispatch(addCommentAsync(requestServer, postId, userId, content))
    setNewComment('')
  }

  const isGuest = userRole === ROLE.GUEST

  return (
    <div className={className}>
      {!isGuest && (
        <div className="new-comment">
          <textarea
            name="comment"
            value={newComment}
            placeholder="Комментарий..."
            onChange={({ target }) => {
              setNewComment(target.value)
            }}
          ></textarea>
          <Icon
            id="fa-paper-plane-o"
            margin="0 0 0 10px"
            size="18px"
            onClick={() => onNewCommentAdd(postId, userId, newComment)}
          />
        </div>
      )}
      <div className="comments">
        {comments.map(({ id, author, content, publishedAt }) => (
          <Comment
            key={id}
            id={id}
            postId={postId}
            author={author}
            content={content}
            publishedAt={publishedAt}
          />
        ))}
      </div>
    </div>
  )
}

export const Comments = styled(CommentsContainer)`
  margin: 0 auto;
  width: 580px;

  & .new-comment {
    display: flex;
    width: 100%;
    margin: 20px 0 0;
  }

  & .new-comment textarea {
    resize: none;
    width: 550px;
    height: 120px;
    font-size: 18px;
  }
`
Comments.propTypes = {
  comments: PropTypes.arrayOf(PROP_TYPE.COMMENT).isRequired,
  postId: PropTypes.string.isRequired,
}
