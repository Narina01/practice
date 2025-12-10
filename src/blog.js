import { Route, Routes } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Error, Header, Footer } from './components'
import { Authorization, Main, Registration, Users } from './pages'
import { setUser } from './action'
import { Post } from './pages/post/post'
import { ERROR } from './bff/constans'
import styled from 'styled-components'
import { Modal } from './components/modal/modal'

const AppColumn = styled.div`
  display: flex;
  flex-direction: column;
  width: 1000px;
  min-height: 100%;
  margin: 0 auto;
  background-color: #fff;
  padding-top: 160px;
`

const Page = styled.div`
  padding: 0 40px 40px 40px;
  flex-grow: 1;
`

export const Blog = () => {
  const dispatch = useDispatch()

  useLayoutEffect(() => {
    const currentUserDataJSON = sessionStorage.getItem('userData')

    if (!currentUserDataJSON) {
      return
    }

    const currentUserData = JSON.parse(currentUserDataJSON)

    dispatch(
      setUser({
        ...currentUserData,
        roleId: Number(currentUserData.roleId),
      }),
    )
  }, [dispatch])

  return (
    <AppColumn>
      <Header />
      <Page>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/login" element={<Authorization />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/users" element={<Users />} />
          <Route path="/post" element={<Post />} />
          <Route path="/post/:id" element={<Post />} />
          <Route path="/post/:id/edit" element={<Post />} />
          <Route path="*" element={<Error error={ERROR.PAGE_NOT_EXIST} />} />
        </Routes>
      </Page>
      <Footer />
      <Modal />
    </AppColumn>
  )
}
