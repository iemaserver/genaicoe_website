import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const page = () => {
  return (
    <div className="pt-20 sm:pt-28 md:pt-36 lg:pt-44 pb-8 md:pb-14 px-4 sm:px-8 md:px-16 lg:px-24 container mx-auto">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-1 sm:mb-8">
        <span className="bg-gradient-to-r from-pink-500 via-purple-400 to-orange-300 bg-clip-text text-transparent font-semibold">
          Media/Publicity
        </span>
        {" "}Subcommittee
      </h1>

      
      <div className="flex flex-col justify-center items-center my-12">
        <h2 className='text-3xl font-bold mb-8'>Faculty Incharges</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">

          <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-96">
            <div>
              <Image src={"/media/md.jpg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-2" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold">Dr. Monalisa Dey</h2>
            <div className="p-2 flex flex-col justify-center items-start text-center gap-1">
              <div className="text-md sm:text-base">
                <b>Asst. Professor, Dept. of CSE & CSE(AI), IEM Kolkata</b>
              </div>
            </div>
            <div className='font-semibold text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/dr-monalisa-dey-9365a5130/">Linkedin</Link></div>
          </div>

          <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-96">
            <div>
              <Image src={"/media/bg.jpg"} alt="Lead 2" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-2" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold">Prof. Bavrabi Ghosh</h2>
            <div className="p-2 flex flex-col justify-center items-start text-center gap-1">
              <div className="text-md sm:text-base">
                <b>Asst. Professor, Dept. of CSE & CSE(AI), IEM Kolkata</b>
              </div>
            </div>
            <div className='font-semibold text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/bavrabi-ghosh-71a402a1/">Linkedin</Link></div>
          </div>

        </div>
      </div>

      
      <div className="flex flex-col justify-center items-center my-12">
        <h2 className='text-3xl font-bold mb-8 mt-4'>Student Team Leads</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">

         
          <div className="group bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] transition-all duration-300">
            <div className="w-full flex justify-center">
              <Image src={"/media/koushor.jpg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-4 transition-all duration-300" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-center">Koushor Roy Choudhury</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">
              A motivated and detail-oriented professional with a passion for innovation and continuous learning. Skilled in problem-solving and committed to delivering high-quality results, I thrive in dynamic environments and aim to contribute meaningfully to organizational success.
            </p>
            <div className='font-semibold text-blue-300'>
              <Link target="_blank" href="https://www.linkedin.com/in/koushor-roy-choudhury-049582282/">Linkedin</Link>
            </div>
          </div>

          
          <div className="group bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] transition-all duration-300">
            <div className="w-full flex justify-center">
              <Image src={"/media/ss.jpg"} alt="Lead 2" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-4 transition-all duration-300" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-center">Syed Sayan</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">
              I'm currently pursuing my B. Tech from IEM in CSE(AI). Truly interested in problem solving (DSA) & competitive coding in C++ and passionate in Web Development along with fluent knowledge in HTML, CSS, JS, Node JS, Express JS, React JS, MongoDB, Next JS. Aiming to become a software engineer along with the knowledge of Artificial Intelligence and Machine Learning.
            </p>
            <div className='font-semibold text-blue-300'>
              <Link target="_blank" href="https://www.linkedin.com/in/syed-sayan-8a1a5228a/">Linkedin</Link>
            </div>
          </div>

         
          <div className="group bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] transition-all duration-300">
            <div className="w-full flex justify-center">
              <Image src={"/media/tania.jpg"} alt="Lead 3" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-4 transition-all duration-300" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-center">Tania Ray</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">
              I'm a CSE AI undergrad passionate about exploring Generative AI. I enjoy creating innovative solutions using cutting-edge technology. With a keen interest in design, management, and AI applications, I aim to blend creativity and intelligence to build impactful, real-world projects that push boundaries.
            </p>
            <div className='font-semibold text-blue-300'>
              <Link target="_blank" href="https://www.linkedin.com/in/tania-ray-84394928a/">Linkedin</Link>
            </div>
          </div>

        </div>
      </div>

     
      <div className="flex flex-col justify-center items-center my-12">
        <h2 className='text-3xl font-bold mb-8 mt-4'>Co-Leaders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">

         
          <div className="group bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] transition-all duration-300">
            <div className="w-full flex justify-center">
              <Image src={"/media/Srijoni.jpeg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-4 transition-all duration-300" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-center">Srijoni Sarkar</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">
              I am a Computer Science Engineering student at the Institute of Engineering & Management, Kolkata, with a strong interest in Generative AI, machine learning, cloud technologies, and real-world AI applications. I actively explore emerging AI tools through hands-on projects, Google Cloud GenAI learning programs, and collaborative innovation initiatives. I am passionate about using Generative AI to create impactful, scalable, and responsible solutions for real-world challenges. Through continuous learning and experimentation, I aim to build intelligent systems that are practical, user-focused, and future-ready. I enjoy working with teams, exploring new ideas, and turning ambitious concepts into meaningful AI-driven solutions.
            </p>
            <div className='font-semibold text-blue-300'>
              <Link target="_blank" href="https://www.linkedin.com/in/srijoni-sarkar-056353319/">Linkedin</Link>
            </div>
          </div>

          
          <div className="group bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] transition-all duration-300">
            <div className="w-full flex justify-center">
              <Image src={"/media/Rikta.jpeg"} alt="Lead 2" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-4 transition-all duration-300" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-center">Rikta Maity</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">
              I’m a CSE student with a strong interest in Artificial Intelligence, Generative AI, and Agentic AI. I enjoy learning new technologies, building projects, and exploring how AI can be used to solve real-world problems. I’m always eager to learn, improve my skills, and create meaningful solutions through technology.
            </p>
            <div className='font-semibold text-blue-300'>
              <Link target="_blank" href="https://www.linkedin.com/in/rikta226/">Linkedin</Link>
            </div>
          </div>

         
          <div className="group bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] transition-all duration-300">
            <div className="w-full flex justify-center">
              <Image src={"/media/sweta.jpeg"} alt="Lead 3" width={300} height={300} className="w-[300px] h-[300px] object-cover rounded-3xl mb-4 transition-all duration-300" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-center">Sweta Mandal</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">
              B.Tech, Com puter Science Engineering — IEM Kolkata. I'm a CSE student with a passion for building intelligent, real-world systems — spanning AI/ML, IoT, and data analysis. I enjoy working on problems that sit at the edge of research and application, where ideas turn into something tangible and useful. Beyond tech, I have a natural inclination toward leadership and creative work — from heading design teams to organizing large-scale academic events. I bring the same attention to detail whether I'm debugging a pipeline or designing a poster. Curious by nature. Driven by impact.
            </p>
            <div className='font-semibold text-blue-300'>
              <Link target="_blank" href="https://www.linkedin.com/in/sweta-mandal-184113313/">Linkedin</Link>
            </div>
          </div>

        </div>
      </div>

     
      <div className="flex flex-col justify-center items-center my-12">
        <h2 className='text-3xl font-bold mb-8 text-center mt-8'>Student Members</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
            <Image src={"/media/krish.jpg"} alt="m4" width={300} height={200} className="w-[300px] h-[280px] object-cover rounded-3xl mb-1" />
            <h2 className="text-xl md:text-2xl font-semibold">Krish Swaika</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">I'm a CSBS undergraduate at IEM Kolkata passionate about Data Structures & Algorithms, software development, and emerging technologies. Skilled in C++, Python, JavaScript, React.js, TypeScript, and Tailwind CSS, I enjoy building impactful web applications and solving challenging problems. Winner of the APPFORGE Hackathon and Contributor at GSSoC 2026, I actively explore AI, open-source development, and innovative software solutions.</p>
            <div className='font-semibold my-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/krish-swaika-796709379/">Linkedin</Link></div>
          </div>

          <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
            <Image src={"/media/teesta.jpeg"} alt="m4" width={300} height={200} className="w-[300px] h-[280px] object-cover rounded-3xl mb-1" />
            <h2 className="text-xl md:text-2xl font-semibold">Teesta Kar</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">I'm a 3rd year CSE student at IEM Kolkata. I built FireFlux—an ML-based fire detection platform that was runner-up at Genspark 1.0 and a finalist at IIT Bombay Techfest 2025 Safetronics. I'm interested in backend systems and building things that scale reliably. My stack includes FastAPI, PostgreSQL, and machine learning for real-time detection.</p>
            <div className='font-semibold my-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/teesta-kar-51800b30a/">Linkedin</Link></div>
          </div>

          <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
            <Image src={"/media/jyoti.jpeg"} alt="m1" width={300} height={200} className="w-[300px] h-[320px] object-cover rounded-3xl mb-1 transition-all duration-300" />
            <h2 className="text-xl md:text-2xl font-semibold">Jyoti Prakash Mondal</h2>
            <p className='text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]'>A CSE student at IEM with a strong interest in backend development, AI, and Data Structures & Algorithms. He has developed real-world applications using Python, FastAPI, PostgreSQL, HTML, CSS, and JavaScript, and is passionate about building practical, technology-driven solutions. He is also a member of the Web Maintenance Team of the GenAI Group at IEM.</p>
            <div className='font-semibold my-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/jyoti-prakash-mondal-a800a1322/">Linkedin</Link></div>
          </div>

          <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
            <Image src={"/media/nh.png"} alt="m4" width={300} height={200} className="w-[300px] h-[280px] object-cover rounded-3xl mb-1" />
            <h2 className="text-xl md:text-2xl font-semibold">Niharika Jha</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">I'm a passionate and dedicated student with a strong interest in learning new technologies and developing practical skills. I enjoy exploring innovative ideas, working on collaborative projects, and continuously improving my problem-solving abilities. Eager to grow both personally and professionally, I am always open to new challenges and opportunities that help me expand my knowledge and make a meaningful impact.</p>
            <div className='font-semibold my-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/niharika-jha-1975a7385/">Linkedin</Link></div>
          </div>

            <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
            <Image src={"/media/sd.png"} alt="m4" width={300} height={200} className="w-[300px] h-[280px] object-cover rounded-3xl mb-1" />
            <h2 className="text-xl md:text-2xl font-semibold">Snehali Dey</h2>
            <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Hi, I'm Snehali Dey, a curious and driven individual passionate about technology and innovation. With a strong interest in Graphics Desigining, Generative AI  and smart infrastructure, I'm always looking for ways to leverage technology to drive positive change. I enjoy exploring new ideas, collaborating with like-minded individuals, and sharing knowledge to inspire others.</p>
            <div className='font-semibold my-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/snehali-dey-67bb75318/">Linkedin</Link></div>
          </div>

         

          

        </div>
      </div>

    </div>
  )
}

export default page