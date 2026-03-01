import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import Logo from "@/assets/Logo.png";
import { PageType } from "@/shared/types";
import Link from "./Link";
import useMediaQuery from "@/hooks/useMediaQuery";
import { useState } from "react";
import ActionButton from "@/shared/ActionButton";
import MenuButton from "@/shared/MenuButton";

type Props = {
    isTopOfPage: boolean;
    selectedPage: PageType;
    setSelectedPage: (value: PageType) => void;
}

const Navbar = ({isTopOfPage, selectedPage, setSelectedPage}: Props) => {

    const [isMenuToggled, setIsMenuToggled] = useState(false);
    
    const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");
    const flexBetween = "flex items-center justify-between";
    const backgroundColor = isTopOfPage ? "" : "bg-amber-100 drop-shadow-xl";

    const getLinkLabel = (page: PageType): string => {
        switch (page) {
            case PageType.Home:
                return "Home";
            case PageType.Benefits:
                return "Benefits";
            case PageType.OurClasses:
                return "Our Classes";
            case PageType.ContactUs:
                return "Contact Us";
        }
        return "";
    }

    return (
        <nav>
            <div className={`${backgroundColor} ${flexBetween} fixed top-0 z-30 w-full py-6`}>
                <div className={`${flexBetween} mx-auto w-5/6`}>
                    <div className={`${flexBetween} w-full gap-16`}>
                        { /* LEFT SIDE */ }
                        <img alt="logo" src={Logo} />

                        { /* RIGHT SIDE */ }
                        {isAboveMediumScreens ? 
                        <div className={`${flexBetween} w-full`}>
                            <div className={`${flexBetween} gap-8 text-sm`}>
                                <Link 
                                page={getLinkLabel(PageType.Home)} 
                                selectedPage={selectedPage} 
                                setSelectedPage={setSelectedPage}/>

                                <Link 
                                page={getLinkLabel(PageType.Benefits)} 
                                selectedPage={selectedPage} 
                                setSelectedPage={setSelectedPage}/>
                                
                                <Link 
                                page={getLinkLabel(PageType.OurClasses)} 
                                selectedPage={selectedPage} 
                                setSelectedPage={setSelectedPage}/>

                                <Link 
                                page={getLinkLabel(PageType.ContactUs)} 
                                selectedPage={selectedPage} 
                                setSelectedPage={setSelectedPage}/>
                                
                            </div> 

                            <div className={`${flexBetween} gap-8`}>
                                <p>Sign In</p>
                                <ActionButton setSelectedPage={setSelectedPage}>Become a Member</ActionButton>
                            </div>       
                        </div> : 
                        <div> 
                            <MenuButton onClickAction={() => setIsMenuToggled(!isMenuToggled)}>
                                <Bars3Icon className="h-6 w-6 text-white" />
                            </MenuButton>
                        </div>
                        }
                    </div>
                </div>
            </div>

            { /* MOBILE MENU MODAL */ }
            {
                !isAboveMediumScreens && isMenuToggled && 
                (
                    <div className="fixed right-0 bottom-0 z-40 h-full w-[310px] bg-amber-100 drop-shadow-xl">
                        { /* CLOSE ICON BUTTON */ }
                        <div className="flex flex-end justify-end p-10">
                            <button onClick={() => setIsMenuToggled(!isMenuToggled)}>
                                <XMarkIcon className="h-6 w-6 text-amber-700"/>
                            </button>
                        </div>

                        { /* MENU BUTTONS */ }
                        <div className="ml-[25%] flex flex-col gap-8 text-xl">
                            <Link 
                            page={getLinkLabel(PageType.Home)} 
                            selectedPage={selectedPage} 
                            setSelectedPage={setSelectedPage}/>

                            <Link 
                            page={getLinkLabel(PageType.Benefits)} 
                            selectedPage={selectedPage} 
                            setSelectedPage={setSelectedPage}/>
                            
                            <Link 
                            page={getLinkLabel(PageType.OurClasses)} 
                            selectedPage={selectedPage} 
                            setSelectedPage={setSelectedPage}/>

                            <Link 
                            page={getLinkLabel(PageType.ContactUs)} 
                            selectedPage={selectedPage} 
                            setSelectedPage={setSelectedPage}/>
                                
                        </div> 
                    </div>
                )
            }
        </nav>
    )
}

export default Navbar