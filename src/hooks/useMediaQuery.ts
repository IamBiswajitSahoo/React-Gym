import { useEffect, useState } from "react";

// Custom hook to detect if a CSS media query matches the current viewport
// Returns a boolean that updates whenever the window is resized
const useMediaQuery = (query: string) => {
    // State to track whether the media query matches (true/false)
    const [matches, setMatches] = useState(false);

    // Effect runs whenever the query or matches state changes
    useEffect(() => {
        // window.matchMedia() tests if the media query matches the current viewport
        const media = window.matchMedia(query);

        // If the current match status differs from our state, update it
        if (media.matches !== matches)
        {
            setMatches(media.matches);
        }

        // Create a listener function that updates state when window is resized
        const listener = () => setMatches(media.matches);
        // Add the resize listener to detect viewport changes
        window.addEventListener("resize", listener);

        // Cleanup function: remove the listener when component unmounts or dependencies change
        return () => window.removeEventListener("resize", listener);

    }, [matches, query]);

    // Return whether the media query currently matches the viewport
    return matches;
};

export default useMediaQuery;