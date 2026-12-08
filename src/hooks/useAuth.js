import { useEffect, useState } from 'react'

const USERS_KEY = 'mrityunjay-users'
const LOGIN_KEY = 'isLoggedIn'
const ACTIVE_USER_KEY = 'mrityunjay-active-user'

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem(LOGIN_KEY) === 'true')
  const [activeUser, setActiveUser] = useState(
    () => JSON.parse(localStorage.getItem(ACTIVE_USER_KEY) || 'null'),
  )

  useEffect(() => {
    localStorage.setItem(LOGIN_KEY, String(isLoggedIn))

    if (isLoggedIn && activeUser) {
      localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(activeUser))
      return
    }

    localStorage.removeItem(ACTIVE_USER_KEY)
  }, [activeUser, isLoggedIn])

  const signup = ({ name, email, password }) => {
    const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const userRecord = {
      id: crypto.randomUUID(),
      name: name || email.split('@')[0],
      email,
      password,
      joinedAt: new Date().toISOString(),
    }

    localStorage.setItem(USERS_KEY, JSON.stringify([...existingUsers, userRecord]))
    setActiveUser({ name: userRecord.name, email: userRecord.email })
    setIsLoggedIn(true)
  }

  const login = ({ email }) => {
    const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const matchedUser = existingUsers.find((user) => user.email === email)
    const fallbackUser = {
      name: email.split('@')[0],
      email,
    }

    setActiveUser(matchedUser ? { name: matchedUser.name, email: matchedUser.email } : fallbackUser)
    setIsLoggedIn(true)
  }

  const logout = () => {
    setIsLoggedIn(false)
    setActiveUser(null)
  }

  return {
    isLoggedIn,
    activeUser,
    signup,
    login,
    logout,
  }
}
