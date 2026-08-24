import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'

import './App.css'

const initialColorList = [
  '#b91c1c',
  '#14b8a6',
  '#f97316',
  '#10b981',
  '#f59e0b',
  '#7683cb',
  '#b6c3ca',
  '#94a3b8',
  '#0b69ff',
  '#454f84',
  '#454f84',
]

const App = () => {
  const [website, updateWebsite] = useState('')
  const [username, updateUsername] = useState('')
  const [password, updatePassword] = useState('')
  const [listsOfPasswords, updateList] = useState([])
  const [showPasswords, updateShowPasswords] = useState(false)
  const [searchInput, updateSearchInput] = useState('')

  const addNewPassword = event => {
    event.preventDefault()

    const colorIndex = Math.floor(Math.random() * initialColorList.length)

    const newPassword = {
      id: uuidv4(),
      website,
      username,
      password,
      color: initialColorList[colorIndex],
    }

    updateList(prevList => [...prevList, newPassword])

    updateWebsite('')
    updateUsername('')
    updatePassword('')
  }

  const onDelete = id => {
    updateList(prevList =>
      prevList.filter(eachPassword => eachPassword.id !== id),
    )
  }

  const onClickShowPasswords = event => {
    updateShowPasswords(event.target.checked)
  }

  const changeWebsite = event => {
    updateWebsite(event.target.value)
  }

  const changeUsername = event => {
    updateUsername(event.target.value)
  }

  const changePassword = event => {
    updatePassword(event.target.value)
  }

  const onChangeSearchInput = event => {
    updateSearchInput(event.target.value)
  }

  const filteredPasswords = listsOfPasswords.filter(eachPassword =>
    eachPassword.website.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="main-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
        alt="app logo"
        className="logo"
      />
      <div className="input-container">
        <form className="inputCont" onSubmit={addNewPassword}>
          <h1 className="newPasswordHeading">Add New Password</h1>
          <div className="inputField">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
              alt="website"
              className="icons"
            />
            <input
              type="text"
              className="input"
              placeholder="Enter Website"
              value={website}
              onChange={changeWebsite}
            />
          </div>
          <div className="inputField">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
              alt="username"
              className="icons"
            />
            <input
              type="text"
              className="input"
              placeholder="Enter Username"
              value={username}
              onChange={changeUsername}
            />
          </div>
          <div className="inputField">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
              alt="password"
              className="icons"
            />
            <input
              type="password"
              className="input"
              placeholder="Enter Password"
              value={password}
              onChange={changePassword}
            />
          </div>
          <button type="submit" className="button">
            Add
          </button>
        </form>
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
          className="password-manager-pic"
          alt="password manager"
        />
      </div>
      <div className="password-container">
        <div className="passwordManagerHeader">
          <div className="number-of-passwords-container">
            <h1 className="passwordHeading">Your Passwords </h1>
            <p className="number">{listsOfPasswords.length}</p>
          </div>
          <div className="passwordManagerSearchContainer">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
              alt="search"
              className="searchLogo"
            />
            <input
              type="search"
              className="password-input"
              value={searchInput}
              onChange={onChangeSearchInput}
            />
          </div>
        </div>
        <hr className="horizontal-line" />
        <div className="passwordManagerContainer">
          <div className="checkboxInput">
            <input
              type="checkbox"
              id="check"
              className="checkbox-input"
              onChange={onClickShowPasswords}
            />
            <label htmlFor="check" className="label-input">
              Show Passwords
            </label>
          </div>
          <div className="list-of-passwords-container">
            {filteredPasswords.length === 0 ? (
              <div className="no-password-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                  alt="no passwords"
                  className="no-password-image"
                />
                <p className="no-password-para">No Passwords</p>
              </div>
            ) : (
              <ul>
                {filteredPasswords.map(eachPassword => {
                  return (
                    <li className="list-items" key={eachPassword.id}>
                      <p
                        className="initials"
                        style={{backgroundColor: eachPassword.color}}
                      >
                        {eachPassword.username.slice(0, 1).toUpperCase()}
                      </p>
                      <div className="password-content-container">
                        <p className="password-contents">
                          {eachPassword.website}
                        </p>
                        <p className="password-contents">
                          {eachPassword.username}
                        </p>
                        {showPasswords ? (
                          <p className="password-contents">
                            {eachPassword.password}
                          </p>
                        ) : (
                          <img
                            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                            alt="stars"
                            className="stars"
                          />
                        )}
                      </div>
                      <button
                        data-testid="delete"
                        type="button"
                        className="delete-button"
                        onClick={() => onDelete(eachPassword.id)}
                      >
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                          className="delete-icon"
                          alt="delete"
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
