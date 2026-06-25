import React from 'react'
import Sidebar from '../component/Sidebar'
import About from "./app/component/About";
import Capabilities from "./app/component/Capabilities";
import Project from "./app/component/Project";
import Experience from "./app/component/Experience";
import contact from "./app/component/contact";

const home = () => {
  return (
    <div>
        <Sidebar />
        <About />
        <Capabilities />
        <Project />
        <Experience />
        <contact />
    </div>
  )
}

export default home