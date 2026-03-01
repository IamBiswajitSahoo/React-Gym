import React from 'react'
import { motion } from "framer-motion";
import { PageType } from '@/shared/types';
import useMediaQuery from '@/hooks/useMediaQuery';
import ActionButton from '@/shared/ActionButton';
import HomePageText from '@/assets/HomePageText.png';
import HomePageGraphic from '@/assets/HomePageGraphic.png';
import EvolveTextImage from '@/assets/EvolveText.png';
import SponsorRedBull from '@/assets/SponsorRedBull.png';
import SponsorForbes from '@/assets/SponsorForbes.png';
import SponsorFortune from '@/assets/SponsorFortune.png';
import AnchorLink from 'react-anchor-link-smooth-scroll';

type Props = {
    id: string;
    setSelectedPage: (value: PageType) => void;
}

const Home = ({id, setSelectedPage}: Props) => {

    // Check if the current screen width is above medium screen width
    const isAboveMediumScreens = useMediaQuery("(min-width:1060px)");


    return (
        <section
        id={id}
        className="bg-amber-50 py-10 gap-16 md:h-full md:pb-0"
        >
            {/* IMAGE & MAIN HEADER */}
            <motion.div 
                className="md:flex mx-auto w-5/6 items-center justify-center md:h-5/6"
                onViewportEnter={() => setSelectedPage(PageType.Home)}
            >
                {/* MAIN HEADER */}
                <div className="z-10 mt-32 md:basis-3/5">
                    {/* HEADINGS */}
                    <motion.div 
                        className="md:-mt-20"
                        initial="hidden-state"
                        whileInView="view-state"
                        viewport={{once: true, amount: 0.8}}
                        transition={{duration: 0.5}}
                        variants={{
                            "hidden-state": {opacity: 0, x: -50},
                            "view-state": {opacity: 1, x: 0}
                        }}
                    >
                        <div className='relative'>
                            <div>
                                {
                                    isAboveMediumScreens && 
                                    (<img src={EvolveTextImage} alt="evolve-text" className="absolute -top-15 -left-20 z-[-1] w-[150%]" />)
                                }
                                <img alt="home-page-text" src={HomePageText}/>
                            </div>
                        </div>
                        <p className='mt-8 text-sm'>
                            Unrivaled Gym. Unparalleled Training Fitness Classes. World Class Studios to get the Body Shapes That ou Dream of.. Get your Dream
                            Body Now.
                        </p>
                    </motion.div>

                    {/* ACTIONS */}
                    <motion.div 
                        className='mt-8 flex items-center gap-8'
                        initial="hidden-state"
                        whileInView="view-state"
                        viewport={{once: true, amount: 0.5}}
                        transition={{delay: 0.7, duration: 0.5}}
                        variants={{
                            "hidden-state": {opacity: 0, z: -50},
                            "view-state": {opacity: 1, z: 0}
                        }}
                    >
                        <ActionButton setSelectedPage={setSelectedPage}>
                            Join Now
                        </ActionButton>

                        <AnchorLink 
                            className='text-sm font-bold text-amber-600 underline hover:text-pink-500'
                            onClick={() => setSelectedPage(PageType.ContactUs)}
                            href={`#${PageType.ContactUs}`}
                        >
                            <p>Learn More</p>
                        </AnchorLink>
                    </motion.div>
                </div>

                {/* IMAGE */}
                <div className='flex basis-3/5 justify-center md:z-10 md:ml-40 md:mt-16 md:justify-end'>
                    <img alt="home-page-graphic" src={HomePageGraphic}/>
                </div>

            </motion.div>

            {/* SPONSORS */}
            {
                isAboveMediumScreens && 
                (
                    <div className='h-[150px] w-full bg-amber-300 py-10'>
                        <div className='mx-auto w-5/6'>
                            <div className='flex w-full items-center justify-between'>
                                <img alt="red-bull-sponsor" src={SponsorRedBull} />
                                <img alt="forbes-sponsor" src={SponsorForbes} />
                                <img alt="fortune-sponsor" src={SponsorFortune} />
                            </div>
                        </div>    
                    </div>
                )
            }

        </section>
    )
}

export default Home