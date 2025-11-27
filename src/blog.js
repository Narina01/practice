import { Route, Routes } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Header, Footer } from './components'
import { Authorization, Registration, Users } from './pages'
import { setUser } from './action'
import { Post } from './pages/post/post'
import styled from 'styled-components'
import { Modal } from './components/modal/modal'

const AppColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 1000px;
  min-height: 100%;
  margin: 0 auto;
  background-color: #fff;
  padding-top: 160px;
`

const Page = styled.div`
  padding: 0 40px;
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
          <Route path="/" element={<div>Главная страница</div>} />
          <Route path="/login" element={<Authorization />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/users" element={<Users />} />
          <Route path="/post" element={<div>Новая статья</div>} />
          <Route path="/post/:id" element={<Post />} />
          <Route path="/post/:id/edit" element={<Post />} />
          <Route path="*" element={<div>Ошибка</div>} />
        </Routes>
      </Page>
      <Footer />
      <Modal />
    </AppColumn>
  )
}

