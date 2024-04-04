import React from 'react'
import { Spinner } from './spinner'

const SuspenseFallback = (message:string) => {
  return (
    <Spinner>{message}</Spinner>
  )
}

export default SuspenseFallback