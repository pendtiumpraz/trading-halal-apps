import { NextResponse } from 'next/server'

// Mock user database (in real app, this would be a proper database)
const users = [
  {
    id: 1,
    email: 'user@tradinghalal.com',
    password: 'password123', // In real app, this would be hashed
    name: 'Ahmad Investor',
    role: 'user',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    email: 'admin@tradinghalal.com',
    password: 'admin123', // In real app, this would be hashed
    name: 'Admin Syariah',
    role: 'admin',
    createdAt: new Date().toISOString()
  }
]

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { action, email, password, name } = body

    if (action === 'login') {
      // Find user by email
      const user = users.find(u => u.email === email)
      
      if (!user) {
        return NextResponse.json(
          { success: false, error: 'User not found' },
          { status: 404 }
        )
      }

      // Check password (in real app, use proper password comparison)
      if (user.password !== password) {
        return NextResponse.json(
          { success: false, error: 'Invalid password' },
          { status: 401 }
        )
      }

      // Return user data without password
      const { password: _, ...userWithoutPassword } = user

      return NextResponse.json({
        success: true,
        data: {
          user: userWithoutPassword,
          token: 'mock-jwt-token-' + Date.now(), // In real app, use proper JWT
          expiresIn: '24h'
        },
        message: 'Login successful'
      })
    }

    if (action === 'register') {
      // Check if user already exists
      const existingUser = users.find(u => u.email === email)
      
      if (existingUser) {
        return NextResponse.json(
          { success: false, error: 'User already exists' },
          { status: 409 }
        )
      }

      // Create new user (in real app, hash the password)
      const newUser = {
        id: users.length + 1,
        email,
        password, // In real app, this would be hashed
        name: name || email.split('@')[0],
        role: 'user',
        createdAt: new Date().toISOString()
      }

      users.push(newUser)

      // Return user data without password
      const { password: _, ...userWithoutPassword } = newUser

      return NextResponse.json({
        success: true,
        data: {
          user: userWithoutPassword,
          token: 'mock-jwt-token-' + Date.now(), // In real app, use proper JWT
          expiresIn: '24h'
        },
        message: 'Registration successful'
      })
    }

    if (action === 'logout') {
      // In real app, you might invalidate the token here
      return NextResponse.json({
        success: true,
        message: 'Logout successful'
      })
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Authentication failed' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get('token')

    // In real app, verify the JWT token
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'No token provided' },
        { status: 401 }
      )
    }

    // Mock token verification (in real app, use proper JWT verification)
    if (token.startsWith('mock-jwt-token-')) {
      const user = users[0] // Return first user for demo
      
      const { password: _, ...userWithoutPassword } = user

      return NextResponse.json({
        success: true,
        data: {
          user: userWithoutPassword,
          valid: true
        }
      })
    }

    return NextResponse.json(
      { success: false, error: 'Invalid token' },
      { status: 401 }
    )

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Token verification failed' },
      { status: 500 }
    )
  }
}