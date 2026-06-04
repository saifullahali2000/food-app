const SIGNIN_URL =
  'https://csyibgv5y0.execute-api.eu-north-1.amazonaws.com/api/auth/signin'

  
export async function signIn({ email, password }) {
  const res = await fetch(SIGNIN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  

  let data = {}
  try {
    data = await res.json()
    console.log(data.message)
  } catch {
    /* ignore */
  }

  const token = data?.data?.token
  return {
    ok: !!token,
    token,
    message: data?.message,
  }
}
