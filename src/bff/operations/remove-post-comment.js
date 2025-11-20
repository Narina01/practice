import { getPost, getComments, deleteComment } from '../api'
import { ROLE } from '../constans'
import { sessions } from '../sessions'

export const removePostComment = async (hash, id, postId) => {
  const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR]
  const access = await sessions.access(hash, accessRoles)

  if (!access) {
    return {
      error: 'Доступ запрещен',
      res: null,
    }
  }

  await deleteComment(id)

  const post = await getPost(postId)

  const comments = await getComments(postId)

  return {
    error: null,
    res: {
      ...post,
      comments,
    },
  }
}
