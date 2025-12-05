import { useEffect, useLayoutEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PostContent, Comments, PostForm } from './components'
import { useMatch, useParams } from 'react-router-dom'
import { useServerRequest } from '../../components/hooks'
import { RESET_POST_DATA } from '../../action'
import styled from 'styled-components'
import { loadPostAsync } from '../../action/load-post-async'
import { selectPost } from '../../selectors'

const PostContainer = ({ className }) => {
  const dispatch = useDispatch()
  const params = useParams()
  const isCreating = useMatch('/post')
  const isEditing = useMatch('/post/:id/edit')
  const requestServer = useServerRequest()
  const post = useSelector(selectPost)



  useLayoutEffect(() => {

    dispatch(RESET_POST_DATA)
  }, [dispatch, isCreating, isEditing])




  useEffect(() => {
    if (isCreating) {
      return
    }
    dispatch(loadPostAsync(requestServer, params.id))
  }, [dispatch, requestServer, params.id, isCreating])

  return (
    <div className={className}>
      {isCreating || isEditing ? (
        <PostForm post={post} />
      ) : (
        <>
          <PostContent post={post} />
          <Comments comments={post.comments} postId={post.id} />
        </>
      )}
    </div>
  )
}

export const Post = styled(PostContainer)`
  margin: 10px 0;
  padding: 20px 80px 0;
`
