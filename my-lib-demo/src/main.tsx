import './style.css'

import React from 'react'
import ReactDOM from 'react-dom/client'

import {Button} from 'my-lib';

ReactDOM.createRoot(document.querySelector<HTMLDivElement>('#app')!).render(
    <React.StrictMode>
        <Button label="Hello World" onClick={() => console.log('clicked')}/>
    </React.StrictMode>,
);

