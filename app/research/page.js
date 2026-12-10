"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const Page = () => {
    const [researchers, setResearchers] = useState([])

    useEffect(() => {
        const fetchResearchers = async () => {
            const res = await fetch('/researchers.json', {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            })
            console.log("res", res)
            const data = await res.json()
            console.log("data", data)
            setResearchers(data);
        }
        fetchResearchers()
    }, [])

    return (
        <div className="pt-20 sm:pt-28 md:pt-36 lg:pt-44 pb-8 md:pb-14 px-4 sm:px-8 md:px-16 lg:px-24 container mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4 sm:mb-8">
                <span className="bg-gradient-to-r from-pink-500 via-purple-400 to-orange-300 bg-clip-text text-transparent font-semibold">
                    Research & IP Creation
                </span>
                {" "}Subcommittee
            </h1>

            {/* Faculty Incharges */}
            <div className="flex flex-col justify-center items-center min-h-screen">
                <h2 className='text-3xl font-bold mb-8'>Faculty Incharges</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
                    <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl px-2 w-[320px] sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2">
                        <div>
                            <Image src={"/research/ds.jpg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[300px] object-cover object-top rounded-3xl mb-2" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold">Dr. Darothi Sarkar</h2>
                        <div className="p-2 flex flex-col justify-center items-start text-center gap-2">
                            <div className="text-md sm:text-base">
                                <b>Professor, Dept. of CSE & CSE(AI), IEM Kolkata</b>
                            </div>
                        </div>
                        <div className='font-semibold text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/darothi-sarkar-9a994453/">Linkedin</Link></div>
                    </div>
                    <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl px-2 w-[320px] sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2">
                        <div>
                            <Image src={"/research/apm.jpg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[300px] object-cover object-top rounded-3xl mb-2" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold">Dr. Anupam Mondal</h2>
                        <div className="p-2 flex flex-col justify-center items-start text-center gap-2">
                            <div className="text-md sm:text-base">
                                <b>Associate Professor, Dept. of CSE & CSE(AI), IEM Kolkata</b>
                            </div>
                        </div>
                        <div className='font-semibold text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/anupam-mondal-ph-d-8a7a1a39/">Linkedin</Link></div>
                    </div>
                </div>
            </div>

            {/* Advisory */}
            <div className="flex flex-col justify-center items-center min-h-screen">
                <h2 className='text-3xl font-bold mb-8 mt-4'>Advisory</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
                    <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
                        <div>
                            <Image src={"/research/lead1.jpg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[270px] object-cover object-top rounded-3xl mb-2 transition-all duration-300" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold">Sanjan Baitalik</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">A Senior CSE Student and Research Lead of the GenAI CoE, proficient in AI/ML/GenAI, with research experience in financial forecasting and fuzzy feature selection, aspiring to pursue a PhD

                        </p>
                        <div className='font-semibold mb-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/sanjanbaitalik/">Linkedin</Link></div>
                    </div>
                    <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
                        <div>
                            <Image src={"/research/lead2.jpeg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[270px] object-cover object-top rounded-3xl mb-2 transition-all duration-300" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold">Rajashik Datta
                        </h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Student Research Lead of the GenAI CoE, currently a Senior CSE(AI) student. Proficiency: AI/ML/GenAI. Research & interests: Financial forecasting, fuzzy feature selection, cryptocurrency price prediction</p>
                        <div className='font-semibold mb-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/rajashikdatta/">Linkedin</Link></div>
                    </div>
                </div>
            </div>

            {/* Student Team Leads */}
            <div className="flex flex-col justify-center items-center min-h-screen">
                <h2 className='text-3xl font-bold mb-8 mt-4'>Student Team Leads</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
                    <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
                        <div>
                            <Image src={"/research/raunak.jpeg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[270px] object-cover object-top rounded-3xl mb-2 transition-all duration-300" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold">Raunak Sen</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Multimodal Hallucination, NLP, Quantum Computing, Quantization of SLMs, Remote Sensing</p>
                        <div className='font-semibold mb-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/raunaksen">Linkedin</Link></div>
                    </div>
                    <div className="bg-slate-700 hover:bg-slate-800 rounded-2xl p-2 sm:p-4 md:p-6 flex flex-col justify-center items-center gap-2 w-[348px] group transition-all duration-300">
                        <div>
                            <Image src={"/research/rankit.jpeg"} alt="Lead 1" width={300} height={300} className="w-[300px] h-[270px] object-cover object-top rounded-3xl mb-2 transition-all duration-300" />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold">Rankit Saha</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Multimodal Hallucination, NLP, Quantum Computing, Quantization of SLMs, Remote Sensing, VLMs</p>
                        <div className='font-semibold mb-2 text-blue-300'><Link target="_blank" href="https://www.linkedin.com/in/rankit-saha-b52b1728a/">Linkedin</Link></div>
                    </div>
                </div>
            </div>

            {/* Student Co-Leads */}
            <div className="flex flex-col justify-center items-center min-h-screen pt-6">
                <h2 className='text-3xl font-bold mb-8'>Student Co-Leads</h2>
                <div className="my-4 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">

                    {/* Existing Co-Lead 1 */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/rit.jpeg"}
                            alt="Ritosri Saha"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Ritosri Saha</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Interested in AI/ML, Generative AI, LLMs, and Computer Vision, with a focus on practical and intelligent real-world applications.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/ritosri-saha-293aa6320/">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300"> <span className='font-bold'></span></div>
                    </div>

                    {/* Co-Lead 2 */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/media/Srijoni.jpeg"}
                            alt="Srijoni Sarkar"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Srijoni Sarkar</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">I am a Computer Science Engineering student at the Institute of Engineering & Management, Kolkata, with a strong interest in Generative AI, machine learning, cloud technologies, and real-world AI applications. I actively explore emerging AI tools through hands-on projects, Google Cloud GenAI learning programs, and collaborative innovation initiatives. I am passionate about using Generative AI to create impactful, scalable, and responsible solutions for real-world challenges.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/srijoni-sarkar-056353319/">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300"><span className='font-bold'></span></div>
                    </div>

                    {/* Existing Co-Lead 3 */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/swas.jpg"}
                            alt="Swastika Chakraborty"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Swastika Chakraborty</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">My research interests lie at the intersection of Generative AI, adaptive reasoning, and efficient AI systems, with a focus on building reliable and scalable intelligent systems and advancing their evaluation through robust metrics and benchmark frameworks.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/swastika-chakraborty-ab1b55321">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300"><span className='font-bold'></span></div>
                    </div>

                    {/* Co-Lead 4 */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/oi.jpeg"}
                            alt="Oindrila Banerjee"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Oindrila Banerjee</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">I am interested in Artificial Intelligence and Generative AI, with a focus on developing practical, human-centered solutions using machine learning and intelligent systems. I am also interested in software engineering, data-driven applications, and the application of AI to real-world problems.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/boindrilab/">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Quantization of SLMS, Remote Sensing</span></div>
                    </div>

                    {/* Co-Lead 5 */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/su.png"}
                            alt="Supratik Bhowal"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Supratik Bhowal</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Focused on Computer Vision, Mechanistic Interpretability, AI Alignment, and AI4Science.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/supratik-bhowal-b58906319/">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Computer Vision, Mechanistic Interpretability, AI Alignment</span></div>
                    </div>

                </div>
            </div>

            {/* Student Members */}
            <div className='flex flex-col justify-center items-center min-h-screen pt-4'>
                <h2 className='text-3xl font-bold mb-8'>Student Members</h2>
                <div className="my-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* Student Member: Ishika Kumari */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/is.jpg"}
                            alt="Ishika Kumari"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Ishika Kumari</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Passionate research member exploring Machine Learning, LLMs, and Data Science.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/ishika-kumari-7a1903278">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Machine learning, LLM, Data Science</span></div>
                    </div>

                    {/* Student Member: Aihik Basu */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/ah.jpg"}
                            alt="Aihik Basu"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Aihik Basu</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">My research interests lie at the intersection of physics-informed machine learning and real-time intelligent systems, spanning high-energy physics, biomedical fluid dynamics, and large-scale infrastructure modeling. I focus on designing novel AI architectures combining neural operators.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/aihik-basu-893261390">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Physics-informed ML, Real-time AI Systems</span></div>
                    </div>

                    {/* Student Member: Subham Pal */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/shub.jpeg"}
                            alt="Subham Pal"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Subham Pal</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">My research interests focus on Generative AI, Large Language Models (LLMs), Natural Language Processing (NLP), and AI-powered intelligent systems. I am particularly interested in developing efficient and reliable AI models that can understand, generate, and reason.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/subham-pal-a9052131Z">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Generative AI, LLMs, NLP</span></div>
                    </div>

                    {/* Student Member: Arna Roy */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/ar.jpg"}
                            alt="Arna Roy"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Arna Roy</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Interests lie mainly in quantum computing, post-quantum cryptography, and AI security, with a focus on building verifiable and resilient machine learning systems for adversarial environments.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/arna-roy-0a839a366/">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Quantum Computing, Cryptography, AI Security</span></div>
                    </div>

                    {/* Student Member: Sishir Gope */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/si.jpg"}
                            alt="Sishir Gope"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Sishir Gope</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Researching Agentic Systems, AI, Neurotech, AGI, and ADAS technologies.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/sishir-gope-9082b931a">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Agentic AI, Neurotech, AGI, ADAS</span></div>
                    </div>

                    {/* Student Member: Parboni Mitra */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/pa.jpg"}
                            alt="Parboni Mitra"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Parboni Mitra</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Exploring domains in Machine Learning, Generative AI, and Cybersecurity applications.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/parboni-m-004b4b329">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Machine Learning, Generative AI, Cybersecurity</span></div>
                    </div>

                    {/* Student Member: Rajdeep Bhowmick */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/rajd.jpg"}
                            alt="Rajdeep Bhowmick"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Rajdeep Bhowmick</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Researching topics within Generative AI and Machine Learning systems.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/rajdeep-bhowmick-030922317">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Gen AI and ML</span></div>
                    </div>

                    {/* Student Member: Anamika Bhattacharyya */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/an.jpg"}
                            alt="Anamika Bhattacharyya"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Anamika Bhattacharyya</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Focused on Artificial Intelligence, LLMs, and Model Optimization strategies.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/anamika-bhattacharyya-033a37323">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>AI, LLMs, Model Optimization</span></div>
                    </div>

                    {/* Student Member: Animesh Adhikari */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/anim.jpg"}
                            alt="Animesh Adhikari"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Animesh Adhikari</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Applied ML and computer vision researcher focused on designing scalable deep learning architectures and predictive systems for real-world operations.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/animesh-adhikari-803755379">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>Applied ML, Computer Vision, Deep Learning</span></div>
                    </div>

                    {/* Student Member: Priyasmita Chakraborty */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/priya.jpeg"}
                            alt="Priyasmita Chakraborty"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Priyasmita Chakraborty</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">Researching Artificial Intelligence, Machine Learning, Anomaly Analysis, Computer Vision, Image Detection, Pattern Recognition, and Data Analytics.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/priyasmita-chakraborty-220314372">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>AI/ML, Computer Vision, Data Analytics</span></div>
                    </div>

                    {/* Student Member: Arnabi Konar */}
                    <div className="flex flex-col justify-start items-center p-2 py-4 bg-slate-700 hover:bg-slate-800 rounded-2xl w-[340px] h-[500px] min-h-[500px] max-h-[500px] group transition-all duration-300">
                        <Image
                            src={"/research/arnabi.jpg"}
                            alt="Arnabi Konar"
                            width={300}
                            height={200}
                            className="w-[300px] h-[290px] object-cover object-top rounded-3xl mb-4 transition-all duration-300"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold text-center">Arnabi Konar</h2>
                        <p className="text-center text-sm mb-2 transition-all duration-300 line-clamp-4 group-hover:line-clamp-none group-hover:overflow-y-auto group-hover:max-h-[200px]">My research interests focus on Artificial Intelligence, Small Language Models (SLMs), Machine Learning, IoT, and Data Science. I am particularly interested in developing efficient AI systems and improving SLMs.</p>
                        <div className='font-semibold mb-2 text-blue-300'>
                            <Link target="_blank" href="https://www.linkedin.com/in/arnabi-konar-1b8671394">Linkedin</Link>
                        </div>
                        <div className="text-center text-xs text-gray-300">Area of Interests: <span className='font-bold'>AI, SLMs, Machine Learning, IoT, Data Science</span></div>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default Page