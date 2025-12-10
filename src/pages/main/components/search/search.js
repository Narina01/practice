import styled from 'styled-components'
import { Icon, Input } from '../../../../components'

const SearchContainer = ({ className, searchFhrase, onChange }) => {
  return (
    <div className={className}>
      <Input
        value={searchFhrase}
        placeholder="Поиск по заголовкам..."
        onChange={onChange}
      />
      <Icon inactive={true} id="fa-search" size="21px" />
    </div>
  )
}

export const Search = styled(SearchContainer)`
  display: flex;
  position: relative;
  margin: 0 auto 30px;
  width: 340px;
  height: 40px;

  & > input {
    padding: 10px 32px 10px 10px;
  }

  & > div {
    position: absolute;
    right: 9px;
    top: 3px;
  }
`
