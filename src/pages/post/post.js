import { useEffect, useLayoutEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PostContent, Comments, PostForm } from './components'
import { Error, PrivateContent } from '../../components'
import { useMatch, useParams } from 'react-router-dom'
import { useServerRequest } from '../../components/hooks'
import { RESET_POST_DATA } from '../../action'
import styled from 'styled-components'
import { loadPostAsync } from '../../action/load-post-async'
import { selectPost } from '../../selectors'
import { ROLE } from '../../constans'

const PostContainer = ({ className }) => {
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const dispatch = useDispatch()
  const params = useParams()
  const isCreating = !!useMatch('/post')
  const isEditing = !!useMatch('/post/:id/edit')
  const requestServer = useServerRequest()
  const post = useSelector(selectPost)


  useLayoutEffect(() => {
    dispatch(RESET_POST_DATA)
  }, [dispatch, isCreating, isEditing])

  useEffect(() => {
    if (isCreating) {
      setIsLoading(false)
      return
    }

    dispatch(loadPostAsync(requestServer, params.id, setError, setIsLoading)).then(
      postData => {
        setError(postData.error)
        setIsLoading(false)
      },
    )
  }, [dispatch, requestServer, params.id, isCreating])

  if (isLoading) {
    return null
  }



  return error ? (
    <Error error={error} />
  ) : isCreating || isEditing ? (
    <PrivateContent access={[ROLE.ADMIN]} serverError={error}>
      <div className={className}>
        <PostForm post={post} />
      </div>
    </PrivateContent>
  ) : (
    <div className={className}>
      <PostContent post={post} />
      <Comments comments={post.comments} postId={post.id} />
    </div>
  )
}

export const Post = styled(PostContainer)`
  margin: 10px 0;
  padding: 20px 80px 0;
`
