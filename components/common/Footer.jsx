
import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import Newsletter from "./Newsletter";

function Footer() {
    return (
        <footer className="bg-[#17151A] text-white px-6 md:px-12 lg:px-20 pt-16">

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 pb-14">

                {/* Brand Section */}
                <div>
                    <h2 className="text-2xl font-bold tracking-wider">
                        TRAINERS <span className="text-[#FEE847]">WORLD</span>
                    </h2>

                    <p className="text-[#85838A] text-sm leading-relaxed mt-5">
                        Build strength, improve performance and unlock your true
                        potential with Trainers World.
                    </p>

                    <div className="flex items-center gap-4 mt-6 text-sm">
                        <a
                            href="https://www.instagram.com/trainersworld.fit/"
                            target="_blank"
                            aria-label="Visit Trainers World on Instagram"
                            rel="noopener noreferrer"
                            className="text-[#85838A] hover:text-[#FEE847] transition-colors"
                        >
                            <FaInstagram size={20} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-6">Quick Links</h3>

                    <ul className="flex flex-col gap-4 text-sm text-[#85838A]">
                        <li><Link href="/" className="hover:text-[#FEE847]">Home</Link></li>
                        <li><Link href="/about" className="hover:text-[#FEE847]">About Us</Link></li>
                        <li><Link href="/programs" className="hover:text-[#FEE847]">Programs</Link></li>
                        <li><Link href="/sports" className="hover:text-[#FEE847]">Sports</Link></li>
                        <li><Link href="/trainers" className="hover:text-[#FEE847]">Trainers</Link></li>
                        <li><Link href="/contact" className="hover:text-[#FEE847]">Contact</Link></li>
                    </ul>
                </div>

                {/* Our Programs */}
                <div>
                    <h3 className="text-lg font-semibold mb-6">Our Programs</h3>

                    <ul className="flex flex-col gap-4 text-sm text-[#85838A]">
                        <li><Link href="/programs" className="hover:text-[#FEE847]">Body Fitness</Link></li>
                        <li><Link href="/programs" className="hover:text-[#FEE847]">Weight Loss</Link></li>
                        <li><Link href="/programs" className="hover:text-[#FEE847]">Strength Training</Link></li>
                        <li><Link href="/programs" className="hover:text-[#FEE847]">Aerobics & Zumba</Link></li>
                        <li><Link href="/programs" className="hover:text-[#FEE847]">Boxing & Kickboxing</Link></li>
                        <li><Link href="/programs" className="hover:text-[#FEE847]">Gymnastics</Link></li>
                    </ul>
                </div>

                {/* Opening Hours */}
                <div>
                    <h3 className="text-lg font-semibold mb-6">Opening Hours</h3>

                    <ul className="flex flex-col gap-4 text-sm text-[#85838A]">
                        <li className="flex flex-col gap-1">
                            <span className="text-white">Monday - Friday</span>
                            <span>Timings to be confirmed</span>
                        </li>

                        <li className="flex flex-col gap-1">
                            <span className="text-white">Saturday</span>
                            <span>Timings to be confirmed</span>
                        </li>

                        <li className="flex flex-col gap-1">
                            <span className="text-white">Sunday</span>
                            <span className="text-[#FEE847]">To be confirmed</span>
                        </li>
                    </ul>
                </div>

                
{/* Newsletter */}
<div>
    <h3 className="text-lg font-semibold mb-6">Newsletter</h3>

    <p className="text-sm text-[#85838A] leading-relaxed mb-5">
        Stay updated with fitness tips, training programs and
        the latest news.
    </p>

    <Newsletter />
</div>

            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#85838A]">
                <p>
                    © {new Date().getFullYear()} Trainers World. All rights reserved.
                </p>

                <p>Train Hard. Stay Strong.</p>
            </div>

        </footer>
    );
}

export default Footer;
