import { transformPost } from '../transformers'

export const getPosts = (searchFhrase, page, limit) =>
  fetch(
    `http://localhost:3005/posts?title_like=${searchFhrase}&_page=${page}&_limit=${limit}`,
  )
    .then(loadedPosts =>
      Promise.all([loadedPosts.json(), Promise.resolve(loadedPosts.headers.get('Link'))]),
    )
    .then(([loadedPosts, links]) => ({
      posts: loadedPosts && loadedPosts.map(transformPost),
      links,
    }))
