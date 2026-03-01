import AnchorLink from 'react-anchor-link-smooth-scroll';
import type { PageType } from '@/shared/types';

type Props = {
    page: string;
    selectedPage: PageType;
    setSelectedPage: (value: PageType) => void;
};

const Link = ({page, selectedPage, setSelectedPage}: Props) => {

    const lowerCasePage = page.toLowerCase().replace(/ /g, '') as PageType;
    
    return (
        <AnchorLink
            className={`${selectedPage === lowerCasePage ? 'font-semibold text-red-500' : ''} transition duration-100 hover:text-red-400`}
            href={`#${lowerCasePage}`}
            onClick={() => setSelectedPage(lowerCasePage)}
        >
            {page}
        </AnchorLink>
    );
};

export default Link;
