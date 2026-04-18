import React from 'react'

function ErrorBoundary() {
    const {data,status,statusText}=useRouteError()
  return (
    <div>
      <p>data</p>
        <p>{status}</p>
        <p>{statusText}</p>
    </div>
  )
}

export default ErrorBoundary
