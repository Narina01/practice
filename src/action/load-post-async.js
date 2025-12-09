import { setPostData } from './set-post-data'

export const loadPostAsync = (requestServer, postId) => dispatch => {
 return requestServer('fetchPost', postId).then(postData => {
    if (postData) {
      dispatch(setPostData(postData.res))
    }
    return postData
  })
}
