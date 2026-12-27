

 function Hero() {
    return (
        <section
        className="bg-[#17151A] text-white min-h-screen flex justify-center items-center flex-col lg:flex-row  py-16  px-6  gap-12"
        >
             <div className="lg:w-1/2 flex flex-col items-center lg:items-start  max-w-xl">      {/* left div start*/}

            <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center lg:text-left"
            >
                <span className="text-[#FEE847]">
                    TRAIN   </span> 
                WITHOUT   {" "}
                <span className="text-[#8D68F3]  ">
                    LIMITS.
                </span>
            </h1>   

             <p className="text-base tracking-widest  text-[#85838A]  max-w-xl leading-relaxed  mt-6 text-center lg:text-left">
                    <span className="text-[#FEE847]">
                        STRONGER BODY.</span> 
                        <br />
                    <span>BETTER PERFORMANCE.</span>
                    <br />      
                    <span className="text-[#8D68F3]">
                        GREATER POTENTIAL.</span> 
                </p>
               

                <a href="/programs" className="bg-[#FEE847] text-[#17151A]  px-8 py-4 rounded-full mt-8 inline-block
                 hover:bg-[#8D68F3] transition-colors  duration-300
                 focus-visible:outline-2  focus-visible:outline-[#8D68F3]"
                 >EXPLORE PROGRAMS</a>

            </div>    {/* left div end */}


            <div className="lg:w-1/2 w-full h-[450px] relative overflow-hidden rounded-2xl bg-[#292630]">      {/* right div start*/}


            </div>    {/* right div end */}

        </section>
    )
}
export default Hero;