import {
    IconBrandFacebook,
    IconBrandTwitter,
    IconBrandInstagram,
    IconBrandLinkedin,
    IconMail,
    IconPhone,
    IconMapPin,
    IconSend
} from "@tabler/icons-react";

function Footer() {
    return (
        <footer className="bg-black text-neutral-400 py-16 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2">
                            <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center">
                                <span className="text-black font-bold text-xl">T</span>
                            </div>
                            <span className="text-white text-2xl font-bold tracking-tight">TravelFlow</span>
                        </div>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Elevating your travel experience with seamless bookings, curated destinations, and 24/7 support. Your journey starts here.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-white transition-colors"><IconBrandFacebook size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><IconBrandTwitter size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><IconBrandInstagram size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors"><IconBrandLinkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h2 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Quick Links</h2>
                        <ul className="space-y-4 text-sm">
                            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                            <li><a href="/destinations" className="hover:text-white transition-colors">Destinations</a></li>
                            <li><a href="/bookings" className="hover:text-white transition-colors">My Bookings</a></li>
                            <li><a href="/offers" className="hover:text-white transition-colors">Special Offers</a></li>
                            <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Contact Us</h2>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start space-x-3">
                                <IconMapPin size={18} className="text-white shrink-0" />
                                <span>Bettiah, Bihar, India<br />Pin Code: 845438</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <IconMail size={18} className="text-white shrink-0" />
                                <span>support@travelflow.com</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <IconPhone size={18} className="text-white shrink-0" />
                                <span>+91 82270 02241</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h2 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h2>
                        <p className="text-sm mb-4">Subscribe for the latest travel deals and updates.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-white/20 transition-colors"
                            />
                            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-black p-1.5 rounded-md hover:bg-neutral-200 transition-colors">
                                <IconSend size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs">
                    <p>© 2024 TravelFlow. All rights reserved.</p>
                    <div className="flex space-x-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
