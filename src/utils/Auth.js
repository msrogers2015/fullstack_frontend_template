import { jwtDecode } from "jwt-decode";

/**
 * Checks the expiration time of the jwt token on the frontend.
 * @returns {boolean}
 */
export function validateToken() {
  const token = localStorage.getItem(process.env.REACT_APP_TOKEN)
  if (!token) return false
  try {
    const decodedToken = jwtDecode(token)
    return decodedToken.exp > Date.now() / 1000
  } catch {
    return false
  }
}

/**
 * Decodes token containing user data and returns as an object to prevent information
 * from being easily visible with inspect tools.
 * @returns {object}
 */
export function getUserData() {
  if (!validateToken()) {
    clearUserData()
    return null
  }
  try {
    const token = localStorage.getItem(process.env.REACT_APP_TOKEN)
    return jwtDecode(token)
  } catch {
    clearUserData()
    return null
  }
}


/**
 * Removes token from localStorage.
 */
export function clearUserData() {
  localStorage.removeItem(process.env.REACT_APP_TOKEN)
}