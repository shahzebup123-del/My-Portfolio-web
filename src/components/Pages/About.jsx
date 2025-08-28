import React from 'react'

const About = () => {
    return (
        <div id='about' className="w-full min-h-screen flex items-center justify-center bg-black px-4 py-10">
            <div className="flex flex-col items-center gap-12 w-full max-w-5xl  md:p-10 rounded-lg">

                {/* Heading */}
                <h1 className="text-sky-500 font-semibold text-2xl md:text-3xl">About Me</h1>

                {/* About text */}
                <p className="px-4 md:px-10 py-4 text-gray-400 text-center text-sm sm:text-base md:text-lg">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque numquam earum voluptatibus.
                    Quos est debitis sunt delectus, nam odit ut necessitatibus blanditiis nulla aspernatur dolores
                    asperiores aut dignissimos, maiores numquam?
                </p>

                {/* Skills Section */}
                <div className="flex flex-col md:flex-row gap-20 w-full justify-center text-center">
                    <div>
                        <h1 className="text-gray-100 font-semibold text-2xl mb-3">Frontend</h1>
                        <div className="flex flex-wrap justify-center gap-3">
                            <button className="border rounded-xl text-sky-500 px-4 py-2 hover:bg-gray-700">JavaScript</button>
                            <button className="border rounded-xl text-sky-500 px-4 py-2 hover:bg-gray-700">React</button>
                            <button className="border rounded-xl text-sky-500 px-4 py-2 hover:bg-gray-700">TailwindCSS</button>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-gray-100 font-semibold text-2xl mb-3">Backend</h1>
                        <div className="flex flex-wrap justify-center gap-3">
                            <button className="border rounded-xl text-sky-500 px-4 py-2 hover:bg-gray-700">Python</button>
                            <button className="border rounded-xl text-sky-500 px-4 py-2 hover:bg-gray-700">Django</button>
                            <button className="border rounded-xl text-sky-500 px-4 py-2 hover:bg-gray-700">Node.js</button>
                        </div>
                    </div>
                </div>

                {/* Education & Work Experience */}
                <div className="flex flex-col md:flex-row gap-12 w-full text-center md:text-left">
                    <div className="flex-1">
                        <h1 className="text-gray-100 font-semibold text-2xl mb-3">Education</h1>
                        <ul className="text-gray-400 space-y-2">
                            <li className="font-medium">B.Tech in Computer Science & Engineering</li>
                            <p>Gurugram University - Mewat Engineering College (2021-2025)</p>
                        </ul>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-gray-100 font-semibold text-2xl mb-3">Work Experience</h1>
                        <ul className="text-gray-400 space-y-3">
                            <li>
                                <span className="font-medium">Web Developer at Expansecosmos Startups (2023-present)</span>
                                <p>Developed & maintained websites and dynamically updated web applications.</p>
                            </li>
                            <li>
                                <span className="font-medium">Intern at Croma Campus Institute, Noida</span>
                                <p>Assisted in building frontend components and integrating REST APIs.</p>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About
