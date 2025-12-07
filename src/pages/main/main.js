import { useMemo, useEffect, useState } from 'react'
import { useServerRequest } from '../../components/hooks'
import { Pagination, PostCard, Search } from './components'
import { getLastPageFromLinks } from '../../bff/utils'
import { PAGINATION_LIMIT } from '../../bff/constans'
import styled from 'styled-components'
import { debounce } from '../../bff/utils/debounce'

const MainContainer = ({ className }) => {
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [shouldSearch, setShouldSearch] = useState(false)
  const [searchPhrase, setSearchPhrase] = useState('')
  const [lastPage, setLastPage] = useState(1)
  const requestServer = useServerRequest()

  useEffect(() => {
    requestServer('fetchPosts', searchPhrase, page, PAGINATION_LIMIT).then(
      ({ res: { posts, links } }) => {
        setPosts(posts)
        setLastPage(getLastPageFromLinks(links))
      },
    )
  }, [requestServer, page, shouldSearch])

  const startDelayedSearch = useMemo(() => debounce(setShouldSearch, 2000), [])

  const onSearch = ({ target }) => {
    setSearchPhrase(target.value)
    startDelayedSearch(!shouldSearch)
  }

  return (
    <div className={className}>
      <div className="post-and-search">
        <Search searchPhrase={searchPhrase} onChange={onSearch} />
        {posts.length ? (
          <div className="post-list">
            {posts.map(({ id, title, imageUrl, publishedAt, commentsCount }) => (
              <PostCard
                key={id}
                id={id}
                title={title}
                imageUrl={imageUrl}
                publishedAt={publishedAt}
                commentsCount={commentsCount}
              />
            ))}
          </div>
        ) : (
          <div className="no-posts-found">Статьи не найдены</div>
        )}
      </div>

      {lastPage > 1 && posts.length > 0 && (
        <Pagination page={page} lastPage={lastPage} setPage={setPage} />
      )}
    </div>
  )
}

export const Main = styled(MainContainer)`
  display: flex;
  flex-direction: column;
  flex-grow: 1;

  & .post-and-search {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  & .post-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 40px;

  }

  & .no-posts-found {
    text-align: center;
    font-size: 18px;
    margin-top: 40px;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`
