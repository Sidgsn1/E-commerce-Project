import React from 'react'
import ReactDOM from 'react-dom/client'
import Registration from './components/Registration'

const AppLayout=()=>{

    return(
        <>
            <Registration />
        </>
    )
}

const root=ReactDOM.createRoot(document.querySelector("#root"));
root.render(<AppLayout />);