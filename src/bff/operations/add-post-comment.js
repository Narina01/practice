import { addComment, getPost } from '../api'
import { ROLE } from '../constans'
import { sessions } from '../sessions'
import { getPostCommentWithAuthor } from '../utils'

export const addPostComment = async (hash, postId, userId, content) => {
  const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR, ROLE.READER]
  const access = await sessions.access(hash, accessRoles)

  if (!access) {
    return {
      error: 'Доступ запрещен',
      res: null,
    }
  }

  await addComment(postId, userId, content)

  const post = await getPost(postId)

  const commentsWithAuthor = await getPostCommentWithAuthor(postId)

  return {
    error: null,
    res: {
      ...post,
      comments: commentsWithAuthor,
    },
  }
}
