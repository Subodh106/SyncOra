import { AuthPanel } from '@/domains/identity/presentation/components/auth-panel'
import React from 'react'

const page = () => {
  return (
    <div className='flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12'>
        <AuthPanel/>
    </div>
  )
}

export default page