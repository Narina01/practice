import { useEffect, useState } from 'react'
import { useDispatch, useStore, useSelector } from 'react-redux'
import { Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { server } from '../bff'
import { Input, Button, H2 } from '../components'
import styled from 'styled-components'
import { setUser } from '../action'
import { selectUserRole } from '../selectors'
import { ROLE } from '../constans'

const authFormSchema = yup.object().shape({
  login: yup
    .string()
    .required('Заполните логин')
    .matches(/\w+$/, 'Неверный заполнен логин. Только буквы и цифры')
    .min(3, 'Неверно заполнен логин. Не менее трех символов')
    .max(15, 'Неверный заполнен логин. Не более 15 символов'),
  password: yup
    .string()
    .required('Заполните пароль')
    .matches(/^[\w#%]+$/, 'Неверно заполнен пароль. Допускаютя буквы, цифры и знаки № %')
    .min(6, 'Неверный пароль. Не менее 6 символов')
    .max(20, 'Неверный пароль. Не более 20 символов'),
})

const StyledLink = styled(Link)`
  text-align: center;
  text-decoration: underline;
  margin: 20px 0;
  font-size: 18px;
`

const ErrorMessage = styled.div`
  background-color: #fcadad;
  font-size: 18px;
  margin: 10px 0 0;
  padding: 10px;
`

const AuthorizationContainer = ({ className }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      login: '',
      password: '',
    },
    resolver: yupResolver(authFormSchema),
  })

  const dispatch = useDispatch()

  const [serverError, setServerError] = useState(null)

  const store = useStore()
  const roleId = useSelector(selectUserRole)

  useEffect(() => {
    let currentWasLogout = store.getState().app.wasLogout

    return store.subscribe(() => {
      let previousWasLogout = currentWasLogout
      currentWasLogout = store.getState().app.wasLogout

      if (currentWasLogout !== previousWasLogout) {
        reset()
      }
    })
  }, [reset, store])

  const onSubmit = ({ login, password }) => {
    server.authorize(login, password).then(({ error, res }) => {
      if (error) {
        setServerError(`Ошибка запроса, ${error}`)
        return
      }
      dispatch(setUser(res))
    })
  }

  const formError = errors?.login?.message || errors?.password?.message
  const errorMessage = formError || serverError

  if (roleId !== ROLE.GUEST) {
    return <Navigate to="/" />
  }

  return (
    <div className={className}>
      <H2>Авторизация</H2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          type="text"
          placeholder="Введите логин..."
          {...register('login', {
            onChange: () => setServerError(null),
          })}
        />
        <Input
          type="password"
          placeholder="Введите пароль..."
          {...register('password', {
            onChange: () => setServerError(null),
          })}
        />
        <Button type="submit" disabled={!!formError}>
          Войти
        </Button>
        {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
        <StyledLink to="/register">Регистрация</StyledLink>
      </form>
    </div>
  )
}

export const Authorization = styled(AuthorizationContainer)`
  display: flex;
  align-items: center;
  flex-direction: column;

  & > form {
    display: flex;
    flex-direction: column;
    width: 260px;
  }
`
