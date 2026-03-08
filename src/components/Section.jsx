import React from 'react'

function Section() {
    return (
        <>
            <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 text-center relative">
                <div className="absolute left-10 top-20 hidden lg:block">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="curved-text absolute w-full h-full" viewBox="0 0 100 100">
                            <path d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" id="circlePath"></path>
                            <text className="text-[9px] font-bold tracking-widest uppercase fill-current">
                                <textPath xlinkHref="#circlePath">
                                    Learn about us through this video •▶︎•
                                </textPath>
                            </text>
                        </svg>
                        <div className="bg-primary text-white rounded-full p-2 flex items-center justify-center">
                            <span className="material-symbols-outlined fill-1">play_arrow</span>
                        </div>
                    </div>
                </div>
                <div className="absolute right-10 top-24 hidden lg:flex items-center -space-x-3">
                    <img alt="User" className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXOBhn-77yq3KohsIVXQa9jf9ad-6kP9gE5tVdsV-kc5JmeZHMRXydUXy-qPmUYsSbVZzM7OLIJkpnoLDkegtLNyj3TA-ELZLv57nVVHGxIhQqDTJ8CwqZDvbYk7eDNMuDenhX1_t6eTvsMjX4BMqKhZifPpzv_Ua0M0a10h2TRsomy6PX1EecdgFclsamV3QOL-jFh77ul7cqbcRVkewpG9oTglc8LA739iUyDlVfoISoPoxSVM6jjnqdH1W9IbHH7oa5uXhcC-w" />
                    <img alt="User" className="w-10 h-10 rounded-full border-2 border-white dark:border-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9m3hRgn_42Xw9rnxLnV9VbC79iVjF70tAYwYnm2-yUeK2u4ydjOE1SpnAaIp4Oyp7BJahClq9HjxulBysblHXveFYQbfMybCYbvp8xs2qEmlYlLX98PVpv3OFooFEb4glC7kciUpiBdJm7iIx2s6p5tWj3T5gLk-ZUc4IlgpgjOTzMk137Sgya2YvH6uMtkpx1M-QEXS5yfWcrRxYm6gmZhkgkw3fdas-26reByGHfYGNfgTubSD75n_BrM2S1eByWZwcouhADmU" />
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center border-2 border-white dark:border-background-dark text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">add</span>
                    </div>
                </div>
                <h1 className="text-5xl md:text-8xl font-extrabold leading-[1.1] mb-16 tracking-tight max-w-5xl mx-auto">
                    Elevate Your Style With Bold Fashion
                </h1>
                <div className="flex flex-col md:flex-row items-end justify-center gap-4 px-4">
                    <div className="flex flex-col gap-4 w-full md:w-48">
                        <div className="bg-orange-500 rounded-2xl overflow-hidden h-72">
                            <img alt="Model in orange" className="w-full h-full object-cover mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAonGeaXlaZl3w6lRKv2XwnqOoj-_Sj29QDGcQY8VHybG7Y6lZ0exLZ-O4XoJZFHuDAt9RS9uhKYRq9fux6LRLvgFK9d2JfMIpZhCV7HOEoOeAuM8-cHSzWeP2qdZIEDzMbxfFjCBTDAKSa46bg8VXorqFGOUELqLrOr226XgndcL_Uj5MvmWSVgkp9wIP5fiAJaEZj3i1IXIxQbMNCE0oXbQDcmFBQ1PdHE27LVRkrEr4r-9FC_FSZWf9RdvZZozLvVuHShxULDDU" />
                        </div>
                        <div className="bg-yellow-400 rounded-2xl overflow-hidden h-44">
                            <img alt="Boy in teal" className="w-full h-full object-cover mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfhSBhHd9rfEzce6ggnKPM8R9NoHLM7lq2-HVoSZfGxiCYk0UPp8Prnd799kXWWUlCsHpXzMnxxqryp5pFpRToqBRSLxA9tFoZJmJGoEXT3c-6o2oYsyJCJC5EnNa8uEWBgDyqztfDCx_1v7tXsYaKMlAHOE0DBPS5RrJt-HDaT8V0G6Kujk4SYeBCyPeqDL5GzOD0kBqLX0w17KBlQkuh2NiaQnSnBPjwYodCMoOKqs9WYOAeDP1w2iRpos_3K84kaczWvURVR2c" />
                        </div>
                    </div>
                    <div className="w-full md:w-56">
                        <div className="bg-emerald-500/50 dark:bg-emerald-800 rounded-t-[5rem] rounded-b-2xl overflow-hidden h-[30rem]">
                            <img alt="Model in green" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnRlTYtA7cb5aQNK00zRPMx3sTgy_XClmDocFNEEpuC3BfPxqqQxJNOz31ZIFSCaq36Cy3eUPa_GDvysU7Ak4X25IjDr5p53Ua4AF1F-7jQfUBX6NGx_RFQ29G4hHsD3hBPMqyXruxwz9gChKKG79E_tsP2dZ-cajFPVpq8fTrJlAbHUEE_5xGtcgdY97kS9hIPDx5fghcMoh7HoWO51SrzAEXC0_HRlwwNoU0J-OH5zZ5-nYB2_SgdYIcffiNRi2lDN9LV678ZeU" />
                        </div>
                    </div>
                    <div className="relative w-full md:w-64">
                        <div className="bg-amber-400 rounded-2xl overflow-hidden h-[22rem]">
                            <img alt="Model in yellow" className="w-full h-full object-cover mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHmK1TLLjOwDb3SUrmwbyiM75oFO2cM3csKwTxDYtoleOBeKbP0HSVtnssFxvk60HkeViNlz23bmvHLBwqU1BegmNNeh8WsJ-ojkbpKzWoA2E6pMVzF_KXLgQVkCkrBBoDJ-9O1PA57bqfiqxrU7IkxX0eFzwsuikYCyvAscbHk7xsHlssr38HGZLwnOxLVa5m6QDSLeuMl2yA1GkxQE5LJROIWKAwG1eOBEUmP6RT2RfTsKjJtEnaBOnSWKALkzyfTOpMOa4tYP0" />
                        </div>
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                            <button className="bg-black text-white px-8 py-4 rounded-full flex items-center space-x-2 hover:scale-105 transition-transform">
                                <span className="font-bold text-sm tracking-wide">Explore Collections</span>
                                <span className="material-symbols-outlined text-sm">north_east</span>
                            </button>
                        </div>
                    </div>
                    <div className="w-full md:w-56">
                        <div className="bg-sky-400/40 dark:bg-sky-900 rounded-t-[5rem] rounded-b-2xl overflow-hidden h-[30rem]">
                            <img alt="Model in blue" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxR4bYs3wCV8aonj_YYaVjQFHAZ0F56E9qgl4P689vdQucMDCE9zKQaOXaGJpqTEM_Wy02IQR5XAd1VNieT1gkT4qBTegPBNASRo96RBBULIjx5flDT2qQeycGVRDw6fuZYOYV4FmZw45tCWjFIpOXsXqJqdvwnLnC0O7vpdW_yO8q7rPGTJHi3vw7OQlOE4XciNN3XCaxk5td0wdAXY1cNccOXy8l3eJpdL56fmfYWM3SR2H2iaJooZfiuk7wkMLjZHtI4TfrAr0" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-4 w-full md:w-56">
                        <div className="bg-emerald-200 dark:bg-emerald-950 rounded-t-2xl rounded-tr-[4rem] rounded-b-2xl overflow-hidden h-72">
                            <img alt="Model with glasses" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7Owl0eWAApj0G-37jGXjdMABgknzw3UEZ0SJ-rRYNX0TmIzJjLE9_UR_-eYU_vKWTqGHnQn0zZEginYo-Mx814LslZELkHkBr1zw3OV1zzEDLm9yKyciranvY9RmgOUqSCrHH0m4UKztk0nHkC5gssCriwD53-VASxPam1XnOpvi4O4rr489wjsb_7ioV6ed-guHmx44WABFbdlyOWTokKZ2Z3g6mso9oUTShvXUHONUPA5MKsUvzZZpvT4SXglK1gf_wWsOCP2k" />
                        </div>
                        <div className="bg-teal-900 rounded-2xl overflow-hidden h-32">
                            <img alt="Model profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAziMFrgGtYUPNQngjICYvh-CoC5RONFDGY5icswPOK2oXAbROdwaLSjaSTTL1TmrvTRDmT_JoGtDb4S0Up3nCuYdbAw-D5TboC4eeWhvbXW8cv7Kqf-e2glNQyxg1hBCDdRcgaekPqIGZ_8o7GpT7yU0KufJlRyQop_LDiWJ1Whcm-K_9swtDH3qTTMsH4WDLH0VeqiI0KypbaGHEr_q9RRv5bJ64CKq5UnKe4_JKjVz-zPESOJAzzG5BYzZVuR-4Fk2GCfrgMdY" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section