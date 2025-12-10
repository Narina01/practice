import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { server } from '../bff'
import { AuthFormError, Input, Button, H2 } from '../components'
import { useResetForm } from '../components/hooks'
import { setUser } from '../action'
import { selectUserRole } from '../selectors'
import { ROLE } from '../constans'
import styled from 'styled-components'

const regFormSchema = yup.object().shape({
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
  passcheck: yup
    .string()
    .required('Заполните повтор пароля')
    .oneOf([yup.ref('password'), null], 'Пароли не совпадают!'),
})

const RegistrationContainer = ({ className }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      login: '',
      password: '',
      passcheck: '',
    },
    resolver: yupResolver(regFormSchema),
  })

  const dispatch = useDispatch()

  const [serverError, setServerError] = useState(null)

  const roleId = useSelector(selectUserRole)

  useResetForm(reset)
  const onSubmit = ({ login, password }) => {
    server.register(login, password).then(({ error, res }) => {
      if (error) {
        setServerError(`Ошибка запроса, ${error}`)
        return
      }

      dispatch(setUser(res.user))

      sessionStorage.setItem(
        'userData',
        JSON.stringify({
          session: res.user.session,
          login: res.user.login,
          roleId: res.user.roleId,
          id: res.user.id,
        }),
      )
    })
  }

  const formError = errors?.login?.message || errors?.passcheck?.message
  const errorMessage = formError || serverError

  if (roleId !== ROLE.GUEST) {
    return <Navigate to="/" />
  }

  return (
    <div className={className}>
      <H2>Регистрация</H2>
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
        <Input
          type="password"
          placeholder="Повторите пароль..."
          {...register('passcheck', {
            onChange: () => setServerError(null),
          })}
        />
        <Button type="submit" disabled={!!formError}>
          Зарегистрироваться
        </Button>
        {errorMessage && <AuthFormError>{errorMessage}</AuthFormError>}
      </form>
    </div>
  )
}

export const Registration = styled(RegistrationContainer)`
  display: flex;
  align-items: center;
  flex-direction: column;

  & > form {
    display: flex;
    flex-direction: column;
    width: 260px;
  }
`
