import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { PostContent, Comments } from './components'
import { useParams } from 'react-router-dom'
import { useServerRequest } from '../../components/hooks'
import styled from 'styled-components'
import { loadPostAsync } from '../../action/load-post-async'
import { selectPost } from '../../selectors'

const PostContainer = ({ className }) => {
  const dispatch = useDispatch()
  const params = useParams()
  const requestServer = useServerRequest()
  const post = useSelector(selectPost)

  useEffect(() => {
    dispatch(loadPostAsync(requestServer, params.id))
  }, [dispatch, requestServer, params.id])

  return (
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
