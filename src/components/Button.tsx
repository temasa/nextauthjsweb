'use client'

import React from "react";

interface ButtonProps extends React.PropsWithChildren {
  action: () => void;
}

function Button({ action, children }: ButtonProps) {
  return <a 
    href="/dashboard" 
    // onClick={async () => {
    //   await action()
    //   return false
    // }}
    onClick={ async (e) => {
      e.preventDefault()
      await action()
      // return false
    }}
  >
    {children}
  </a>;
}

export default Button;
