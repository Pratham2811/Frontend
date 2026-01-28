import { useContext } from "react";
import { themeContext } from "../contexts/theme.js";
export  function useTheme() {
    return useContext(themeContext);
}