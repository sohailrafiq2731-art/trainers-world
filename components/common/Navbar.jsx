"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";


function Navbar () {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);
    const menuRef =useRef(null);
    const menuButtonRef = useRef(null);

    useEffect(() => {

        function handleScroll () {
            const currentScrollY = window.scrollY;
            if(isOpen) {
                setIsVisible(true);
            } else if(currentScrollY > lastScrollY.current && currentScrollY > 80      ) {
                setIsVisible(false);

            } else {
                setIsVisible(true);

            }
            lastScrollY.current = currentScrollY;

        }
        
        window.addEventListener("scroll", handleScroll);
        

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

        

    },[isOpen]);

    useEffect(() => {
        function handleKeyDown (event) {
            // console.log(event.key);
            if  (event.key === "Escape" && isOpen) {
                setIsOpen(false);
                 menuButtonRef.current?.focus();
            }
        }
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        }
    },[isOpen]);

    useEffect(() => {
        function handleClickOutside (event) {
            if (isOpen &&
                menuRef.current &&
                !menuRef.current.contains(event.target)) {
                setIsOpen(false);
               
            }
        }
            window.addEventListener("mousedown", handleClickOutside);

            return () => {
                window.removeEventListener("mousedown", handleClickOutside);
            }

    },[isOpen]);

    useEffect(() => {
        function handleResize () {
           if( window.innerWidth >= 1024)
            setIsOpen(false);
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        }
    },[]);

    useEffect(() => {
    if (isOpen) {
       menuRef.current?.querySelector("a")?.focus();
    }
}, [isOpen]);


    const isActive = (href) => {
    if (href === "/") {
        return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
};

    return (
        <header
            className={`sticky top-0 z-50 bg-[#17151A] border-b border-white/10 transition-transform duration-300 ${
                isVisible ? "translate-y-0" : "-translate-y-full"
            }`}
        >
            <nav className="flex items-center justify-between px-8 py-6">
                <div>  {/* logo  */}
                    
                    <Link href="/" className="text-2xl font-extrabold tracking-wider">
                        <span className="text-[#FEE847]">TRAINERS</span>  {" "}
                        <span className="text-[#FFFFFF]">WORLD</span> 
                    </Link>

                </div>  {/* logo div end */}

                <div className="hidden lg:flex items-center gap-8 text-sm  font-medium  ">     {/* nav links */}

                    <Link href="/"    aria-current={isActive("/") ? "page" : undefined}
                                                    className={isActive("/")
                                                    ? "text-[#FEE847] transition-colors duration-300"
                                                    : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
                                            }>
                        Home
                    </Link>

                    <Link href="/programs"    aria-current={isActive("/programs") ? "page" : undefined}
                                                    className={isActive("/programs")
                                                    ? "text-[#FEE847] transition-colors duration-300"
                                                    : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
                                            }>
                        Programs
                    </Link>

                    <Link href="/sports"    aria-current={isActive("/sports") ? "page" : undefined}
                                                    className={isActive("/sports")
                                                    ? "text-[#FEE847] transition-colors duration-300"
                                                    : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
                                            }>
                        Sports 
                    </Link>

                    <Link href="/trainers"     aria-current={isActive("/trainers") ? "page" : undefined}
                                                    className={isActive("/trainers")
                                                    ? "text-[#FEE847] transition-colors duration-300"
                                                    : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
                                            }>
                        Trainers 
                    </Link>

                    <Link href="/about"      aria-current={isActive("/about") ? "page" : undefined}
                                                    className={isActive("/about")
                                                    ? "text-[#FEE847] transition-colors duration-300"
                                                    : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
                                            }>
                        About 
                    </Link>
                    
                    <Link href="/contact"     aria-current={isActive("/contact") ? "page" : undefined}
                                                    className={isActive("/contact")
                                                    ? "text-[#FEE847] transition-colors duration-300"
                                                    : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
                                            }>
                        Contact
                    </Link>
                    

                </div>  {/* nav links  div end */}

                <div>  {/* book a session cta  div  */}

                    <Link href="/contact"
                    className="hidden lg:block bg-[#FEE847] text-[#17151A] px-6 py-3 rounded-full hover:bg-[#8D68F3] transition-colors duration-300"
                    >
                    BOOK A SESSION</Link>

                </div>  {/* book a session cta  div end */}


                <div>
                    <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    className="lg:hidden text-[#FEE847] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEE847]"
                    type="button"
                    aria-controls="mobile-menu"
                    ref={menuButtonRef}
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
                
            </nav>
            <div
            ref={menuRef}
    id="mobile-menu"
    className={`${isOpen ? "flex" : "hidden"} lg:hidden flex-col gap-6 px-8 pb-6`}
>                                   {/* dropdown div start */}


        <Link href="/"    aria-current={isActive("/") ? "page" : undefined}
         className={
    isActive("/")
        ? "bg-[#FEE847] text-[#17151A] [box-shadow:inset_0_0_0_1px_#17151A,inset_0_2px_5px_rgba(0,0,0,0.25)] rounded-lg px-4 py-3 font-bold"
        : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
        
        
}
        onClick={() => setIsOpen(false)}>
                        Home
                    </Link>

                    <Link href="/programs"    aria-current={isActive("/programs") ? "page" : undefined}
                     className={
    isActive("/programs")
        ? "bg-[#FEE847] text-[#17151A] [box-shadow:inset_0_0_0_1px_#17151A,inset_0_2px_5px_rgba(0,0,0,0.25)] rounded-lg px-4 py-3 font-bold"
        : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
}
                    onClick={() => setIsOpen(false)}>
                       Programs 
                    </Link>

                    <Link href="/sports"      aria-current={isActive("/sports") ? "page" : undefined}
                     className={
    isActive("/sports")
        ? "bg-[#FEE847] text-[#17151A] [box-shadow:inset_0_0_0_1px_#17151A,inset_0_2px_5px_rgba(0,0,0,0.25)] rounded-lg px-4 py-3 font-bold"
        : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
}
                    onClick={() => setIsOpen(false)}>
                        Sports 
                    </Link>

                    <Link href="/trainers"       aria-current={isActive("/trainers") ? "page" : undefined}
                     className={
    isActive("/trainers")
        ? "bg-[#FEE847] text-[#17151A] [box-shadow:inset_0_0_0_1px_#17151A,inset_0_2px_5px_rgba(0,0,0,0.25)] rounded-lg px-4 py-3 font-bold"
        : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
}
                    onClick={() => setIsOpen(false)}>
                        Trainers 
                    </Link>

                    <Link href="/about"           aria-current={isActive("/about") ? "page" : undefined}
                     className={
    isActive("/about")
        ? "bg-[#FEE847] text-[#17151A] [box-shadow:inset_0_0_0_1px_#17151A,inset_0_2px_5px_rgba(0,0,0,0.25)] rounded-lg px-4 py-3 font-bold"
        : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
}
                    onClick={() => setIsOpen(false)}>
                        About 
                    </Link>
                    
                    <Link href="/contact"       aria-current={isActive("/contact") ? "page" : undefined}
                     className={
    isActive("/contact")
        ? "bg-[#FEE847] text-[#17151A] [box-shadow:inset_0_0_0_1px_#17151A,inset_0_2px_5px_rgba(0,0,0,0.25)] rounded-lg px-4 py-3 font-bold"
        : "text-[#85838A] hover:text-[#FEE847] transition-colors duration-300"
}
                    onClick={() => setIsOpen(false)}>
                        Contact 
                    </Link>
    </div>         {/* dropdown div end */}

        </header>
    );
}

export default Navbar;  