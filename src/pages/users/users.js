import { H2 } from '../../components'
import { UserRow } from './components/user-row/user-row'
import { Content } from '../../components'
import { TableRow } from './components/table-row/table-row'
import { useServerRequest } from '../../components/hooks'
import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { ROLE } from '../../constans'

const UsersContainer = ({ className }) => {
  const [users, setUsers] = useState([])
  const [roles, setRoles] = useState([])
  const [errorMessage, setErrorMessage] = useState(null)
  const [shouldUpdateUserList, setShouldUpdateUserList] = useState(false)

  const requestServer = useServerRequest()

  useEffect(() => {
    Promise.all([requestServer('fetchUsers'), requestServer('fetchRoles')]).then(
      ([usersRes, rolesRes]) => {
        if (usersRes.error) {
          setErrorMessage(usersRes.error)
          return
        }
        if (rolesRes.error) {
          setErrorMessage(rolesRes.error)
          return
        }

        setUsers(usersRes.res || usersRes)
        setRoles(rolesRes.res || rolesRes)
      },
    )
  }, [requestServer, shouldUpdateUserList])

  const onUserRemove = userId => {
    requestServer('removeUser', userId).then(() => {
      setShouldUpdateUserList(!shouldUpdateUserList)
    })
  }

  return (
    <div className={className}>
      <Content error={errorMessage}>
        <H2>Пользователи</H2>
        <div>
          <TableRow>
            <div className="login-column">Логин</div>
            <div className="registered-at-column">Дата регистрации</div>
            <div className="role-column">Роль</div>
          </TableRow>
          {users.map(({ id, login, registeredAt, roleId }) => (
            <UserRow
              key={id}
              id={id}
              login={login}
              registeredAt={registeredAt}
              roleId={roleId}
              roles={roles.filter(({ id: roleId }) => roleId !== ROLE.GUEST)}
              onUserRemove={() => onUserRemove(id)}
            />
          ))}
        </div>
      </Content>
    </div>
  )
}

export const Users = styled(UsersContainer)`
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  align-items: center;
  width: 570px;
  font-size: 18px;
`
